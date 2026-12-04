import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    // --- FEATURE #2: ACCESS CONTROL GATE ---
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userRole = (session.user as any)?.role;
    const userId = (session.user as any)?.id;

    const body = await request.json();
    const { examBodyName, subjectsConfig, totalTime } = body;

    // Validate access for Students (Admin/Teacher bypass)
    if (userRole !== 'ADMIN' && userRole !== 'TEACHER' && userId) {
      const examBody = await prisma.examBody.findUnique({ where: { name: examBodyName } });
      if (!examBody) {
        return NextResponse.json({ error: 'Exam not found' }, { status: 404 });
      }

      // Check Exam Access
      const examAccess = await prisma.userExamAccess.findUnique({
        where: { userId_examBodyId: { userId: Number(userId), examBodyId: examBody.id } },
      });

      if (!examAccess) {
        return NextResponse.json({ error: 'Access denied: no access to this exam' }, { status: 403 });
      }

      // Check Subject Access for each requested subject
      for (const config of subjectsConfig) {
        const subject = await prisma.subject.findUnique({ where: { name: config.subjectName } });
        if (subject) {
          const subjectAccess = await prisma.userSubjectAccess.findUnique({
            where: { userId_subjectId: { userId: Number(userId), subjectId: subject.id } },
          });
          if (!subjectAccess) {
            return NextResponse.json({
              error: `Access denied: no access to subject ${config.subjectName}`
            }, { status: 403 });
          }
        }
      }
    }

    let allQuestions: any[] = [];

    for (const config of subjectsConfig) {
      const whereClause: any = {
        examBody: { name: examBodyName },
        subject: { name: config.subjectName }
      };

      if (config.topicName && config.topicName !== 'All') {
        whereClause.topic = { name: config.topicName };
      }

      // 1. Fetch only IDs for performance
      const allIds = await prisma.question.findMany({
        where: whereClause,
        select: { id: true }
      });

      // 2. Shuffle IDs
      const shuffledIds = allIds.map((q: any) => q.id).sort(() => 0.5 - Math.random());
      
      // 3. FEATURE #1: Slice to requested number (No hardcoded 50 cap)
      // If numQuestions is > 0, use it (capped at available questions). If 0/invalid, take all.
      const requestedCount = config.numQuestions || 0;
      const selectedIds = requestedCount > 0
        ? shuffledIds.slice(0, Math.min(requestedCount, shuffledIds.length))
        : shuffledIds;

      // 4. Fetch full question details
      const questions = await prisma.question.findMany({
        where: { id: { in: selectedIds } },
        include: { 
          options: true, 
          subject: true, 
          topic: true,
          passage: true 
        }
      });

      // 5. Sort to maintain shuffled order
      const randomized = questions.sort((a, b) => selectedIds.indexOf(a.id) - selectedIds.indexOf(b.id));
      
      // Attach subject name for frontend grouping/display
      randomized.forEach((q: any) => {
        q.customSubjectName = config.subjectName;
      });

      allQuestions = allQuestions.concat(randomized);
    }

    // Optional: Shuffle the final combined array so subjects are mixed (like real JAMB)
    allQuestions.sort(() => 0.5 - Math.random());

    return NextResponse.json({ 
      success: true, 
      questions: allQuestions, 
      totalTime,
      examBodyName
    });
  } catch (error) {
    console.error('Custom exam fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch custom exam' }, { status: 500 });
  }
}