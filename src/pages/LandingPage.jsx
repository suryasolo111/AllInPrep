import React from 'react';
import { ShieldCheck, Search, Sparkles, BookOpen, FileText, Cpu, CheckCircle2, ArrowRight, Zap, Trophy, Users, Star, Lock } from 'lucide-react';
import { EXAMS_DATA } from '../data/examsData';

export default function LandingPage({ onNavigate, onOpenSearch }) {
  return (
    <div className="space-y-16 py-6">
      {/* Hero Section */}
      <section className="relative pt-8 pb-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          {/* Trust Banner */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold animate-pulse">
            <ShieldCheck className="w-4 h-4" />
            <span>Centralized & Verified Official Exam Notices (2026-2027)</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-100 max-w-4xl mx-auto leading-tight font-heading">
            One Single Trusted Platform for <span className="gradient-text">Every Competitive Exam</span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Stop switching between outdated portals. Access official notifications, complete syllabus breakdowns, PYQs, timed mock tests, and AI-powered study guidance in one place.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('exams')}
              className="btn-primary text-sm px-6 py-3.5 w-full sm:w-auto shadow-lg shadow-indigo-500/25"
            >
              <Search className="w-4 h-4" />
              <span>Explore Official Exams</span>
            </button>
            <button
              onClick={() => onNavigate('ai-assistant')}
              className="btn-secondary text-sm px-6 py-3.5 w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Generate AI Study Plan</span>
            </button>
          </div>

          {/* Live Ticker Bar */}
          <div className="pt-8 max-w-4xl mx-auto">
            <div className="p-3 rounded-2xl glass-panel border-indigo-500/20 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <div className="pulse-dot"></div>
                <span className="font-bold text-slate-200">UPSC CSE 2026</span>
                <span className="text-slate-400">Mains Date Out</span>
              </div>
              <div className="hidden sm:block text-slate-700">|</div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-slate-200">SSC CGL 2026</span>
                <span className="text-slate-400">Tier 1 Dates Verified</span>
              </div>
              <div className="hidden sm:block text-slate-700">|</div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="font-bold text-slate-200">GATE CS 2027</span>
                <span className="text-slate-400">Brochure Published</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl glass-panel text-center space-y-1">
            <p className="text-3xl font-extrabold text-indigo-400 font-heading">100%</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Verified Official Data</p>
          </div>
          <div className="p-5 rounded-2xl glass-panel text-center space-y-1">
            <p className="text-3xl font-extrabold text-cyan-400 font-heading">5000+</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">PYQs with Logic</p>
          </div>
          <div className="p-5 rounded-2xl glass-panel text-center space-y-1">
            <p className="text-3xl font-extrabold text-emerald-400 font-heading">50+</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Full Timed Mocks</p>
          </div>
          <div className="p-5 rounded-2xl glass-panel text-center space-y-1">
            <p className="text-3xl font-extrabold text-amber-400 font-heading">24/7</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">AI Doubt Assistant</p>
          </div>
        </div>
      </section>

      {/* Featured Exams Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-100 font-heading">Official Exam Information Engine</h2>
            <p className="text-xs text-slate-400">Directly synchronized with official government and institutional notices</p>
          </div>
          <button
            onClick={() => onNavigate('exams')}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            View All Verified Exams <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXAMS_DATA.slice(0, 3).map((exam) => (
            <div
              key={exam.id}
              onClick={() => onNavigate('exam-detail', exam.id)}
              className="glass-panel p-6 cursor-pointer hover:border-indigo-500/50 hover:scale-[1.02] transition-all group space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="badge-verified">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified
                </span>
                <span className="text-[11px] font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">
                  {exam.shortName}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                  {exam.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{exam.conductingBody}</p>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{exam.summary}</p>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                <span>Stages: <strong className="text-slate-100">{exam.pattern.totalStages}</strong></span>
                <span className="text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Syllabus & Details <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Features Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 relative overflow-hidden border-indigo-500/30">
          <div className="max-w-3xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
              <Cpu className="w-4 h-4" /> Next-Gen AI Learning Suite
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
              Personalized AI Study Plans, Doubt Solving & Diagnostic Analytics
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              AllInPrep integrates intelligent AI models trained on competitive exam patterns to create customized study timetables, solve complex doubts instantly, and diagnose your weak areas from mock tests.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
                  <Sparkles className="w-4 h-4" /> AI Study Roadmap Generator
                </div>
                <p className="text-xs text-slate-400">Generates custom timeline based on your exam date and daily study capacity.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                  <Cpu className="w-4 h-4" /> Instant Doubt Solver
                </div>
                <p className="text-xs text-slate-400">Step-by-step logic explanations for GS, Maths, Reasoning, and Coding questions.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('ai-assistant')}
                className="btn-primary text-xs px-6 py-3"
              >
                Launch AI Assistant Engine
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
