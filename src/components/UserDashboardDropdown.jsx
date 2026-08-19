import React, { useState } from 'react';
import { User, LogOut, Bookmark, ChevronDown, Sparkles, Shield } from 'lucide-react';

export default function UserDashboardDropdown({ user, onLogout, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleItemClick = (pageId) => {
    setIsOpen(false);
    onNavigate(pageId);
  };

  const handleLogoutClick = () => {
    setIsOpen(false);
    onLogout();
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 hover:border-slate-700 transition-all text-left border-none cursor-pointer group"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-md shadow-indigo-600/10">
          {getInitials(user.name)}
        </div>
        <div className="hidden sm:block">
          <div className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-1 max-w-[100px]">
            {user.name}
          </div>
          <div className="text-[9px] text-slate-500 font-medium">Student Account</div>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Overlay Backdrop (Click away) */}
      {isOpen && (
        <div onClick={() => setIsOpen(false)} className="fixed inset-0 z-40 bg-transparent"></div>
      )}

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-slate-950 border border-slate-900 rounded-2xl shadow-2xl p-4 flex flex-col z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-12 w-12 h-12 bg-cyan-500/10 rounded-full blur-lg pointer-events-none"></div>

          {/* User Details Header */}
          <div className="pb-3 border-b border-slate-900 mb-3 space-y-1">
            <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">Active Session</span>
            <div className="text-sm font-extrabold text-white font-heading truncate">{user.name}</div>
            <div className="text-xs text-slate-400 truncate">{user.email}</div>
            <div className="text-[10px] text-slate-500 font-medium truncate">📞 {user.contactNumber}</div>
          </div>

          {/* Navigation Options */}
          <div className="space-y-1">
            <button
              onClick={() => handleItemClick('dashboard')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900 hover:text-white transition-colors border-none cursor-pointer"
            >
              <User className="w-4 h-4 text-indigo-400" />
              <span>Student Profile</span>
            </button>

            <button
              onClick={() => handleItemClick('bookmarks')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-slate-300 hover:bg-slate-900 hover:text-white transition-colors border-none cursor-pointer"
            >
              <Bookmark className="w-4 h-4 text-cyan-400" />
              <span>My Bookmarks</span>
            </button>
            
            <div className="flex items-center gap-2 px-3 py-2 text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/5 rounded-xl border border-emerald-500/10">
              <Shield className="w-3.5 h-3.5" />
              <span>Database Status: Synced</span>
            </div>
          </div>

          {/* Logout Action */}
          <div className="pt-3 border-t border-slate-900 mt-3">
            <button
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left text-rose-400 hover:bg-rose-500/10 transition-colors border-none cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
