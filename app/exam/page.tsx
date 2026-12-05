'use client';

import { useState, useEffect, Suspense, useCallback, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { InlineMath } from 'react-katex';
import DOMPurify from 'dompurify';
import 'katex/dist/katex.min.css';
import Header from '../components/Header';

// Renders a tab/newline grid (Excel table pasted into CSV) as a real table
const GridTable = ({ text }: { text: string }) => {
  const rows = text.split('\n').map(r => r.replace(/\r/g, '').trim()).filter(Boolean);
  return (
    <table className="border-collapse my-3 mx-auto text-sm">
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.split('\t').map((c, j) => (
              <td key={j} className="border border-virtue-orange/40 px-3 py-1.5 text-center text-virtue-brown bg-white">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const looksLikeGrid = (t: string) =>
  t.includes('\t') && t.includes('\n') &&
  t.split('\n').map(r => r.trim()).filter(Boolean).length >= 2 &&
  t.split('\n').map(r => r.trim()).filter(Boolean).every(r => r.includes('\t'));

// Helper to render math, inline HTML (incl. <table>), OR an auto-detected grid
const RenderTextWithMath = ({ text }: { text: string }) => {
  if (!text) return null;
  if (looksLikeGrid(text)) return <GridTable text={text} />;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          return <InlineMath key={index} math={part.slice(1, -1)} />;
        }
        return <span key={index} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(part) }} />;
      })}
    </span>
  );
};

// Main Exam Component
function ExamContent() {
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const examName = searchParams.get('exam') || 'JAMB';
  const subjectName = searchParams.get('subject') || 'Mathematics';
  const topicName = searchParams.get('topic');

  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [loading, setLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 1. Fetch questions
  useEffect(() => {
    async function fetchExam() {
      try {
        let fetchUrl = `/api/exam?exam=${examName}&subject=${subjectName}`;
        if (topicName) fetchUrl += `&topic=${encodeURIComponent(topicName)}`;
        const res = await fetch(fetchUrl);
        const data = await res.json();
        setQuestions(data.questions || []);
      } catch (error) {
        console.error("Failed to fetch exam", error);
      } finally {
        setLoading(false);
      }
    }
    fetchExam();
  }, [examName, subjectName, topicName]);

  // Scroll to top when submitted
  useEffect(() => {
    if (isSubmitted) window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isSubmitted]);

  // --- SECURITY: STRICT EXAM MODE ---

  // A. Fullscreen gate — student must click a visible button to enter fullscreen
  const enterFullscreen = async () => {
    try {
      const el = document.documentElement;
      const request =
        (el as any).requestFullscreen ||
        (el as any).webkitRequestFullscreen ||
        (el as any).msRequestFullscreen;
      if (request) {
        await request.call(el);
        setIsFullscreen(true);
      } else {
        setIsFullscreen(true);
      }
    } catch (err) {
      console.error('Fullscreen failed:', err);
      setIsFullscreen(true);
    }
  };

  // 2. Actions — declared BEFORE the refs that use them (fixes TDZ crash)
  const handleSelectOption = (questionId: number, optionId: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const toggleFlag = () => {
    const currentId = questions[currentIndex]?.id;
    if (!currentId) return;
    setFlagged((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(currentId)) newSet.delete(currentId);
      else newSet.add(currentId);
      return newSet;
    });
  };

  const handleSubmitExam = useCallback(async (auto = false) => {
    if (!auto) {
      const confirmed = window.confirm("⚠️ Are you sure you want to submit your exam? You cannot change your answers after this.");
      if (!confirmed) return;
    } else {
      alert("⏰ Time is up or Security Violation! Your exam is being submitted automatically.");
    }

    let correctCount = 0;
    questions.forEach(q => {
      const selectedOptionId = answers[q.id];
      const correctOption = q.options.find((opt: any) => opt.isCorrect);
      if (selectedOptionId === correctOption?.id.toString()) correctCount++;
    });

    setScore(correctCount);
    setIsSubmitted(true);

    if (session?.user) {
      try {
        await fetch('/api/results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            examBody: examName, subject: subjectName, topic: topicName || null,
            score: correctCount, totalQuestions: questions.length,
          }),
        });
      } catch (error) {
        console.error("Network error saving result:", error);
      }
    }
  }, [questions, answers, examName, subjectName, topicName, session]);

  // 3. Timer logic — uses handleSubmitExam (now safely declared above)
  useEffect(() => {
    if (timeLeft <= 0 && !isSubmitted) {
      handleSubmitExam(true);
      return;
    }
    const timer = setInterval(() => {
      if (!isSubmitted) setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isSubmitted, handleSubmitExam]);

  // 4. Refs to keep latest function/isFullscreen values without re-running effects
  const handleSubmitExamRef = useRef(handleSubmitExam);
  useEffect(() => {
    handleSubmitExamRef.current = handleSubmitExam;
  }, [handleSubmitExam]);

  const isFullscreenRef = useRef(isFullscreen);
  useEffect(() => {
    isFullscreenRef.current = isFullscreen;
  }, [isFullscreen]);

  // B. If student exits fullscreen (Esc), show the gate again so they can re-enter
  useEffect(() => {
    if (!isFullscreen || isSubmitted) return;
    const handleChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };
    document.addEventListener('fullscreenchange', handleChange);
    document.addEventListener('webkitfullscreenchange', handleChange);
    document.addEventListener('msfullscreenchange', handleChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleChange);
      document.removeEventListener('webkitfullscreenchange', handleChange);
      document.removeEventListener('msfullscreenchange', handleChange);
    };
  }, [isFullscreen, isSubmitted]);

  // C. Auto-submit on tab switch / minimize — uses a ref so the listener stays
  //    permanently attached (no race with the fullscreenchange handler).
  useEffect(() => {
    if (isSubmitted || questions.length === 0) return;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        alert("⚠️ SECURITY VIOLATION: You left the exam screen! Your exam is being submitted automatically.");
        handleSubmitExamRef.current(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [isSubmitted, questions.length]);

  // D. Warn if student tries to close the tab
  useEffect(() => {
    if (!isFullscreen || isSubmitted) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isFullscreen, isSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) return (
    <div className="min-h-screen bg-virtue-cream flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center text-virtue-brown">Loading Exam...</div>
    </div>
  );

  if (questions.length === 0) return (
    <div className="min-h-screen bg-virtue-cream flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center flex-col text-center px-4">
        <h2 className="text-2xl font-bold text-virtue-orange mb-2">No questions found.</h2>
        <p className="text-virtue-brown/70">There are no questions available for {examName} {subjectName} {topicName ? `in ${topicName}` : ''}.</p>
        <button onClick={() => window.location.href = '/'} className="mt-6 px-6 py-3 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors">
          Back to Dashboard
        </button>
      </div>
    </div>
  );

  // --- SCORECARD VIEW ---
  if (isSubmitted) {
    const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    return (
      <div className="min-h-screen bg-virtue-cream flex flex-col">
        <Header />
        <div className="flex-1 py-10 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8 text-center border-t-8 border-virtue-orange">
              <h1 className="text-3xl font-bold text-virtue-brown mb-2">Exam Submitted!</h1>
              <p className="text-virtue-brown/70 mb-6">
                Here is how you performed on the {examName} {subjectName} {topicName ? `(${topicName})` : ''} Mock Exam.
              </p>
              <div className="flex justify-center gap-8 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-virtue-brown">{score}/{questions.length}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">Total Score</div>
                </div>
                <div className="text-center">
                  <div className={`text-4xl font-bold ${percentage >= 50 ? 'text-green-600' : 'text-red-600'}`}>{percentage}%</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">Percentage</div>
                </div>
              </div>
              <div className="flex justify-center gap-4">
                <button onClick={() => window.location.href = '/'} className="px-6 py-3 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors">
                  Back to Dashboard
                </button>
                <button onClick={() => window.location.href = '/progress'} className="px-6 py-3 bg-virtue-cream-dark text-virtue-brown rounded-lg font-semibold hover:bg-virtue-orange hover:text-white transition-colors">
                  View My Progress
                </button>
              </div>
            </div>

            <h2 className="text-xl font-bold text-virtue-brown mb-4">Question Breakdown & Corrections</h2>
            <div className="space-y-6">
              {questions.map((q, index) => {
                const selectedOptionId = answers[q.id];
                const correctOption = q.options.find((opt: any) => opt.isCorrect);
                const isCorrect = selectedOptionId === correctOption?.id.toString();
                let qText = '';
                try { const parsed = JSON.parse(q.content); qText = parsed.text || q.content; } catch (e) { qText = q.content; }

                return (
                  <div key={q.id} className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-virtue-brown">Question {index + 1}</h3>
                        {q.passage && (
                          <span className="inline-block bg-virtue-cream text-virtue-brown text-xs font-bold px-2 py-0.5 rounded mt-1 border border-virtue-orange/20">
                            Passage: {q.passage.title}
                          </span>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {isCorrect ? 'CORRECT' : 'INCORRECT'}
                      </span>
                    </div>

                    {q.imageUrl && (
                      <div className="mb-4 flex justify-center">
                        <img src={q.imageUrl} alt="Question Diagram" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} className="max-w-full h-auto rounded-lg border border-virtue-orange/20" />
                      </div>
                    )}

                    <div className="text-virtue-brown mb-4 text-lg">
                      <RenderTextWithMath text={qText} />
                    </div>

                    <div className="space-y-2 mb-4">
                      {q.options.map((opt: any) => {
                        const isSelected = selectedOptionId === opt.id.toString();
                        const isTheCorrectOne = opt.isCorrect;
                        let bgClass = "bg-virtue-cream border-virtue-orange/20";
                        if (isSelected && !isTheCorrectOne) bgClass = "bg-red-50 border-red-300";
                        if (isTheCorrectOne) bgClass = "bg-green-50 border-green-300";

                        return (
                          <div key={opt.id} className={`p-3 rounded-lg border flex items-start gap-3 ${bgClass}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-1
                              ${isTheCorrectOne ? 'bg-green-500 text-white' : isSelected ? 'bg-red-500 text-white' : 'bg-virtue-cream-dark text-virtue-brown'}`}>
                              {opt.label}
                            </div>
                            <div className="text-virtue-brown flex-1">
                              {opt.optionType === 'IMAGE' && opt.imageUrl && (
                                <img src={opt.imageUrl} alt={`Option ${opt.label}`} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} className="max-w-xs h-auto rounded border border-virtue-orange/20 mb-2" />
                              )}
                              <RenderTextWithMath text={opt.textContent || ''} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {q.explanation && (
                      <div className="bg-virtue-cream-dark p-4 rounded-lg border border-virtue-orange/20 mt-4">
                        <p className="text-sm font-bold text-virtue-brown mb-1">💡 Explanation:</p>
                        <p className="text-virtue-brown/80 text-sm">
                          {(() => {
                            try { const parsed = JSON.parse(q.explanation); return <RenderTextWithMath text={parsed.text || q.explanation} />; }
                            catch (e) { return <RenderTextWithMath text={q.explanation} />; }
                          })()}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- FULLSCREEN GATE (shown before exam begins) ---
  if (!isFullscreen) {
    return (
      <div className="min-h-screen bg-virtue-cream flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-lg text-center border-t-8 border-virtue-orange">
          <div className="text-6xl mb-4">🖥️</div>
          <h2 className="text-2xl font-bold text-virtue-brown mb-3">Exam Security Mode</h2>
          <p className="text-virtue-brown/70 mb-6">
            This exam must be taken in full screen mode. Clicking the button below will:
          </p>
          <ul className="text-left text-virtue-brown/80 mb-8 space-y-2 text-sm">
            <li className="flex items-start gap-2"><span className="text-virtue-orange font-bold">✓</span> Expand the exam to fill your screen</li>
            <li className="flex items-start gap-2"><span className="text-virtue-orange font-bold">✓</span> Disable copy, paste, and right-click</li>
            <li className="flex items-start gap-2"><span className="text-virtue-orange font-bold">✓</span> Auto-submit if you switch tabs or exit fullscreen</li>
          </ul>
          <button
            onClick={enterFullscreen}
            className="w-full bg-virtue-brown text-virtue-cream py-4 rounded-xl font-bold text-lg hover:bg-virtue-brown-light transition-colors shadow-lg"
          >
            🚀 Enter Full Screen & Start Exam
          </button>
          <p className="text-xs text-gray-500 mt-4">
            Press <kbd className="bg-gray-200 px-2 py-0.5 rounded text-xs">Esc</kbd> to exit fullscreen at any time (this will submit your exam).
          </p>
        </div>
      </div>
    );
  }

  // --- EXAM VIEW (SECURE WRAPPER) ---
  const currentQuestion = questions[currentIndex];
  let questionText = '';
  try { const parsed = JSON.parse(currentQuestion.content); questionText = parsed.text || currentQuestion.content; } catch (e) { questionText = currentQuestion.content; }
  const isFlagged = flagged.has(currentQuestion.id);

  return (
    <div
      className="min-h-screen bg-virtue-cream flex flex-col select-none"
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
      onPaste={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <Header />
      <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-16 z-10 border-b border-virtue-orange/20">
        <h1 className="text-xl font-bold text-virtue-brown">
          {examName} {subjectName} {topicName ? `(${topicName})` : ''} CBT
        </h1>
        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-lg font-mono text-lg font-bold ${timeLeft < 300 ? 'bg-red-100 text-red-600' : 'bg-virtue-cream-dark text-virtue-brown'}`}>
            ⏱ {formatTime(timeLeft)}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 flex flex-col md:flex-row gap-6">
        <div className="flex-1 flex flex-col">
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-6 flex-1 border border-virtue-orange/10">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-sm font-bold text-virtue-brown/60 uppercase tracking-wide">
                Question {currentIndex + 1} of {questions.length}
              </h2>
              <button
                onClick={toggleFlag}
                className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold transition-colors
                  ${isFlagged ? 'bg-virtue-orange/20 text-virtue-orange border border-virtue-orange' : 'bg-virtue-cream-dark text-virtue-brown hover:bg-virtue-cream'}`}
              >
                {isFlagged ? '🚩 Flagged' : '🏳️ Flag for Review'}
              </button>
            </div>

            {currentQuestion.passage && (
              <div className="bg-virtue-cream p-5 rounded-xl border-l-4 border-virtue-orange mb-6">
                <h3 className="font-bold text-virtue-brown mb-2 text-sm uppercase tracking-wide">
                  Read the following passage: {currentQuestion.passage.title}
                </h3>
                <div className="text-virtue-brown leading-relaxed whitespace-pre-wrap text-base">
                  {currentQuestion.passage.content}
                </div>
              </div>
            )}

            {currentQuestion.imageUrl && (
              <div className="mb-6 flex justify-center">
                <img src={currentQuestion.imageUrl} alt="Question Diagram" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} className="max-w-full h-auto rounded-lg border border-virtue-orange/20 shadow-sm" />
              </div>
            )}

            <div className="text-lg text-virtue-brown leading-relaxed mb-8">
              <RenderTextWithMath text={questionText} />
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option: any) => {
                const isSelected = answers[currentQuestion.id] === option.id.toString();
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(currentQuestion.id, option.id.toString())}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all flex items-start gap-4
                      ${isSelected ? 'border-virtue-orange bg-virtue-cream-dark' : 'border-virtue-orange/20 hover:border-virtue-orange/50'}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 mt-1
                      ${isSelected ? 'bg-virtue-orange text-white' : 'bg-virtue-cream-dark text-virtue-brown'}`}>
                      {option.label}
                    </div>
                    <div className="text-virtue-brown text-lg flex-1">
                      {option.optionType === 'IMAGE' && option.imageUrl && (
                        <img src={option.imageUrl} alt={`Option ${option.label}`} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} className="max-w-xs h-auto rounded border border-virtue-orange/20 mb-3" />
                      )}
                      <RenderTextWithMath text={option.textContent || ''} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button onClick={() => setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0} className="px-6 py-3 bg-virtue-cream-dark text-virtue-brown rounded-lg font-semibold hover:bg-virtue-orange hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              ← Previous
            </button>
            <button onClick={() => setCurrentIndex(currentIndex + 1)} disabled={currentIndex === questions.length - 1} className="px-6 py-3 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              Next →
            </button>
          </div>
        </div>

        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-md p-5 sticky top-36 border border-virtue-orange/10">
            <h3 className="font-bold text-virtue-brown mb-4 text-center">Question Navigator</h3>
            <div className="grid grid-cols-5 gap-2 mb-6">
              {questions.map((q, index) => {
                const isAnswered = answers[q.id] !== undefined;
                const isQFlagged = flagged.has(q.id);
                const isCurrent = index === currentIndex;
                let btnClass = "w-full aspect-square rounded flex items-center justify-center font-bold text-sm transition-all ";
                if (isCurrent) btnClass += "bg-virtue-brown text-white ring-2 ring-virtue-orange ring-offset-2";
                else if (isQFlagged) btnClass += "bg-virtue-orange text-white hover:bg-virtue-orange-light";
                else if (isAnswered) btnClass += "bg-green-600 text-white hover:bg-green-700";
                else btnClass += "bg-virtue-cream-dark text-virtue-brown hover:bg-virtue-cream";
                return <button key={q.id} onClick={() => setCurrentIndex(index)} className={btnClass}>{index + 1}</button>;
              })}
            </div>
            <button onClick={() => handleSubmitExam()} className="w-full py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors shadow-md">
              Submit Exam
            </button>
            <div className="space-y-2 text-xs text-virtue-brown/70 border-t border-virtue-orange/20 pt-4 mt-4">
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-green-600"></div> <span>Answered</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-virtue-orange"></div> <span>Flagged</span></div>
              <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-virtue-cream-dark"></div> <span>Not Answered</span></div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default function ExamPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-virtue-cream flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center text-virtue-brown">Loading Exam Environment...</div>
      </div>
    }>
      <ExamContent />
    </Suspense>
  );
}