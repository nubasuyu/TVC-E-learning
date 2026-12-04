import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const examName = searchParams.get('exam') || 'JAMB';
    const subjectName = searchParams.get('subject') || 'Mathematics';
    const topicName = searchParams.get('topic');
    const countParam = searchParams.get('count'); // Feature #1: candidate-chosen count

    // --- FEATURE #2: ACCESS CONTROL GATE ---
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userRole = (session.user as any)?.role;
    const userId = (session.user as any)?.id;

    // Admins and Teachers bypass access control
    if (userRole !== 'ADMIN' && userRole !== 'TEACHER' && userId) {
      const examBody = await prisma.examBody.findUnique({ where: { name: examName } });
      const subject = await prisma.subject.findUnique({ where: { name: subjectName } });

      if (!examBody || !subject) {
        return NextResponse.json({ error: 'No questions found' }, { status: 404 });
      }

      // Model A: student must have BOTH exam access AND subject access
      const [examAccess, subjectAccess] = await Promise.all([
        prisma.userExamAccess.findUnique({
          where: { userId_examBodyId: { userId: Number(userId), examBodyId: examBody.id } },
        }),
        prisma.userSubjectAccess.findUnique({
          where: { userId_subjectId: { userId: Number(userId), subjectId: subject.id } },
        }),
      ]);

      if (!examAccess || !subjectAccess) {
        return NextResponse.json(
          { error: 'Access denied: you have not been granted access to this exam/subject' },
          { status: 403 }
        );
      }
    }

    const whereClause: any = {
      examBody: { name: examName },
      subject: { name: subjectName },
    };

    if (topicName && topicName.trim() !== '') {
      whereClause.topic = { name: topicName };
    }

    // Step 1: Fetch ONLY the IDs of all matching questions
    const allQuestionIds = await prisma.question.findMany({
      where: whereClause,
      select: { id: true },
    });

    if (!allQuestionIds || allQuestionIds.length === 0) {
      return NextResponse.json({ error: 'No questions found' }, { status: 404 });
    }

    // Step 2: Shuffle the IDs randomly
    const shuffledIds = allQuestionIds.map((q: any) => q.id).sort(() => 0.5 - Math.random());

    // Step 3: FEATURE #1 — Apply candidate-chosen count (no more hardcoded 50)
    // If count param is a valid positive integer, use it; otherwise return ALL questions.
    const requested = countParam ? parseInt(countParam) : 0;
    const selectedIds =
      requested > 0
        ? shuffledIds.slice(0, Math.min(requested, shuffledIds.length))
        : shuffledIds;

    // Step 4: Fetch the full details for those random IDs
    const questions = await prisma.question.findMany({
      where: { id: { in: selectedIds } },
      include: {
        options: true,
        topic: true,
        subject: true,
        passage: true,
      },
    });

    // Step 5: Sort the fetched questions to match our shuffled ID order
    const randomizedQuestions = questions.sort(
      (a: any, b: any) => selectedIds.indexOf(a.id) - selectedIds.indexOf(b.id)
    );

    return NextResponse.json({
      examName,
      subjectName,
      topicName,
      questions: randomizedQuestions,
    });
  } catch (error) {
    console.error('Exam fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch exam' }, { status: 500 });
  }
}