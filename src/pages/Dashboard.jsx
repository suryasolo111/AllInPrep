import React from 'react';
import { Flame, Calendar, Award, BookOpen, Clock, ArrowRight, ShieldCheck, Cpu, CheckCircle2, Bookmark, BarChart2 } from 'lucide-react';
import { getStoredMockResults, getStoredBookmarks, getStoredStudyPlan } from '../utils/storage';
import { EXAMS_DATA } from '../data/examsData';

export default function Dashboard({ onNavigate, currentRole }) {
  const mockResults = getStoredMockResults();
  const bookmarks = getStoredBookmarks();
  const studyPlan = getStoredStudyPlan();

  const targetExamObj = EXAMS_DATA[0];

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 sm:p-8 space-y-4 border-indigo-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Aspirant Command Center</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded">
                Role: {currentRole}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
              Welcome back, Candidate!
            </h1>
            <p className="text-xs text-slate-400">Targeting: <strong className="text-slate-200">{targetExamObj.title}</strong></p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center gap-2 text-xs font-bold">
              <Flame className="w-5 h-5 fill-amber-400 text-amber-400" />
              <div>
                <span className="block text-slate-300">12 Days</span>
                <span className="text-[10px] text-slate-400 font-normal">Active Study Streak</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-xs">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-slate-500 block">Syllabus Completion</span>
            <p className="text-lg font-bold text-indigo-400 font-heading">42% Completed</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-slate-500 block">Attempted Mock Tests</span>
            <p className="text-lg font-bold text-emerald-400 font-heading">{mockResults.length} Completed</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-slate-500 block">Saved Bookmarks</span>
            <p className="text-lg font-bold text-amber-400 font-heading">{bookmarks.length} Items</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-slate-500 block">AI Study Plan Status</span>
            <p className="text-lg font-bold text-cyan-400 font-heading">{studyPlan ? 'Active Schedule' : 'Not Set'}</p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col: Recent Test Activity & Weak Area Radar */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Mock Test History */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-100 font-heading flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-400" /> Recent Mock Test History
              </h3>
              <button
                onClick={() => onNavigate('mock-test')}
                className="text-xs font-bold text-indigo-400 hover:underline flex items-center gap-1"
              >
                Attempt New Mock <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {mockResults.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/60 rounded-xl text-slate-400 text-xs space-y-2">
                <p>No mock test attempted yet.</p>
                <button
                  onClick={() => onNavigate('mock-test')}
                  className="btn-primary text-xs px-4 py-2"
                >
                  Take Your First Mock Test
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                {mockResults.slice(0, 3).map((res, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-200">{res.title}</p>
                      <span className="text-[10px] text-slate-500">Attempted on: {new Date(res.date).toLocaleDateString()}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-indigo-400 font-bold text-sm block font-mono">{res.obtainedMarks} / {res.totalMarks} Marks</span>
                      <span className="text-[10px] text-emerald-400 font-semibold">
                        Accuracy: {Math.round((res.correct / (res.correct + res.incorrect || 1)) * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Target Countdown */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-100 font-heading flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-400" /> Target Exam Countdown
            </h3>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-100 text-sm">{targetExamObj.title}</h4>
                <p className="text-xs text-slate-400">Preliminary Phase Schedule</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-emerald-400 font-mono">48 Days</span>
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Remaining</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Saved Bookmarks & AI Quick Actions */}
        <div className="space-y-6">
          {/* Saved Bookmarks */}
          <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-100 font-heading flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-amber-400" /> Saved Bookmarks ({bookmarks.length})
              </h3>
              <button
                onClick={() => onNavigate('bookmarks')}
                className="text-xs text-amber-400 hover:underline font-bold"
              >
                View All
              </button>
            </div>

            {bookmarks.length === 0 ? (
              <p className="text-xs text-slate-400">No items bookmarked. Save questions or exams to revise later.</p>
            ) : (
              <div className="space-y-2 text-xs">
                {bookmarks.slice(0, 4).map((b) => (
                  <div key={b.id} className="p-2.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                    <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold uppercase mr-2">
                      {b.type}
                    </span>
                    <span className="line-clamp-1">{b.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick AI Tools */}
          <div className="glass-panel p-6 space-y-3 border-cyan-500/30">
            <h3 className="text-base font-bold text-slate-100 font-heading flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-400" /> Quick AI Shortcuts
            </h3>
            <p className="text-xs text-slate-400">Instant access to AI timetable and doubt solver.</p>

            <button
              onClick={() => onNavigate('ai-assistant')}
              className="btn-primary w-full text-xs py-2.5 flex items-center justify-center gap-2"
            >
              <Cpu className="w-4 h-4 text-cyan-300" /> Open AI Assistant Suite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
