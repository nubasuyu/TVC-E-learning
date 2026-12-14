'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from './components/Header';

export default function Dashboard() {
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const [examBodies, setExamBodies] = useState<any[]>([]);
  const [examSubjects, setExamSubjects] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Session still loading — keep showing spinner
    if (status === 'loading') {
      return;
    }

    // 2. Not logged in — redirect to login (prevents infinite loading)
    if (status === 'unauthenticated') {
      router.replace('/login');
      return;
    }

    // 3. Logged in as Admin/Teacher — redirect to admin dashboard
    if (session && ((session.user as any)?.role === 'TEACHER' || (session.user as any)?.role === 'ADMIN')) {
      router.replace('/admin');
      return;
    }

    // 4. Authenticated student — fetch catalog data
    fetch('/api/catalog')
      .then(res => res.json())
      .then(async (data) => {
        const bodies = data.examBodies || [];
        setExamBodies(bodies);
        
        // For each exam body, fetch its specific subjects (filtered by access & questions)
        const subjectsMap: Record<string, any[]> = {};
        await Promise.all(
          bodies.map(async (exam: any) => {
            try {
              const res = await fetch(`/api/subjects-by-exam?exam=${encodeURIComponent(exam.name)}`);
              const examData = await res.json();
              subjectsMap[exam.name] = examData.subjects || [];
            } catch (err) {
              subjectsMap[exam.name] = [];
            }
          })
        );
        setExamSubjects(subjectsMap);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load catalog', err);
        setLoading(false); // Always resolve loading, even on error
      });
  }, [session, status, router]);

  const goToPractice = (examName: string, subjectName: string) => {
    router.push(`/practice/${examName}/${subjectName}`);
  };

  // Show loading spinner only while session is loading OR data is being fetched
  if (loading || status === 'loading') {
    return (
      <main className="min-h-screen bg-virtue-cream flex items-center justify-center">
        <div className="text-virtue-brown text-xl font-semibold">Loading Dashboard...</div>
      </main>
    );
  }

  // Not authenticated — will redirect, render nothing in the meantime
  if (status === 'unauthenticated') {
    return null;
  }

  return (
    <main className="min-h-screen bg-virtue-cream">
      <Header />
      
      <div className="max-w-5xl mx-auto py-10 px-4">
        {/* Wounds to Wings Banner */}
        <div className="mb-8 bg-gradient-to-r from-virtue-brown to-virtue-orange rounded-2xl shadow-lg p-6 md:p-8 text-virtue-cream">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-virtue-cream/80 text-xs font-bold uppercase tracking-wider mb-1">JAMB UTME 2027 • Use of English</p>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">📖 Wounds to Wings</h2>
              <p className="text-virtue-cream/90 text-sm md:text-base">A Journey of Reclamation and Rise — Complete lesson notes, chapter quizzes and mock test. Read before you practice.</p>
            </div>
            <Link
              href="/lesson-notes"
              className="bg-virtue-cream text-virtue-brown px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors shadow-md whitespace-nowrap"
            >
              Read Now →
            </Link>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-virtue-brown mb-2">The Virtue College E-Learning</h1>
          <p className="text-virtue-brown/70 text-lg">Select your exam board and subject to begin practicing.</p>
        </div>

        {/* Custom Exam Builder Button */}
        <div className="mb-12 text-center">
          <button 
            onClick={() => router.push('/custom-exam')}
            className="bg-virtue-brown text-virtue-cream px-8 py-4 rounded-xl font-bold text-lg hover:bg-virtue-brown-light transition-all shadow-lg flex items-center gap-3 mx-auto group"
          >
            <span className="text-2xl">📝</span> 
            <span>Build Custom Mock Exam (Up to 4 Subjects)</span>
            <span className="bg-virtue-orange text-white text-xs px-3 py-1 rounded-full group-hover:scale-105 transition-transform">New</span>
          </button>
          <p className="text-sm text-virtue-brown/60 mt-3">Simulate a real JAMB exam with English + 3 subjects, custom time, and topic selection.</p>
        </div>

        {examBodies.length === 0 ? (
          <div className="text-center text-virtue-brown py-10">No exam bodies available.</div>
        ) : (
          <div className="space-y-10">
            {examBodies.map((exam) => {
              const subjectsForExam = examSubjects[exam.name] || [];
              
              // Hide exam section entirely if student has no access or no questions exist for it
              if (subjectsForExam.length === 0) return null;

              return (
                <div key={exam.id} className="bg-white rounded-2xl shadow-md border border-virtue-orange/10 overflow-hidden">
                  <div className="bg-virtue-brown p-6 text-virtue-cream">
                    <h2 className="text-2xl font-bold">{exam.name} Past Questions & Practice</h2>
                    <p className="text-virtue-cream/80 text-sm mt-1">Choose a subject below to see available topics and mock exams.</p>
                  </div>

                  <div className="p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {subjectsForExam.map((subject) => (
                      <button
                        key={subject.id}
                        onClick={() => goToPractice(exam.name, subject.name)}
                        className="flex flex-col items-center justify-center p-6 bg-virtue-cream rounded-xl border-2 border-transparent hover:border-virtue-orange hover:bg-virtue-cream-dark transition-all group"
                      >
                        <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform text-virtue-orange">
                          📚
                        </div>
                        <span className="font-semibold text-virtue-brown group-hover:text-virtue-orange text-center">
                          {subject.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}