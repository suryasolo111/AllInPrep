import React, { useState } from 'react';
import { Newspaper, Calendar, ShieldCheck, Download, CheckCircle2, HelpCircle } from 'lucide-react';
import { CURRENT_AFFAIRS_DATA, DAILY_CA_QUIZ } from '../data/currentAffairsData';

export default function CurrentAffairs() {
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState({});
  const [showQuizResults, setShowQuizResults] = useState(false);

  const handleSelectQuiz = (qId, option) => {
    setSelectedQuizAnswers(prev => ({ ...prev, [qId]: option }));
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <Newspaper className="w-4 h-4" /> Exam-Oriented Daily Briefing
        </div>
        <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
          Daily Current Affairs & Verified Government Updates
        </h1>
        <p className="text-xs text-slate-400">
          Categorized for UPSC CSE, Banking, SSC CGL, and GATE with monthly PDF digests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-slate-100 font-heading">Latest Exam News Briefs</h2>

          <div className="space-y-6">
            {CURRENT_AFFAIRS_DATA.map((article) => (
              <div key={article.id} className="glass-panel p-6 space-y-4 border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="badge-category">{article.category}</span>
                    <span className="text-slate-400 font-mono">{article.date}</span>
                  </div>
                  <span className="badge-verified">
                    <ShieldCheck className="w-3.5 h-3.5" /> {article.verifiedSource}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-100">{article.title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{article.summary}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-500">Key Exam Points:</span>
                  <ul className="list-disc list-inside text-slate-300 space-y-1">
                    {article.keyPoints.map((kp, idx) => (
                      <li key={idx}>{kp}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between text-xs pt-2">
                  <div className="flex flex-wrap gap-1">
                    {article.examRelevance.map((ex, idx) => (
                      <span key={idx} className="bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded text-[10px] font-bold">
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Daily Quiz & PDF Downloads */}
        <div className="space-y-6">
          {/* Daily Quiz */}
          <div className="glass-panel p-6 space-y-4 border-amber-500/30">
            <h3 className="text-base font-bold text-slate-100 font-heading flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-400" /> Daily Current Affairs Mini-Quiz
            </h3>

            <div className="space-y-4 text-xs">
              {DAILY_CA_QUIZ.map((q, idx) => (
                <div key={q.id} className="space-y-2 p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <p className="font-semibold text-slate-200">Q{idx + 1}: {q.question}</p>

                  <div className="space-y-1 pt-1">
                    {q.options.map((opt) => {
                      const isSel = selectedQuizAnswers[q.id] === opt;
                      const isCorrect = opt === q.answer;
                      let btnStyle = 'bg-slate-950 text-slate-300 hover:bg-slate-800';
                      if (showQuizResults) {
                        if (isCorrect) btnStyle = 'bg-emerald-900/60 border-emerald-500 text-emerald-200 font-bold';
                        else if (isSel) btnStyle = 'bg-rose-900/60 border-rose-500 text-rose-200';
                      } else if (isSel) {
                        btnStyle = 'bg-indigo-600 text-white font-bold';
                      }

                      return (
                        <button
                          key={opt}
                          onClick={() => handleSelectQuiz(q.id, opt)}
                          className={`w-full text-left p-2 rounded border border-slate-800 text-[11px] transition-all ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {showQuizResults && (
                    <p className="text-[10px] text-emerald-400 pt-1">Solution: {q.explanation}</p>
                  )}
                </div>
              ))}

              <button
                onClick={() => setShowQuizResults(true)}
                className="btn-primary w-full text-xs py-2"
              >
                Check Quiz Answers
              </button>
            </div>
          </div>

          {/* Monthly Digest Download */}
          <div className="glass-panel p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-100 font-heading">Monthly Compilation PDFs</h3>
            <p className="text-xs text-slate-400">Download consolidated monthly current affairs with official PIB references.</p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded bg-slate-900 border border-slate-800">
                <span className="font-bold text-slate-200">July 2026 Monthly Digest</span>
                <button className="text-indigo-400 hover:underline text-[11px] font-bold flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded bg-slate-900 border border-slate-800">
                <span className="font-bold text-slate-200">June 2026 Monthly Digest</span>
                <button className="text-indigo-400 hover:underline text-[11px] font-bold flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
