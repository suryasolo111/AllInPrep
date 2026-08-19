import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import LandingPage from './pages/LandingPage';
import ExamCatalog from './pages/ExamCatalog';
import ExamDetail from './pages/ExamDetail';
import QuestionBank from './pages/QuestionBank';
import MockTestEngine from './pages/MockTestEngine';
import CurrentAffairs from './pages/CurrentAffairs';
import AIAssistant from './pages/AIAssistant';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import BookmarksAndDownloads from './pages/BookmarksAndDownloads';
import SyllabusPlayer from './pages/SyllabusPlayer';
import { getStoredPersona, getStoredBookmarks } from './utils/storage';
import { X, Cpu, Send, Sparkles, LogIn } from 'lucide-react';
import AuthModal from './components/AuthModal';
import UserDashboardDropdown from './components/UserDashboardDropdown';

export default function App() {
  const [activePage, setActivePage] = useState('landing');
  const [selectedExamId, setSelectedExamId] = useState('upsc-cse');
  const [currentRole, setCurrentRole] = useState(getStoredPersona());
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // User Authentication States
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('allinprep_current_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('allinprep_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('allinprep_current_user');
    setActivePage('landing');
  };

  // Floating AI Agent Drawer States
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your floating AI Assistant. Ask me any question, exam dates, or notices, and I will search live government sites for you!'
    }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiApiKey, setAiApiKey] = useState(localStorage.getItem('allinprep_gemini_api_key') || '');
  const [showAiKeyInput, setShowAiKeyInput] = useState(false);

  useEffect(() => {
    if (currentRole === 'Premium User') {
      setCurrentRole('Student');
      localStorage.setItem('allinprep_user_persona', 'Student');
    }
  }, [currentRole]);

  const [bookmarkCount, setBookmarkCount] = useState(getStoredBookmarks().length);

  const handleNavigate = (page, param = null) => {
    if (param && page === 'exam-detail') {
      setSelectedExamId(param);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendAiDrawerChat = async (e) => {
    e.preventDefault();
    if (!aiInput.trim() || aiLoading) return;

    const userMsg = aiInput;
    setAiMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setAiInput('');
    setAiLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          apiKey: aiApiKey || null
        })
      });
      const data = await response.json();
      setAiMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.answer,
          searchResults: data.searchResults || []
        }
      ]);
    } catch (error) {
      setAiMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `⚠️ **Connection Error**: Failed to contact AI Agent. Make sure the backend server is running!\n\nDetails: ${error.message}`
        }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveAiKey = (e) => {
    e.preventDefault();
    localStorage.setItem('allinprep_gemini_api_key', aiApiKey);
    setShowAiKeyInput(false);
    alert('Gemini API Key saved securely!');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-main">
      {/* Top Navbar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        onOpenSearch={() => setIsSearchOpen(true)}
        bookmarkCount={bookmarkCount}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Mobile Horizontal Sub-Navbar */}
      <div className="lg:hidden w-full bg-slate-950 border-b border-slate-900 overflow-x-auto py-2 px-4 flex items-center gap-2 scrollbar-none text-xs font-semibold">
        <button onClick={() => handleNavigate('exams')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'exams' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>Exam Engine</button>
        <button onClick={() => handleNavigate('syllabus-player')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'syllabus-player' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>Syllabus Player</button>
        <button onClick={() => handleNavigate('question-bank')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'question-bank' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>Question Bank</button>
        <button onClick={() => handleNavigate('mock-test')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'mock-test' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>Mock Tests</button>
        <button onClick={() => handleNavigate('current-affairs')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'current-affairs' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>Current Affairs</button>
        <button onClick={() => handleNavigate('ai-assistant')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'ai-assistant' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>AI Assistant</button>
        <button onClick={() => handleNavigate('dashboard')} className={`px-3 py-1.5 rounded-lg whitespace-nowrap border-none cursor-pointer ${activePage === 'dashboard' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300'}`}>Dashboard</button>
      </div>

      {/* Main Content Area shifted right on Desktop to respect Sidebar */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top-Right Header Bar for Desktop */}
        <header className="hidden lg:flex items-center justify-end px-8 py-3 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md sticky top-0 z-30 h-16">
          <div className="flex items-center gap-4">
            {currentUser ? (
              <UserDashboardDropdown user={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 border-none cursor-pointer transition-all active:scale-95"
              >
                <LogIn className="w-4 h-4" />
                <span>Log In / Sign Up</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Page Render */}
        <main className="flex-1">
          {activePage === 'landing' && <LandingPage onNavigate={handleNavigate} onOpenSearch={() => setIsSearchOpen(true)} />}
          {activePage === 'exams' && <ExamCatalog onNavigate={handleNavigate} />}
          {activePage === 'exam-detail' && (
            <ExamDetail
              examId={selectedExamId}
              onNavigate={handleNavigate}
              onBookmarkChange={setBookmarkCount}
            />
          )}
          {activePage === 'question-bank' && (
            <QuestionBank
              preselectedExamId={selectedExamId}
              onNavigate={handleNavigate}
              onBookmarkChange={setBookmarkCount}
            />
          )}
          {activePage === 'syllabus-player' && <SyllabusPlayer />}
          {activePage === 'mock-test' && <MockTestEngine onNavigate={handleNavigate} />}
          {activePage === 'current-affairs' && <CurrentAffairs />}
          {activePage === 'ai-assistant' && <AIAssistant />}
          {activePage === 'dashboard' && <Dashboard onNavigate={handleNavigate} currentRole={currentRole} />}
          {activePage === 'admin' && <AdminDashboard currentRole={currentRole} />}
          {activePage === 'bookmarks' && (
            <BookmarksAndDownloads
              onNavigate={handleNavigate}
              onBookmarkChange={setBookmarkCount}
            />
          )}
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Global Search Command Palette */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={setIsSearchOpen}
        onNavigate={handleNavigate}
      />

      {/* Floating AI Agent FAB Button */}
      <button
        onClick={() => setIsAiDrawerOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 shadow-lg shadow-indigo-500/30 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-200 border border-indigo-400/30"
        title="Ask AllInPrep AI Agent"
      >
        <Cpu className="w-6 h-6 text-white" />
      </button>

      {/* Slide-over AI Agent Drawer */}
      {isAiDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dark overlay backdrop click-away */}
          <div onClick={() => setIsAiDrawerOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm"></div>

          {/* Drawer Panel Content */}
          <aside className="relative w-80 sm:w-[400px] h-full bg-slate-950 border-l border-slate-900 flex flex-col z-10 shadow-2xl animate-in slide-in-from-right duration-200">
            
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <span className="font-extrabold text-sm text-white font-heading">AllInPrep AI Agent</span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-bold uppercase">
                  {aiApiKey ? 'Gemini Live' : 'Heuristic'}
                </span>
              </div>
              <button
                onClick={() => setIsAiDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* API Key Panel */}
            <div className="bg-slate-900/40 p-3 border-b border-slate-900 text-[10px] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" /> Gemini API Key (Optional)
                </span>
                <button
                  onClick={() => setShowAiKeyInput(!showAiKeyInput)}
                  className="text-[9px] text-indigo-400 hover:underline border-none cursor-pointer"
                >
                  {showAiKeyInput ? 'Hide' : 'Configure'}
                </button>
              </div>
              {showAiKeyInput && (
                <form onSubmit={handleSaveAiKey} className="flex gap-1.5 items-center">
                  <input
                    type="password"
                    value={aiApiKey}
                    onChange={(e) => setAiApiKey(e.target.value)}
                    placeholder="Paste key..."
                    className="input-field text-[10px] py-1 px-2 flex-1"
                  />
                  <button type="submit" className="btn-primary text-[10px] py-1 px-2 whitespace-nowrap">
                    Save
                  </button>
                </form>
              )}
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed space-y-1.5 ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    
                    {msg.searchResults && msg.searchResults.length > 0 && (
                      <div className="pt-1.5 border-t border-slate-800 space-y-1">
                        <span className="text-[8px] font-bold uppercase text-slate-500 block">Sources:</span>
                        <div className="flex flex-col gap-1">
                          {msg.searchResults.map((r, i) => (
                            <a
                              key={i}
                              href={r.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[9px] text-cyan-400 hover:underline flex items-center gap-1 line-clamp-1"
                            >
                              🌐 [{i+1}] {r.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {aiLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-800 text-slate-400 p-3 rounded-xl rounded-bl-none text-xs flex items-center gap-2">
                    <div className="pulse-dot"></div>
                    <span>Searching web & thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Box */}
            <form onSubmit={handleSendAiDrawerChat} className="p-3 border-t border-slate-900 flex gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask a doubt or exam update..."
                className="input-field text-xs flex-1"
                disabled={aiLoading}
              />
              <button
                type="submit"
                className="btn-primary text-xs px-4 py-2 flex items-center gap-1 border-none cursor-pointer"
                disabled={aiLoading}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </aside>
        </div>
      )}
      {/* Global User Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
