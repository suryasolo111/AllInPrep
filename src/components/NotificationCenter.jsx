import React, { useState } from 'react';
import { Bell, Check, ExternalLink, ShieldCheck, AlertCircle, FileText } from 'lucide-react';
import { DEFAULT_NOTIFICATIONS } from '../utils/storage';

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 transition-all"
        title="Official Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 glass-panel p-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Official Exam Alerts</span>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Mark read
              </button>
            )}
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-2.5 rounded-lg border text-xs transition-colors ${
                  n.read
                    ? 'bg-slate-900/40 border-slate-800 text-slate-400'
                    : 'bg-indigo-950/30 border-indigo-500/30 text-slate-200 font-medium'
                }`}
              >
                <div className="flex items-start gap-2">
                  {n.type === 'OFFICIAL' ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <FileText className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="line-clamp-2 leading-relaxed">{n.title}</p>
                    <div className="flex items-center justify-between mt-1 text-[10px] text-slate-500">
                      <span>{n.time}</span>
                      <span className="text-indigo-400 font-semibold">Verified Notice</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
