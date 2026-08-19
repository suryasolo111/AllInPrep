import React, { useState } from 'react';
import { Bookmark, Trash2, ArrowRight, FileText, BookOpen } from 'lucide-react';
import { getStoredBookmarks, toggleBookmarkStorage } from '../utils/storage';

export default function BookmarksAndDownloads({ onNavigate, onBookmarkChange }) {
  const [bookmarks, setBookmarks] = useState(getStoredBookmarks());

  const handleRemove = (item) => {
    const updated = toggleBookmarkStorage(item);
    setBookmarks(updated);
    if (onBookmarkChange) onBookmarkChange(updated.length);
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
          <Bookmark className="w-4 h-4" /> Personal Saved Vault
        </div>
        <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
          Bookmarked Questions, Exams & Offline Notes
        </h1>
        <p className="text-xs text-slate-400">Quickly revise your saved questions, exam specs, and study materials.</p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="glass-panel p-12 text-center text-slate-400 space-y-3 max-w-xl mx-auto">
          <Bookmark className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-200">No bookmarks saved yet.</h3>
          <p className="text-xs">Click the bookmark icon on any exam details page or question bank item to save it here for offline revision.</p>
          <button
            onClick={() => onNavigate('question-bank')}
            className="btn-primary text-xs px-5 py-2.5 mt-2"
          >
            Browse Question Bank
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarks.map((item) => (
            <div key={item.id} className="glass-panel p-5 space-y-3 border-slate-800 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                    {item.type}
                  </span>
                  {item.pyqYear && <span className="text-[10px] text-slate-400 font-mono">PYQ {item.pyqYear}</span>}
                </div>

                <h3 className="text-sm font-bold text-slate-100 line-clamp-2">{item.title}</h3>
                {item.savedAt && (
                  <p className="text-[10px] text-slate-500">Saved on: {new Date(item.savedAt).toLocaleDateString()}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleRemove(item)}
                  className="p-2 rounded-lg bg-rose-950/40 text-rose-400 hover:bg-rose-900/60 border border-rose-800/40"
                  title="Remove Bookmark"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
