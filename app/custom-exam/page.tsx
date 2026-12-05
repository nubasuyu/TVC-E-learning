'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { InlineMath } from 'react-katex';
import DOMPurify from 'dompurify';
import 'katex/dist/katex.min.css';
import Header from '@/app/components/Header';

// Helper: safely extract displayable HTML/text from the stored content field
const parseContent = (raw: any): string => {
  if (!raw) return '';
  try {
    const parsed = JSON.parse(raw);
    return parsed.text || raw;
  } catch (e) {
    return raw;
  }
};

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

export default function CustomExamPage() {
  const router = useRouter();
  const [step, setStep] = useState<'setup' | 'exam' | 'results'>('setup');

  // Setup State
  const [examBodies, setExamBodies] = useState<any[]>([]);
  const [allSubjects, setAllSubjects] = useState<any[]>([]);
  const [allTopics, setAllTopics] = useState<any[]>([]);
  const [examBody, setExamBody] = useState('');
  const [totalTime, setTotalTime] = useState(120);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [subjectConfigs, setSubjectConfigs] = useState<Record<string, { topic: string; numQuestions: number }>>({});

  // Exam State
  const [examData, setExamData] = useState<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Load exam bodies on mount
  useEffect(() => {
    fetch('/api/catalog')
      .then(res => res.json())
      .then(data => {
        const bodies = data.examBodies || [];
        setExamBodies(bodies);
        if (bodies.length > 0) {
          setExamBody(bodies[0].name);
        }
      })
      .catch(err => console.error('Failed to load exam bodies', err));
  }, []);

  // When exam body changes, fetch filtered subjects for that exam
  useEffect(() => {
    if (!examBody) return;

    fetch(`/api/subjects-by-exam?exam=${encodeURIComponent(examBody)}`)
      .then(res => res.json())
      .then(data => {
        const subjects = data.subjects || [];
        const topics = data.topics || [];
        setAllSubjects(subjects);
        setAllTopics(topics);

        // Reset selections when exam changes
        setSelectedSubjects([]);
        setSubjectConfigs({});

        // Auto-select first subject if available
        if (subjects.length > 0) {
          const firstSub = subjects[0].name;
          setSelectedSubjects([firstSub]);
          setSubjectConfigs({ [firstSub]: { topic: 'All', numQuestions: 10 } });
        }
      })
      .catch(err => console.error('Failed to load subjects for exam', err));
  }, [examBody]);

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

  // B. If student exits fullscreen (Esc), show the gate again so they can re-enter
  useEffect(() => {
    if (!isFullscreen || step !== 'exam') return;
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
  }, [isFullscreen, step]);

  const submitExam = useCallback(async (auto = false) => {
    if (!examData) return;

    if (!auto) {
      const confirmed = window.confirm("⚠️ Are you sure you want to submit your custom exam? You cannot change your answers after this.");
      if (!confirmed) return;
    } else {
      alert("⏰ Time is up or Security Violation! Your exam is being submitted automatically.");
    }

    let overallScore = 0;
    const subjectScores: Record<string, { score: number; total: number }> = {};

    examData.questions.forEach((q: any) => {
      const subjectName = q.customSubjectName || 'Unknown';
      if (!subjectScores[subjectName]) {
        subjectScores[subjectName] = { score: 0, total: 0 };
      }
      subjectScores[subjectName].total += 1;

      const selectedOption = q.options.find((o: any) => o.label === userAnswers[q.id]);
      if (selectedOption?.isCorrect) {
        overallScore++;
        subjectScores[subjectName].score += 1;
      }
    });

    setScore(overallScore);

    try {
      const savePromises = Object.entries(subjectScores).map(([subjectName, d]) =>
        fetch('/api/results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            examBody: examData.examBodyName,
            subject: subjectName,
            topic: 'Custom Mock',
            score: d.score,
            totalQuestions: d.total,
          }),
        })
      );
      await Promise.all(savePromises);
    } catch (error) {
      console.error('Failed to save custom exam results', error);
    }

    setStep('results');
  }, [examData, userAnswers]);

  // Timer logic
  useEffect(() => {
    if (step === 'exam' && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (step === 'exam' && timeLeft === 0 && examData) {
      submitExam(true);
    }
  }, [step, timeLeft, examData, submitExam]);

  // Ref to keep latest submitExam function without re-running the visibility effect
  const submitExamRef = useRef(submitExam);
  useEffect(() => {
    submitExamRef.current = submitExam;
  }, [submitExam]);

  // C. Auto-submit on tab switch / minimize — uses a ref so the listener stays
  //    permanently attached (no race with the fullscreenchange handler).
  useEffect(() => {
    if (step !== 'exam' || !examData) return;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        alert("⚠️ SECURITY VIOLATION: You left the exam screen! Your exam is being submitted automatically.");
        submitExamRef.current(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [step, examData]);

  // D. Warn if student tries to close the tab
  useEffect(() => {
    if (!isFullscreen || step !== 'exam') return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isFullscreen, step]);

  const toggleSubject = (subName: string) => {
    if (selectedSubjects.includes(subName)) {
      if (selectedSubjects.length <= 1) return;
      setSelectedSubjects(prev => prev.filter(s => s !== subName));
      const newConfigs = { ...subjectConfigs };
      delete newConfigs[subName];
      setSubjectConfigs(newConfigs);
    } else {
      if (selectedSubjects.length >= 4) { alert('Maximum 4 subjects allowed.'); return; }
      setSelectedSubjects(prev => [...prev, subName]);
      setSubjectConfigs(prev => ({ ...prev, [subName]: { topic: 'All', numQuestions: 10 } }));
    }
  };

  const updateConfig = (subName: string, field: 'topic' | 'numQuestions', value: any) => {
    setSubjectConfigs(prev => ({ ...prev, [subName]: { ...prev[subName], [field]: value } }));
  };

  const startExam = async () => {
    const subjectsConfig = selectedSubjects.map(sub => ({
      subjectName: sub,
      topicName: subjectConfigs[sub].topic,
      numQuestions: subjectConfigs[sub].numQuestions,
    }));
    const res = await fetch('/api/custom-exam', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ examBodyName: examBody, subjectsConfig, totalTime }),
    });
    const data = await res.json();
    if (data.success && data.questions.length > 0) {
      setExamData(data);
      setTimeLeft(data.totalTime * 60);
      setCurrentIndex(0);
      setUserAnswers({});
      setFlagged({});
      setStep('exam');
    } else {
      alert('No questions found for your selection. Try fewer questions or different topics.');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const currentQuestion = examData?.questions[currentIndex];

  // --- RENDER: SETUP ---
  if (step === 'setup') {
    return (
      <div className="min-h-screen bg-virtue-cream">
        <Header />
        <main className="max-w-4xl mx-auto py-10 px-4">
          <button onClick={() => router.push('/')} className="mb-6 text-virtue-brown hover:text-virtue-orange font-medium">← Back to Dashboard</button>
          <h1 className="text-3xl font-bold text-virtue-brown mb-2">Build Custom Mock Exam</h1>
          <p className="text-virtue-brown/70 mb-8">Simulate a real exam. Select your exam body, subjects, and question count.</p>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-virtue-orange/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-virtue-brown mb-1">Exam Body</label>
                <select value={examBody} onChange={(e) => setExamBody(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-virtue-orange outline-none">
                  {examBodies.map(exam => (
                    <option key={exam.id} value={exam.name}>{exam.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-virtue-brown mb-1">Total Time (Minutes)</label>
                <input type="number" value={totalTime} onChange={(e) => setTotalTime(parseInt(e.target.value))} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-virtue-orange outline-none" />
              </div>
            </div>
            <div className="border-t pt-6">
              <h3 className="font-bold text-virtue-brown mb-4">Select Subjects (Max 4)</h3>
              {allSubjects.length === 0 ? (
                <p className="text-gray-500 italic">No subjects available for {examBody}. You may not have been granted access, or there are no questions for this exam.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {allSubjects.map(sub => {
                    const isChecked = selectedSubjects.includes(sub.name);
                    return (
                      <label key={sub.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${isChecked ? 'bg-virtue-cream border-virtue-orange' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <input type="checkbox" checked={isChecked} onChange={() => toggleSubject(sub.name)} className="w-5 h-5 accent-virtue-orange" />
                        <span className="font-medium text-virtue-brown">{sub.name}</span>
                      </label>
                    );
                  })}
                </div>
              )}
              <div className="space-y-4">
                {selectedSubjects.map(subName => {
                  const subTopics = allTopics.filter(t => allSubjects.find(s => s.id === t.subjectId)?.name === subName);
                  const config = subjectConfigs[subName];
                  return (
                    <div key={subName} className="bg-virtue-cream p-4 rounded-lg border border-virtue-orange/20">
                      <h4 className="font-bold text-virtue-brown mb-3">{subName} Settings</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Topic</label>
                          <select value={config.topic} onChange={(e) => updateConfig(subName, 'topic', e.target.value)} className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-virtue-orange outline-none">
                            <option value="All">All Topics (Full Subject)</option>
                            {subTopics.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Number of Questions</label>
                          <input type="number" min="1" value={config.numQuestions} onChange={(e) => updateConfig(subName, 'numQuestions', Math.max(1, parseInt(e.target.value) || 1))} className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-virtue-orange outline-none" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <button onClick={startExam} className="w-full bg-virtue-brown text-virtue-cream py-4 rounded-xl font-bold text-lg hover:bg-virtue-brown-light transition-colors shadow-md mt-4">🚀 Start Custom Exam</button>
          </div>
        </main>
      </div>
    );
  }

  // --- FULLSCREEN GATE (shown before exam begins) ---
  if (step === 'exam' && !isFullscreen) {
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

  // --- RENDER: EXAM RUNNER (SECURE WRAPPER) ---
  if (step === 'exam' && examData && currentQuestion) {
    return (
      <div
        className="min-h-screen bg-virtue-cream flex flex-col select-none"
        onCopy={(e) => e.preventDefault()}
        onCut={(e) => e.preventDefault()}
        onPaste={(e) => e.preventDefault()}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="bg-white border-b border-virtue-orange/20 px-6 py-4 flex justify-between items-center sticky top-0 z-40 shadow-sm">
          <h2 className="font-bold text-virtue-brown text-lg">
            {examData.examBodyName} Custom Mock ({selectedSubjects.length} Subjects)
          </h2>
          <div className={`flex items-center gap-2 font-mono font-bold text-lg ${timeLeft < 300 ? 'text-red-600 animate-pulse' : 'text-virtue-brown'}`}>
            <span>⏱️</span> {formatTime(timeLeft)}
          </div>
        </div>

        <main className="flex-1 max-w-6xl mx-auto w-full py-8 px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-virtue-orange/10 min-h-[400px]">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-gray-500">QUESTION {currentIndex + 1} OF {examData.questions.length}</span>
                <button
                  onClick={() => setFlagged(prev => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }))}
                  className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${flagged[currentQuestion.id] ? 'bg-orange-200 text-orange-800' : 'bg-virtue-cream text-virtue-brown hover:bg-virtue-cream-dark'}`}
                >
                  {flagged[currentQuestion.id] ? '🚩 Flagged' : '⚑ Flag for Review'}
                </button>
              </div>

              <div className="mb-4">
                <span className="inline-block bg-virtue-brown text-virtue-cream text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {currentQuestion.customSubjectName}
                </span>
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

              <div className="text-virtue-brown text-lg mb-6 whitespace-pre-wrap">
                <RenderTextWithMath text={parseContent(currentQuestion.content)} />
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((opt: any) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all ${userAnswers[currentQuestion.id] === opt.label ? 'bg-virtue-cream border-virtue-orange' : 'border-gray-200 hover:bg-gray-50'}`}
                  >
                    <input
                      type="radio"
                      name={`q-${currentQuestion.id}`}
                      value={opt.label}
                      checked={userAnswers[currentQuestion.id] === opt.label}
                      onChange={() => setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: opt.label }))}
                      className="w-5 h-5 accent-virtue-orange mt-1"
                    />
                    <span className="font-bold text-virtue-brown w-6 mt-1">{opt.label}.</span>
                    <div className="flex-1 text-gray-700">
                      {opt.optionType === 'IMAGE' && opt.imageUrl && (
                        <img src={opt.imageUrl} alt={`Option ${opt.label}`} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} className="max-w-xs h-auto rounded border border-virtue-orange/20 mb-2" />
                      )}
                      <RenderTextWithMath text={opt.textContent || ''} />
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="px-6 py-3 bg-white border border-gray-300 rounded-lg font-semibold text-virtue-brown hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>
              <button
                onClick={() => setCurrentIndex(prev => Math.min(examData.questions.length - 1, prev + 1))}
                disabled={currentIndex === examData.questions.length - 1}
                className="px-6 py-3 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-virtue-orange/10 sticky top-24">
              <h3 className="font-bold text-virtue-brown mb-4 text-center">Question Navigator</h3>
              <div className="grid grid-cols-6 gap-2 mb-5">
                {examData.questions.map((q: any, idx: number) => {
                  let cellStyle = 'bg-virtue-cream text-virtue-brown';
                  if (userAnswers[q.id]) cellStyle = 'bg-green-500 text-white';
                  if (flagged[q.id]) cellStyle = 'bg-orange-400 text-white';
                  if (idx === currentIndex) cellStyle = 'bg-virtue-brown text-virtue-cream ring-2 ring-virtue-orange';
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-9 w-9 rounded-md text-sm font-bold transition-transform hover:scale-110 ${cellStyle}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <button onClick={() => submitExam(false)} className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors mb-5">
                Submit Exam
              </button>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-green-500"></span> Answered</div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-orange-400"></span> Flagged</div>
                <div className="flex items-center gap-2"><span className="w-4 h-4 rounded bg-virtue-cream border"></span> Not Answered</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // --- RENDER: RESULTS ---
  if (step === 'results' && examData) {
    const percentage = Math.round((score / examData.questions.length) * 100);

    const subjectBreakdown: Record<string, { score: number; total: number }> = {};
    examData.questions.forEach((q: any) => {
      const subjectName = q.customSubjectName || 'Unknown';
      if (!subjectBreakdown[subjectName]) subjectBreakdown[subjectName] = { score: 0, total: 0 };
      subjectBreakdown[subjectName].total += 1;
      const selectedOption = q.options.find((o: any) => o.label === userAnswers[q.id]);
      if (selectedOption?.isCorrect) subjectBreakdown[subjectName].score += 1;
    });

    return (
      <div className="min-h-screen bg-virtue-cream flex flex-col">
        <Header />
        <div className="flex-1 py-10 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8 text-center border-t-8 border-virtue-orange">
              <h1 className="text-3xl font-bold text-virtue-brown mb-2">Custom Exam Completed!</h1>
              <p className="text-virtue-brown/70 mb-6">Here is how you performed on your {examData.examBodyName} Custom Mock Exam.</p>

              <div className="flex justify-center gap-8 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-virtue-brown">{score}/{examData.questions.length}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">Total Score</div>
                </div>
                <div className="text-center">
                  <div className={`text-4xl font-bold ${percentage >= 50 ? 'text-green-600' : 'text-red-600'}`}>{percentage}%</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">Percentage</div>
                </div>
              </div>

              <div className="bg-virtue-cream p-4 rounded-lg mb-6 text-left">
                <h3 className="font-bold text-virtue-brown mb-3">📊 Score by Subject:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(subjectBreakdown).map(([subject, d]) => {
                    const subPercent = Math.round((d.score / d.total) * 100);
                    return (
                      <div key={subject} className="flex justify-between items-center bg-white p-3 rounded border border-virtue-orange/20">
                        <span className="font-semibold text-virtue-brown">{subject}</span>
                        <span className={`font-bold ${subPercent >= 50 ? 'text-green-600' : 'text-red-600'}`}>
                          {d.score}/{d.total} ({subPercent}%)
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => router.push('/')}
                className="px-6 py-3 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors"
              >
                Back to Dashboard
              </button>
            </div>

            <h2 className="text-xl font-bold text-virtue-brown mb-4">Question Breakdown & Corrections</h2>
            <div className="space-y-6">
              {examData.questions.map((q: any, index: number) => {
                const selectedOptionLabel = userAnswers[q.id];
                const correctOption = q.options.find((o: any) => o.isCorrect);
                const isCorrect = selectedOptionLabel === correctOption?.label;

                return (
                  <div key={q.id} className={`bg-white rounded-xl shadow-sm p-6 border-l-4 ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-virtue-brown">Question {index + 1}</h3>
                        <span className="inline-block bg-virtue-brown text-virtue-cream text-xs font-bold px-2 py-0.5 rounded mt-1">
                          {q.customSubjectName}
                        </span>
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
                      <RenderTextWithMath text={parseContent(q.content)} />
                    </div>

                    <div className="space-y-2 mb-4">
                      {q.options.map((opt: any) => {
                        const isSelected = selectedOptionLabel === opt.label;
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
                          <RenderTextWithMath text={parseContent(q.explanation)} />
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

  return null;
}