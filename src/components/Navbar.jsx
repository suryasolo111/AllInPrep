import React, { useState } from 'react';
import { Shield, Search, Bookmark, Cpu, LayoutDashboard, BookOpen, Award, Newspaper, ShieldAlert, Sparkles, ChevronDown, ChevronUp, Menu, X, Home, User, Globe, FileText, LogIn } from 'lucide-react';
import PersonaSelector from './PersonaSelector';
import NotificationCenter from './NotificationCenter';
import UserDashboardDropdown from './UserDashboardDropdown';

export default function Navbar({ activePage, onNavigate, currentRole, onRoleChange, onOpenSearch, bookmarkCount, currentUser, onOpenAuth, onLogout }) {
  const [isOpen, setIsOpen] = useState(false); // Mobile sidebar toggle state
  const [expandedCats, setExpandedCats] = useState({
    portal: true,
    official: true,
    learning: true,
    workspace: true,
    practice: true,
    admin: true
  });

  const toggleCat = (cat) => {
    setExpandedCats(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const navItem = (pageId, label, IconComponent) => {
    const isActive = activePage === pageId;
    return (
      <button
        onClick={() => {
          onNavigate(pageId);
          setIsOpen(false); // Close mobile menu on click
        }}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border border-transparent ${
          isActive
            ? 'bg-indigo-600/15 border-indigo-500/30 text-indigo-300 shadow-sm'
            : 'text-slate-300 hover:bg-slate-900/60 hover:text-slate-100'
        }`}
      >
        <IconComponent className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
        <span>{label}</span>
      </button>
    );
  };

  // Sidebar contents component (reusable for desktop & mobile drawer)
  const SidebarContent = () => (
    <div className="h-full flex flex-col justify-between p-4 space-y-6 overflow-y-auto">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-900 cursor-pointer" onClick={() => { onNavigate('landing'); setIsOpen(false); }}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-indigo-400 fill-indigo-400/20" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-white font-heading">
                AllIn<span className="gradient-text">Prep</span>
              </span>
              <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-bold px-1 py-0.5 rounded tracking-wide uppercase">
                Free
              </span>
            </div>
            <p className="text-[9px] text-slate-500 font-medium">Unified Exam Preparation</p>
          </div>
        </div>

        {/* Global Search Button */}
        <button
          onClick={() => { onOpenSearch(); setIsOpen(false); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/40 text-slate-400 text-xs font-semibold transition-all shadow-inner text-left"
        >
          <Search className="w-4 h-4 text-slate-500" />
          <span>Quick search...</span>
          <kbd className="ml-auto bg-slate-950 text-slate-500 px-1 py-0.5 rounded text-[9px] border border-slate-800">
            Ctrl K
          </kbd>
        </button>

        {/* Nav Accordion Lists */}
        <div className="space-y-4">
          
          {/* 1. Portal Core */}
          <div className="space-y-1">
            <button onClick={() => toggleCat('portal')} className="w-full flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 hover:text-slate-300">
              <span>Main Portal</span>
              {expandedCats.portal ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {expandedCats.portal && (
              <div className="space-y-0.5">
                {navItem('landing', 'Home Landing Page', Home)}
              </div>
            )}
          </div>

          {/* 2. Official notices engine */}
          <div className="space-y-1">
            <button onClick={() => toggleCat('official')} className="w-full flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 hover:text-slate-300">
              <span>Official Engine</span>
              {expandedCats.official ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {expandedCats.official && (
              <div className="space-y-0.5">
                {navItem('exams', 'Exam Directory', Globe)}
                {navItem('current-affairs', 'Current Affairs Feed', Newspaper)}
              </div>
            )}
          </div>

          {/* 3. Learning hub topics */}
          <div className="space-y-1">
            <button onClick={() => toggleCat('learning')} className="w-full flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 hover:text-slate-300">
              <span>Learning Hub</span>
              {expandedCats.learning ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {expandedCats.learning && (
              <div className="space-y-0.5">
                {navItem('syllabus-player', 'Syllabus Player', BookOpen)}
                {navItem('question-bank', 'Question Bank', Award)}
                {navItem('mock-test', 'Timed Mock Tests', FileText)}
              </div>
            )}
          </div>

          {/* 4. Study assistant & workspace */}
          <div className="space-y-1">
            <button onClick={() => toggleCat('workspace')} className="w-full flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 hover:text-slate-300">
              <span>My Workspace</span>
              {expandedCats.workspace ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {expandedCats.workspace && (
              <div className="space-y-0.5">
                {navItem('ai-assistant', 'AI Doubt Assistant', Cpu)}
                {navItem('dashboard', 'Student Dashboard', LayoutDashboard)}
              </div>
            )}
          </div>

          {/* 5. Practice Portals Accordion */}
          <div className="space-y-1">
            <button onClick={() => toggleCat('practice')} className="w-full flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 hover:text-slate-300">
              <span>Practice Portals</span>
              {expandedCats.practice ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {expandedCats.practice && (
              <div className="space-y-0.5 pl-1">
                <a
                  href="https://www.geeksforgeeks.org/interview-prep/tcs-nqt-preparation-guide-2026-videos-mcqs-questions-bank/?fbclid=PAb21jcATfiWVPTUNQBNvx4GV4dG4DYWVtAjEwAHNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp2ZCRCZ6ejlE24UNt2gjsYCkBIt2LJ1tSGc4lVB5ZEOwzcwyGQlPB2Xe1Pz4_aem_k-S3IWObUFxGe8q1s75OpQ"
                  target="_blank"
                  rel="noreferrer"
                  className="sidebar-practice-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900/60 hover:text-indigo-300 transition-all border border-transparent"
                >
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span className="line-clamp-1">TCS NQT Guide</span>
                </a>
                <a
                  href="https://www.examveda.com"
                  target="_blank"
                  rel="noreferrer"
                  className="sidebar-practice-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900/60 hover:text-indigo-300 transition-all border border-transparent"
                >
                  <span className="text-[10px]">1️⃣</span>
                  <span className="line-clamp-1">ExamVeda MCQ</span>
                </a>
                <a
                  href="https://www.magnetbrains.com"
                  target="_blank"
                  rel="noreferrer"
                  className="sidebar-practice-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900/60 hover:text-indigo-300 transition-all border border-transparent"
                >
                  <span className="text-[10px]">2️⃣</span>
                  <span className="line-clamp-1">Magnet Brains</span>
                </a>
                <a
                  href="https://www.tayari24.com"
                  target="_blank"
                  rel="noreferrer"
                  className="sidebar-practice-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900/60 hover:text-indigo-300 transition-all border border-transparent"
                >
                  <span className="text-[10px]">3️⃣</span>
                  <span className="line-clamp-1">Tayari24 Mocks</span>
                </a>
                <a
                  href="https://www.saralstudy.com"
                  target="_blank"
                  rel="noreferrer"
                  className="sidebar-practice-link w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900/60 hover:text-indigo-300 transition-all border border-transparent"
                >
                  <span className="text-[10px]">4️⃣</span>
                  <span className="line-clamp-1">SaralStudy Notes</span>
                </a>
              </div>
            )}
          </div>

          {/* 6. Admin portal control */}
          {(currentRole === 'Content Editor' || currentRole === 'Administrator') && (
            <div className="space-y-1">
              <button onClick={() => toggleCat('admin')} className="w-full flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 py-1 hover:text-slate-300">
                <span>Management</span>
                {expandedCats.admin ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
              {expandedCats.admin && (
                <div className="space-y-0.5">
                  {navItem('admin', 'Admin Console', ShieldAlert)}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Role profile footer selector */}
      <div className="pt-4 border-t border-slate-900 space-y-2">
        <div className="flex flex-col gap-2 items-start w-full">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Active Role</span>
          <div className="w-full">
            <PersonaSelector currentRole={currentRole} onRoleChange={onRoleChange} />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. DESKTOP STICKY SIDEBAR NAVIGATION */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:h-screen lg:fixed lg:left-0 lg:top-0 bg-slate-950 border-r border-slate-900 z-40">
        <SidebarContent />
      </aside>

      {/* 2. MOBILE TOP NAV BAR HEADER */}
      <header className="lg:hidden sticky top-0 z-40 w-full bg-slate-950/90 border-b border-slate-900 px-4 h-16 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-extrabold text-base text-white font-heading ml-1" onClick={() => onNavigate('landing')}>
            AllIn<span className="gradient-text">Prep</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('bookmarks')}
            className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
          >
            <Bookmark className="w-4 h-4" />
            {bookmarkCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-slate-950 rounded-full text-[10px] font-bold flex items-center justify-center">
                {bookmarkCount}
              </span>
            )}
          </button>
          <NotificationCenter />
          
          {currentUser ? (
            <UserDashboardDropdown user={currentUser} onLogout={onLogout} onNavigate={onNavigate} />
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white border-none cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log In</span>
            </button>
          )}
        </div>
      </header>

      {/* 3. MOBILE SIDEBAR DRAWER OVERLAY */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Black backdrop shadow click-away */}
          <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>

          {/* Drawer panel content */}
          <aside className="relative w-72 h-full bg-slate-950 border-r border-slate-900 flex flex-col animate-in slide-in-from-left duration-250 z-10">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
