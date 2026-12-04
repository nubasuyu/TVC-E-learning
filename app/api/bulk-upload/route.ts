import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { questions } = body; // Array of question objects from CSV

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json({ error: 'No questions provided' }, { status: 400 });
    }

    let successCount = 0;
    let errorCount = 0;

    // Process each question
    for (const q of questions) {
      try {
        // 1. Find or Create Exam Body
        const examBody = await prisma.examBody.upsert({
          where: { name: q.exam },
          update: {},
          create: { name: q.exam },
        });

        // 2. Find or Create Subject
        const subject = await prisma.subject.upsert({
          where: { name: q.subject },
          update: {},
          create: { name: q.subject },
        });

        // 3. Find or Create Topic
        let topicId = null;
        if (q.topic && q.topic.trim() !== '') {
          let topic = await prisma.topic.findFirst({
            where: { name: q.topic, subjectId: subject.id }
          });
          if (!topic) {
            topic = await prisma.topic.create({
              data: { name: q.topic, subjectId: subject.id }
            });
          }
          topicId = topic.id;
        }

        // 4. Handle Comprehension Passages (NEW)
        let passageId = null;
        if (q.passage_title && q.passage_content) {
          // Try to find an existing passage with this title to avoid duplicates
          let passage = await prisma.passage.findFirst({
            where: { title: q.passage_title }
          });
          
          // If it doesn't exist, create it
          if (!passage) {
            passage = await prisma.passage.create({
              data: { 
                title: q.passage_title, 
                content: q.passage_content 
              }
            });
          }
          passageId = passage.id;
        }

        // 5. Prepare Options (Handling Text and Images)
        const optionsData = [
          { 
            label: 'A', 
            textContent: q.opt_a || null, 
            imageUrl: q.opt_a_image_url || null, 
            optionType: q.opt_a_image_url ? 'IMAGE' : 'TEXT', 
            isCorrect: q.correct === 'A' || q.correct === 'a' 
          },
          { 
            label: 'B', 
            textContent: q.opt_b || null, 
            imageUrl: q.opt_b_image_url || null, 
            optionType: q.opt_b_image_url ? 'IMAGE' : 'TEXT', 
            isCorrect: q.correct === 'B' || q.correct === 'b' 
          },
          { 
            label: 'C', 
            textContent: q.opt_c || null, 
            imageUrl: q.opt_c_image_url || null, 
            optionType: q.opt_c_image_url ? 'IMAGE' : 'TEXT', 
            isCorrect: q.correct === 'C' || q.correct === 'c' 
          },
          { 
            label: 'D', 
            textContent: q.opt_d || null, 
            imageUrl: q.opt_d_image_url || null, 
            optionType: q.opt_d_image_url ? 'IMAGE' : 'TEXT', 
            isCorrect: q.correct === 'D' || q.correct === 'd' 
          },
        ].filter(opt => opt.textContent || opt.imageUrl); // Only create options that have data

        // 6. Create the Question
        // Combine question_text and table_html for rendering
        const combinedText = (q.question_text || '') + (q.table_html ? `\n${q.table_html}` : '');

        await prisma.question.create({
          data: {
            examBodyId: examBody.id,
            subjectId: subject.id,
            topicId: topicId,
            passageId: passageId, // Link to passage if it exists
            year: parseInt(q.year) || 2024,
            imageUrl: q.question_image_url || null, // NEW: Question image
            content: JSON.stringify({ text: combinedText, table_html: q.table_html || '' }),
            explanation: q.explanation ? JSON.stringify({ text: q.explanation }) : null,
            options: {
              create: optionsData,
            },
          },
        });
        successCount++;
      } catch (error) {
        console.error('Error processing question:', q, error);
        errorCount++;
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: `Processed ${questions.length} questions. ${successCount} saved, ${errorCount} failed.` 
    });
  } catch (error) {
    console.error('Bulk upload error:', error);
    return NextResponse.json({ error: 'Failed to process bulk upload' }, { status: 500 });
  }
}