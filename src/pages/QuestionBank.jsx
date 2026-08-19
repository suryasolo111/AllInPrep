import React, { useState } from 'react';
import { Search, Filter, BookOpen, CheckCircle, HelpCircle, Bookmark, Cpu, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { QUESTIONS_DATA } from '../data/questionsData';
import { EXAMS_DATA } from '../data/examsData';
import { toggleBookmarkStorage, getStoredBookmarks } from '../utils/storage';
import { solveDoubtAI } from '../utils/aiEngine';

export default function QuestionBank({ preselectedExamId, onNavigate, onBookmarkChange }) {
  const [selectedExam, setSelectedExam] = useState(preselectedExamId || 'all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [pyqOnly, setPyqOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [expandedSolutions, setExpandedSolutions] = useState({});
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [aiExplanationModal, setAiExplanationModal] = useState(null);

  const [bookmarks, setBookmarks] = useState(getStoredBookmarks());

  const filteredQuestions = QUESTIONS_DATA.filter((q) => {
    const matchesExam = selectedExam === 'all' || q.examId === selectedExam;
    const matchesDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
    const matchesPyq = !pyqOnly || q.isPYQ;
    const matchesQuery = q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesExam && matchesDiff && matchesPyq && matchesQuery;
  });

  const toggleSolution = (id) => {
    setExpandedSolutions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectOption = (qId, optionId) => {
    setSelectedAnswers(prev => ({ ...prev, [qId]: optionId }));
  };

  const handleBookmarkToggle = (q) => {
    const updated = toggleBookmarkStorage({ id: q.id, title: q.questionText, type: 'QUESTION', subject: q.subject, pyqYear: q.pyqYear });
    setBookmarks(updated);
    if (onBookmarkChange) onBookmarkChange(updated.length);
  };

  const openAiExplain = (q) => {
    const aiResult = solveDoubtAI(q.questionText, q.subject);
    setAiExplanationModal({ question: q, explanation: aiResult.answer });
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <BookOpen className="w-4 h-4" /> Practice Engine & PYQ Bank
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100 font-heading mt-1">
            Question Bank & Previous Year Papers
          </h1>
          <p className="text-xs text-slate-400">Step-by-step logic, official answer keys, and instant AI concept breakdown</p>
        </div>

        <button
          onClick={() => onNavigate('mock-test')}
          className="btn-primary text-xs px-5 py-2.5 flex items-center gap-2"
        >
          <span>Take Timed Mock Test</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Filter Controls */}
      <div className="glass-panel p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {/* Exam Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Target Exam</label>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="input-field py-2 text-xs"
            >
              <option value="all">All Exams</option>
              {EXAMS_DATA.map(e => (
                <option key={e.id} value={e.id}>{e.shortName}</option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="input-field py-2 text-xs"
            >
              <option value="all">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Search Query */}
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Search Keywords</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Topic, keyword..."
                className="input-field pl-8 py-2 text-xs"
              />
            </div>
          </div>

          {/* PYQ Checkbox */}
          <div className="flex items-end">
            <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer w-full text-xs text-slate-300 font-semibold">
              <input
                type="checkbox"
                checked={pyqOnly}
                onChange={(e) => setPyqOnly(e.target.checked)}
                className="rounded accent-amber-500"
              />
              <span>Show Official PYQs Only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <div className="glass-panel p-12 text-center text-slate-400 space-y-2">
            <HelpCircle className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-sm font-semibold">No questions matching current filter criteria.</p>
            <button onClick={() => { setSelectedExam('all'); setSelectedDifficulty('all'); setPyqOnly(false); setSearchQuery(''); }} className="text-xs text-indigo-400 underline">
              Reset Filters
            </button>
          </div>
        ) : (
          filteredQuestions.map((q, idx) => {
            const isBookmarked = bookmarks.some(b => b.id === q.id);
            const userChoice = selectedAnswers[q.id];
            const isShowSolution = expandedSolutions[q.id];

            return (
              <div key={q.id} className="glass-panel p-6 space-y-4 border-slate-800 hover:border-slate-700 transition-all">
                {/* Meta header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      Q{idx + 1} • {q.subject}
                    </span>
                    <span className="text-xs text-indigo-300 font-semibold">{q.topic}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {q.isPYQ && (
                      <span className="badge-pyq">
                        Official PYQ {q.pyqYear}
                      </span>
                    )}
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      q.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-300' :
                      q.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-300' : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {q.difficulty}
                    </span>
                    <button
                      onClick={() => handleBookmarkToggle(q)}
                      className={`p-1.5 rounded hover:bg-slate-800 ${isBookmarked ? 'text-amber-400' : 'text-slate-500'}`}
                      title="Save Question"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Question Text */}
                <div className="text-sm sm:text-base text-slate-100 font-medium whitespace-pre-line leading-relaxed">
                  {q.questionText}
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {q.options.map((opt) => {
                    let optionStyle = 'bg-slate-900/60 border-slate-800 text-slate-200 hover:bg-slate-800/60';
                    if (userChoice) {
                      if (opt.id === q.correctOption) {
                        optionStyle = 'bg-emerald-950/50 border-emerald-500/60 text-emerald-200 font-bold';
                      } else if (opt.id === userChoice) {
                        optionStyle = 'bg-rose-950/50 border-rose-500/60 text-rose-200 font-bold';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        className={`p-3 rounded-xl border text-xs text-left flex items-start gap-3 transition-all ${optionStyle}`}
                      >
                        <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {opt.id}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleSolution(q.id)}
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{isShowSolution ? 'Hide Solution' : 'View Step-by-Step Solution'}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => openAiExplain(q)}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1.5 rounded-lg"
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Explain via AI</span>
                  </button>
                </div>

                {/* Expanded Solution */}
                {isShowSolution && (
                  <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-2 text-xs animate-in fade-in">
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span>Correct Answer: Option ({q.correctOption})</span>
                      <span className="text-slate-500 font-normal">Official Solution Logic</span>
                    </div>
                    <p className="text-slate-300 whitespace-pre-line leading-relaxed">{q.officialExplanation}</p>
                    {q.hint && (
                      <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] mt-2">
                        <strong>Exam Tip:</strong> {q.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* AI Explanation Modal Popup */}
      {aiExplanationModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-xl glass-panel p-6 space-y-4 border-cyan-500/40 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <Cpu className="w-5 h-5" /> AI Concept Breakdown
              </div>
              <button onClick={() => setAiExplanationModal(null)} className="text-slate-400 hover:text-slate-200">✕</button>
            </div>
            <div className="text-xs text-slate-300 space-y-2 max-h-96 overflow-y-auto pr-1">
              <div className="p-3 rounded bg-slate-900 border border-slate-800 text-slate-200 font-medium">
                {aiExplanationModal.question.questionText}
              </div>
              <div className="whitespace-pre-line leading-relaxed">
                {aiExplanationModal.explanation}
              </div>
            </div>
            <div className="pt-2 text-right">
              <button onClick={() => setAiExplanationModal(null)} className="btn-secondary text-xs px-4 py-2">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
