'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/app/components/Header';
import { UploadButton } from '@/lib/uploadthing';

// Extract human-readable text from stored JSON content
const extractText = (raw: any): { text: string; tableHtml: string } => {
  if (!raw) return { text: '', tableHtml: '' };
  try {
    const parsed = JSON.parse(raw);
    return { text: parsed.text || '', tableHtml: parsed.table_html || '' };
  } catch {
    return { text: String(raw), tableHtml: '' };
  }
};

export default function ManageQuestionsPage() {
  const router = useRouter();
  const [subjects, setSubjects] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);

  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(0);

  // Edit Modal State
  const [editingQuestion, setEditingQuestion] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/catalog')
      .then(res => res.json())
      .then(data => {
        setSubjects(data.subjects || []);
        setTopics(data.topics || []);
      });
  }, []);

  const fetchQuestions = async (page = 1) => {
    if (!selectedSubject) return;
    setLoading(true);
    try {
      const url = new URL('/api/admin/questions', window.location.origin);
      url.searchParams.append('subject', selectedSubject);
      if (selectedTopic) url.searchParams.append('topic', selectedTopic);
      url.searchParams.append('page', page.toString());

      const res = await fetch(url.toString());
      const data = await res.json();
      setQuestions(data.questions || []);
      setTotalPages(data.totalPages || 1);
      setTotalQuestions(data.total || 0);
      setCurrentPage(page);

      // Scroll to top of the list when page changes
      window.scrollTo({ top: 300, behavior: 'smooth' });
    } catch (error) {
      console.error('Failed to fetch questions', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (q: any) => {
    const { text, tableHtml } = extractText(q.content);
    const { text: expText } = extractText(q.explanation);
    setEditingQuestion(q);
    setEditForm({
      questionId: q.id,
      contentText: text,
      tableHtml: tableHtml,
      explanation: expText,
      year: q.year || 2024,
      imageUrl: q.imageUrl || '',
      options: q.options.map((opt: any) => ({ ...opt })),
    });
  };

  const updateOption = (idx: number, field: string, value: any) => {
    setEditForm((prev: any) => {
      const newOpts = [...prev.options];
      newOpts[idx] = { ...newOpts[idx], [field]: value };
      return { ...prev, options: newOpts };
    });
  };

  const handleSaveEdit = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/questions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: editForm.questionId,
          content: { text: editForm.contentText, table_html: editForm.tableHtml },
          explanation: editForm.explanation,
          year: editForm.year,
          imageUrl: editForm.imageUrl,
          options: editForm.options,
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert('✅ Question updated successfully!');
        setEditingQuestion(null);
        setEditForm(null);
        fetchQuestions(currentPage); // Refresh current page
      } else {
        alert('❌ Error: ' + data.error);
      }
    } catch (error) {
      alert('❌ Network error');
    } finally {
      setSaving(false);
    }
  };

  const filteredTopics = selectedSubject
    ? topics.filter(t => {
        const sub = subjects.find(s => s.id === t.subjectId);
        return sub && sub.name === selectedSubject;
      })
    : [];

  return (
    <div className="min-h-screen bg-virtue-cream">
      <Header />
      <main className="max-w-6xl mx-auto py-10 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-virtue-brown">Manage Questions</h1>
          <button onClick={() => router.push('/admin')} className="px-4 py-2 bg-virtue-cream-dark text-virtue-brown rounded-lg font-semibold hover:bg-virtue-orange hover:text-white transition-colors">
            ← Back to Dashboard
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-virtue-orange/10 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-virtue-brown mb-1">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => { setSelectedSubject(e.target.value); setSelectedTopic(''); setCurrentPage(1); setQuestions([]); setTotalPages(1); setTotalQuestions(0); }}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-virtue-orange outline-none"
            >
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-virtue-brown mb-1">Topic (Optional)</label>
            <select
              value={selectedTopic}
              onChange={(e) => { setSelectedTopic(e.target.value); setCurrentPage(1); }}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-virtue-orange outline-none"
            >
              <option value="">All Topics</option>
              {filteredTopics.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => fetchQuestions(1)}
              disabled={!selectedSubject || loading}
              className="w-full bg-virtue-brown text-virtue-cream py-2 rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors disabled:bg-gray-400"
            >
              {loading ? 'Loading...' : 'Load Questions'}
            </button>
          </div>
        </div>

        {/* Questions List */}
        {questions.length > 0 && (
          <div className="space-y-4">
            {questions.map((q, index) => {
              const { text } = extractText(q.content);
              // Global question number across all pages
              const globalIndex = (currentPage - 1) * 50 + index + 1;
              return (
                <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-virtue-orange/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold text-virtue-orange uppercase tracking-wider">Q{globalIndex} (ID: {q.id})</span>
                      <span className="text-xs text-gray-500 ml-2">{q.examBody?.name} • {q.year}</span>
                      {q.topic && <span className="text-xs bg-virtue-cream text-virtue-brown px-2 py-1 rounded ml-2">{q.topic.name}</span>}
                    </div>
                    <button
                      onClick={() => handleEditClick(q)}
                      className="text-sm bg-virtue-orange text-white px-4 py-2 rounded-lg hover:bg-virtue-orange-light transition-colors"
                    >
                      ✏️ Edit
                    </button>
                  </div>

                  {/* Question image preview in list */}
                  {q.imageUrl && (
                    <div className="mb-3">
                      <img src={q.imageUrl} alt="Question" className="max-w-xs h-auto rounded border border-virtue-orange/20" />
                    </div>
                  )}

                  <div className="text-virtue-brown mb-4 whitespace-pre-wrap">{text}</div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((opt: any) => (
                      <div key={opt.id} className={`p-3 rounded-lg border ${opt.isCorrect ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                        <span className="font-bold text-virtue-brown mr-2">{opt.label}.</span>
                        {opt.optionType === 'IMAGE' && opt.imageUrl ? (
                          <img src={opt.imageUrl} alt="Option" className="h-20 w-auto rounded mt-1" />
                        ) : (
                          <span className="text-gray-700">{opt.textContent}</span>
                        )}
                        {opt.isCorrect && <span className="ml-2 text-green-600 text-xs font-bold">✓ Correct</span>}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination Controls */}
        {questions.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center mt-8 bg-white p-4 rounded-xl shadow-sm border border-virtue-orange/10 gap-4">
            <div className="text-sm text-virtue-brown/70">
              Showing <span className="font-bold text-virtue-brown">{questions.length}</span> of <span className="font-bold text-virtue-brown">{totalQuestions}</span> questions
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => fetchQuestions(currentPage - 1)}
                disabled={currentPage === 1 || loading}
                className="px-5 py-2 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              <span className="text-virtue-brown font-bold text-sm">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() => fetchQuestions(currentPage + 1)}
                disabled={currentPage === totalPages || loading}
                className="px-5 py-2 bg-virtue-brown text-virtue-cream rounded-lg font-semibold hover:bg-virtue-brown-light transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Empty state */}
        {questions.length === 0 && !loading && selectedSubject && (
          <div className="text-center text-virtue-brown/70 py-10 bg-white rounded-xl border border-virtue-orange/10">
            No questions found for this selection.
          </div>
        )}

        {/* Edit Modal */}
        {editingQuestion && editForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
              <h2 className="text-xl font-bold text-virtue-brown mb-4">Edit Question</h2>

              <div className="space-y-4">
                {/* Question Image Upload */}
                <div>
                  <label className="block text-sm font-medium text-virtue-brown mb-1">Question Image (diagram/graph/map)</label>
                  {editForm.imageUrl ? (
                    <div className="flex items-center gap-4 bg-virtue-cream p-3 rounded-lg border border-virtue-orange/20">
                      <img src={editForm.imageUrl} alt="Question" className="h-24 w-auto rounded border" />
                      <div className="flex flex-col">
                        <span className="text-xs text-green-600 font-bold">Image Uploaded!</span>
                        <button
                          type="button"
                          onClick={() => setEditForm({ ...editForm, imageUrl: '' })}
                          className="text-xs text-red-600 hover:underline mt-1"
                        >
                          Remove Image
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="inline-block bg-virtue-orange hover:bg-virtue-orange-light rounded-lg p-1 cursor-pointer transition-colors">
                      <UploadButton
                        endpoint="imageUploader"
                        onClientUploadComplete={(res) => setEditForm({ ...editForm, imageUrl: res[0].url })}
                        onUploadError={(error: Error) => alert(`Upload Error: ${error.message}`)}
                        content={{ button({ ready }) { return <div className="text-white font-bold px-4 py-2">{ready ? '📤 Upload Question Image' : 'Uploading...'}</div>; }}}
                        appearance={{ button: "bg-virtue-orange hover:bg-virtue-orange-light text-white font-bold py-2 px-4 rounded-lg !important", allowedContent: "hidden" }}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-virtue-brown mb-1">Question Text</label>
                  <textarea
                    value={editForm.contentText}
                    onChange={(e) => setEditForm({ ...editForm, contentText: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-3 h-32 focus:ring-2 focus:ring-virtue-orange outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-virtue-brown mb-1">Explanation (Optional)</label>
                  <textarea
                    value={editForm.explanation}
                    onChange={(e) => setEditForm({ ...editForm, explanation: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-3 h-20 focus:ring-2 focus:ring-virtue-orange outline-none"
                  />
                </div>
                <div className="w-32">
                  <label className="block text-sm font-medium text-virtue-brown mb-1">Year</label>
                  <input
                    type="number"
                    value={editForm.year}
                    onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-virtue-orange outline-none"
                  />
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold text-virtue-brown mb-3">Options</h3>
                  {editForm.options.map((opt: any, idx: number) => (
                    <div key={opt.id} className="bg-virtue-cream p-4 rounded-lg border border-virtue-orange/20 mb-3 space-y-2">
                      <div className="flex gap-3 items-start">
                        <span className="font-bold text-virtue-brown mt-2 w-6">{opt.label}</span>
                        <input
                          type="text"
                          value={opt.textContent || ''}
                          onChange={(e) => updateOption(idx, 'textContent', e.target.value)}
                          className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-virtue-orange outline-none"
                          placeholder="Option text"
                        />
                        <label className="flex items-center gap-2 text-sm text-virtue-brown mt-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={opt.isCorrect}
                            onChange={(e) => updateOption(idx, 'isCorrect', e.target.checked)}
                            className="w-4 h-4 accent-virtue-orange"
                          />
                          Correct
                        </label>
                      </div>

                      {/* Option Image Upload */}
                      <div className="ml-9">
                        {opt.imageUrl ? (
                          <div className="flex items-center gap-3 bg-white p-2 rounded border border-virtue-orange/20">
                            <img src={opt.imageUrl} alt="Option" className="h-16 w-16 object-cover rounded border" />
                            <button
                              type="button"
                              onClick={() => updateOption(idx, 'imageUrl', '')}
                              className="text-xs text-red-600 hover:underline"
                            >
                              Remove Image
                            </button>
                          </div>
                        ) : (
                          <div className="inline-block bg-virtue-orange hover:bg-virtue-orange-light rounded-lg p-1 cursor-pointer transition-colors">
                            <UploadButton
                              endpoint="imageUploader"
                              onClientUploadComplete={(res) => updateOption(idx, 'imageUrl', res[0].url)}
                              onUploadError={(error: Error) => alert(`Upload Error: ${error.message}`)}
                              content={{ button({ ready }) { return <div className="text-white text-sm font-bold px-3 py-1">{ready ? '📤 Option Image' : 'Uploading...'}</div>; }}}
                              appearance={{ button: "bg-virtue-orange hover:bg-virtue-orange-light text-white font-bold py-1 px-3 rounded !important", allowedContent: "hidden" }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
                <button
                  onClick={() => { setEditingQuestion(null); setEditForm(null); }}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={saving}
                  className="px-6 py-2 bg-virtue-orange text-white rounded-lg font-semibold hover:bg-virtue-orange-light transition-colors disabled:bg-gray-400"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}