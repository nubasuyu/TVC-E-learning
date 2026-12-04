import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const examName = searchParams.get('exam');
    if (!examName) {
      return NextResponse.json({ error: 'exam param required' }, { status: 400 });
    }

    const userRole = (session.user as any)?.role;
    const userId = (session.user as any)?.id;

    // 1. Find the Exam Body
    const examBody = await prisma.examBody.findUnique({ where: { name: examName } });
    if (!examBody) {
      return NextResponse.json({ subjects: [], topics: [] });
    }

    // 2. ACCESS CONTROL: Check if Student has access to this EXAM
    if (userRole !== 'ADMIN' && userRole !== 'TEACHER' && userId) {
      const examAccess = await prisma.userExamAccess.findUnique({
        where: { userId_examBodyId: { userId: Number(userId), examBodyId: examBody.id } }
      });
      
      // If student has no access to this exam, return empty lists
      if (!examAccess) {
        return NextResponse.json({ subjects: [], topics: [] });
      }
    }

    // 3. Find subjects that ACTUALLY have questions for THIS exam
    const grouped = await prisma.question.groupBy({
      by: ['subjectId'],
      where: { examBodyId: examBody.id },
      _count: { id: true },
    });
    const subjectIds = grouped.map(g => g.subjectId);

    let subjects = await prisma.subject.findMany({
      where: { id: { in: subjectIds } },
      include: { topics: true },
    });

    // 4. ACCESS CONTROL: Filter subjects based on Student's grants
    if (userRole !== 'ADMIN' && userRole !== 'TEACHER' && userId) {
      const subjectAccessRecords = await prisma.userSubjectAccess.findMany({
        where: { userId: Number(userId) }
      });
      const allowedSubjectIds = subjectAccessRecords.map(a => a.subjectId);
      
      // Only keep subjects the student is allowed to see
      subjects = subjects.filter(s => allowedSubjectIds.includes(s.id));
    }

    // 5. Get topics that have questions for these specific subjects in this exam
    const topicGroup = await prisma.question.groupBy({
      by: ['topicId'],
      where: { 
        examBodyId: examBody.id, 
        subjectId: { in: subjects.map(s => s.id) }, 
        topicId: { not: null } 
      },
      _count: { id: true },
    });
    
    // FIX: Filter out null topicIds before passing to Prisma
    const topicIds = topicGroup.map(g => g.topicId).filter((id): id is number => id !== null);
    
    const topics = await prisma.topic.findMany({ where: { id: { in: topicIds } } });

    return NextResponse.json({ subjects, topics });
  } catch (error) {
    console.error('subjects-by-exam error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}