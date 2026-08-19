import React, { useState, useEffect } from 'react';
import { Search, BookOpen, ShieldCheck, FileText, Cpu, Compass, X, ArrowRight } from 'lucide-react';
import { EXAMS_DATA } from '../data/examsData';
import { QUESTIONS_DATA } from '../data/questionsData';

export default function CommandPalette({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredExams = EXAMS_DATA.filter((e) =>
    e.title.toLowerCase().includes(query.toLowerCase()) ||
    e.shortName.toLowerCase().includes(query.toLowerCase()) ||
    e.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredQuestions = QUESTIONS_DATA.filter((q) =>
    q.questionText.toLowerCase().includes(query.toLowerCase()) ||
    q.subject.toLowerCase().includes(query.toLowerCase()) ||
    q.topic.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-start justify-center pt-16 px-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl glass-panel p-0 overflow-hidden shadow-2xl border-indigo-500/30">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900/60">
          <Search className="w-5 h-5 text-indigo-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search verified official notifications, exams, PYQs, topics, or AI tools... (Ctrl+K)"
            className="flex-1 bg-transparent border-none text-slate-100 placeholder-slate-500 focus:outline-none text-sm font-medium"
            autoFocus
          />
          <button onClick={() => onClose(false)} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {/* Quick Shortcuts */}
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 mb-1.5">
              Quick AI Navigation
            </p>
             <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => { onNavigate('ai-assistant'); onClose(false); }}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-indigo-950/30 hover:bg-indigo-900/40 border border-indigo-500/20 text-left"
              >
                <Cpu className="w-4 h-4 text-indigo-400" />
                <div>
                  <p className="text-xs font-bold text-slate-200">AI doubts</p>
                  <p className="text-[10px] text-slate-400">Roadmap & solver</p>
                </div>
              </button>
              <button
                onClick={() => { onNavigate('syllabus-player'); onClose(false); }}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-violet-950/30 hover:bg-violet-900/40 border border-violet-500/20 text-left"
              >
                <BookOpen className="w-4 h-4 text-violet-400" />
                <div>
                  <p className="text-xs font-bold text-slate-200">Syllabus Player</p>
                  <p className="text-[10px] text-slate-400">Chapters & videos</p>
                </div>
              </button>
              <button
                onClick={() => { onNavigate('mock-test'); onClose(false); }}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-emerald-950/30 hover:bg-emerald-900/40 border border-emerald-500/20 text-left"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="text-xs font-bold text-slate-200">Mock Simulator</p>
                  <p className="text-[10px] text-slate-400">Full-length exams</p>
                </div>
              </button>
            </div>
          </div>

          {/* Official Exams */}
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 mb-1.5">
              Official Verified Exams ({filteredExams.length})
            </p>
            <div className="space-y-1">
              {filteredExams.map((exam) => (
                <button
                  key={exam.id}
                  onClick={() => { onNavigate('exam-detail', exam.id); onClose(false); }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-800/60 border border-transparent hover:border-slate-700 text-left transition-all"
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-slate-200">{exam.title}</span>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{exam.conductingBody}</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-indigo-300 font-semibold flex items-center gap-1">
                    {exam.shortName} <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Question Bank match */}
          {filteredQuestions.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 mb-1.5">
                Question Bank Matches ({filteredQuestions.length})
              </p>
              <div className="space-y-1">
                {filteredQuestions.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => { onNavigate('question-bank', q.examId); onClose(false); }}
                    className="w-full p-2.5 rounded-lg hover:bg-slate-800/60 border border-transparent hover:border-slate-700 text-left transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-amber-400 font-bold uppercase">{q.subject} • {q.topic}</span>
                      {q.isPYQ && <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 rounded">PYQ {q.pyqYear}</span>}
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{q.questionText}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Tip: Use <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">Ctrl</kbd> + <kbd className="bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">K</kbd> anywhere to open fast search</span>
          <span>Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
