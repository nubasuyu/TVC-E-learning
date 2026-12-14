import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

// Normalize content to a JSON string {text, table_html} that the exam page can parse.
// Accepts an object {text, table_html}, a JSON string, or plain text.
const normalizeContent = (raw: any): string => {
  if (raw == null) return JSON.stringify({ text: '', table_html: '' });
  if (typeof raw === 'object') {
    return JSON.stringify({ text: raw.text || '', table_html: raw.table_html || '' });
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return JSON.stringify({ text: parsed.text || '', table_html: parsed.table_html || '' });
    }
  } catch {
    /* not JSON — treat as plain text */
  }
  return JSON.stringify({ text: String(raw), table_html: '' });
};

// Normalize explanation to a JSON string {text} (or null when empty).
const normalizeExplanation = (raw: any): string | null => {
  if (raw == null || raw === '') return null;
  if (typeof raw === 'object') return JSON.stringify({ text: raw.text || '' });
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && 'text' in parsed) return JSON.stringify(parsed);
  } catch {
    /* not JSON — treat as plain text */
  }
  return JSON.stringify({ text: String(raw) });
};

// GET: Fetch questions for a specific subject/topic with pagination
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !['ADMIN', 'TEACHER'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const subjectName = searchParams.get('subject');
    const topicName = searchParams.get('topic');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    if (!subjectName) {
      return NextResponse.json({ error: 'Subject is required' }, { status: 400 });
    }

    const whereClause: any = { subject: { name: subjectName } };
    if (topicName && topicName.trim() !== '') {
      whereClause.topic = { name: topicName };
    }

    // Get total count for pagination
    const totalQuestions = await prisma.question.count({ where: whereClause });

    // Calculate skip value
    const skip = (page - 1) * limit;

    const questions = await prisma.question.findMany({
      where: whereClause,
      include: {
        options: { orderBy: { label: 'asc' } },
        topic: true,
        examBody: true,
      },
      orderBy: { id: 'desc' },
      skip: skip,
      take: limit,
    });

    return NextResponse.json({
      questions,
      total: totalQuestions,
      page,
      limit,
      totalPages: Math.ceil(totalQuestions / limit),
    });
  } catch (error) {
    console.error('Fetch questions error:', error);
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
  }
}

// PUT: Update a question (text, explanation, year, QUESTION IMAGE) and its options
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !['ADMIN', 'TEACHER'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { questionId, content, explanation, year, imageUrl, options } = body;

    if (!questionId) {
      return NextResponse.json({ error: 'questionId is required' }, { status: 400 });
    }

    // 1. Update the question — including the question-stem image
    await prisma.question.update({
      where: { id: parseInt(questionId) },
      data: {
        content: normalizeContent(content),
        explanation: normalizeExplanation(explanation),
        year: parseInt(year) || 2024,
        imageUrl: imageUrl || null,
      },
    });

    // 2. Update options sequentially (text, option image, correctness)
    if (options && Array.isArray(options)) {
      for (const opt of options) {
        await prisma.option.update({
          where: { id: parseInt(opt.id) },
          data: {
            textContent: opt.textContent || null,
            imageUrl: opt.imageUrl || null,
            optionType: opt.imageUrl ? 'IMAGE' : 'TEXT',
            isCorrect: !!opt.isCorrect,
          },
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update question error:', error);
    return NextResponse.json({ error: 'Failed to update question' }, { status: 500 });
  }
}