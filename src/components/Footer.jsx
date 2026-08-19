import React from 'react';
import { Shield, ShieldCheck, Heart, ExternalLink, Globe } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 pt-12 pb-8 mt-20 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-900">
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-indigo-400" />
              <span className="font-extrabold text-lg text-white font-heading">
                AllIn<span className="gradient-text">Prep</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              India's single trusted competitive exam preparation platform. Centralizing verified official notifications, structured syllabus, question banks, PYQs, and AI-powered study tools.
            </p>
            <div className="flex items-center gap-2 pt-1 text-emerald-400 font-semibold text-[11px]">
              <ShieldCheck className="w-4 h-4" /> 100% Official Source Verification Guarantee
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">Exam Categories</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('exams')} className="hover:text-indigo-400 transition-colors">UPSC Civil Services (IAS/IPS)</button></li>
              <li><button onClick={() => onNavigate('exams')} className="hover:text-indigo-400 transition-colors">SSC CGL & Govt Jobs</button></li>
              <li><button onClick={() => onNavigate('exams')} className="hover:text-indigo-400 transition-colors">GATE & Engineering Entrance</button></li>
              <li><button onClick={() => onNavigate('exams')} className="hover:text-indigo-400 transition-colors">SBI PO & Banking Exams</button></li>
              <li><button onClick={() => onNavigate('exams')} className="hover:text-indigo-400 transition-colors">Tech Campus Placements (DSA)</button></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">Platform Features</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('exams')} className="hover:text-indigo-400 transition-colors">Official Information Engine</button></li>
              <li><button onClick={() => onNavigate('question-bank')} className="hover:text-indigo-400 transition-colors">PYQ & Question Bank</button></li>
              <li><button onClick={() => onNavigate('mock-test')} className="hover:text-indigo-400 transition-colors">Timed Exam Simulator</button></li>
              <li><button onClick={() => onNavigate('ai-assistant')} className="hover:text-indigo-400 transition-colors">AI Study Plan & Doubt Solver</button></li>
              <li><button onClick={() => onNavigate('current-affairs')} className="hover:text-indigo-400 transition-colors">Daily Current Affairs Briefing</button></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">Official Verification Standard</h4>
            <p className="text-slate-400 leading-relaxed mb-3">
              All notifications, exam patterns, cutoffs, and syllabus details displayed on AllInPrep undergo strict cross-verification with official gazettes and commission portals.
            </p>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px]">
              <span className="text-indigo-400 font-bold">Verification Engine v2.4</span>
              <p className="text-slate-400">Last synchronized with official government portals: <span className="text-slate-200">August 2026</span></p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© 2026 AllInPrep. Built for ambitious competitive exam aspirants.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for lifelong learners
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
