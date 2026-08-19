import React, { useState } from 'react';
import { Search, ShieldCheck, Filter, ArrowRight, ExternalLink, Calendar } from 'lucide-react';
import { EXAMS_DATA, EXAM_CATEGORIES } from '../data/examsData';

export default function ExamCatalog({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExams = EXAMS_DATA.filter((e) => {
    const matchesCat = selectedCategory === 'all' || e.category === selectedCategory;
    const matchesQuery = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         e.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         e.conductingBody.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" /> Official Information Engine
        </div>
        <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
          All Verified Competitive Exams (2026-2027)
        </h1>
        <p className="text-xs text-slate-400">
          Cross-referenced directly with official government notifications, gazettes, and official exam portals.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 glass-panel">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {EXAM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exam name or body..."
            className="input-field pl-9 py-2 text-xs"
          />
        </div>
      </div>

      {/* Exam Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((exam) => (
          <div
            key={exam.id}
            className="glass-panel p-6 space-y-4 hover:border-indigo-500/50 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="badge-verified">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Official
                </span>
                <span className="text-[11px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  {exam.shortName}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-100">{exam.title}</h3>
                <p className="text-xs text-slate-400">{exam.conductingBody}</p>
              </div>

              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{exam.summary}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Updated: {exam.lastUpdated}
                </span>
                <span className="text-emerald-400 font-bold text-[11px]">Notice Released</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('exam-detail', exam.id)}
                  className="btn-primary text-xs py-2 flex-1 flex items-center justify-center gap-1"
                >
                  Official Details & Syllabus <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
