import React, { useState } from 'react';
import { ShieldCheck, Edit3, PlusCircle, CheckCircle2, AlertTriangle, FileText, Lock, Users, Activity } from 'lucide-react';
import { EXAMS_DATA } from '../data/examsData';
import { QUESTIONS_DATA } from '../data/questionsData';

export default function AdminDashboard({ currentRole }) {
  const [examsList, setExamsList] = useState(EXAMS_DATA);
  const [selectedExamId, setSelectedExamId] = useState(EXAMS_DATA[0].id);

  // New Notice state
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeUrl, setNewNoticeUrl] = useState('');

  const [auditLogs, setAuditLogs] = useState([
    { id: 1, action: 'Verified UPSC CSE 2026 Mains Date', user: 'Admin (Surya)', time: '10 mins ago', status: 'SUCCESS' },
    { id: 2, action: 'Updated SSC CGL Tier-1 Pattern Rules', user: 'Editor (Rahul)', time: '2 hours ago', status: 'SUCCESS' },
    { id: 3, action: 'Added 5 GATE CS 2025 PYQs with Logic', user: 'Editor (Sneha)', time: '1 day ago', status: 'SUCCESS' }
  ]);

  const handleToggleVerification = (id) => {
    setExamsList(prev => prev.map(e => {
      if (e.id === id) {
        const newStat = e.verificationStatus === 'VERIFIED_OFFICIAL' ? 'PENDING_VERIFICATION' : 'VERIFIED_OFFICIAL';
        return { ...e, verificationStatus: newStat };
      }
      return e;
    }));
  };

  const handleAddNotice = (e) => {
    e.preventDefault();
    if (!newNoticeTitle) return;
    const newLog = {
      id: Date.now(),
      action: `Published Notice: "${newNoticeTitle}"`,
      user: `${currentRole}`,
      time: 'Just now',
      status: 'SUCCESS'
    };
    setAuditLogs([newLog, ...auditLogs]);
    setNewNoticeTitle('');
    setNewNoticeUrl('');
    alert('Official notice published & logged in audit history!');
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" /> Admin & Content Editor Management Console
          </div>
          <h1 className="text-3xl font-extrabold text-slate-100 font-heading mt-1">
            Official Notice Verification & Content Management
          </h1>
          <p className="text-xs text-slate-400">Authenticated Role Persona: <strong className="text-rose-300">{currentRole}</strong></p>
        </div>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-right">
          <span className="text-slate-500 block">Verification Engine</span>
          <span className="text-emerald-400 font-bold">Status: Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Verification Status Manager */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-100 font-heading">Exam Official Verification Status</h2>
            <p className="text-xs text-slate-400">Toggle verification badge status after validating with official gazettes.</p>

            <div className="space-y-3">
              {examsList.map((exam) => (
                <div key={exam.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <h3 className="font-bold text-slate-100">{exam.title}</h3>
                    <p className="text-[10px] text-slate-400">{exam.conductingBody} • Updated: {exam.lastUpdated}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                      exam.verificationStatus === 'VERIFIED_OFFICIAL' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {exam.verificationStatus}
                    </span>

                    <button
                      onClick={() => handleToggleVerification(exam.id)}
                      className="btn-secondary text-[11px] py-1 px-2.5"
                    >
                      Toggle
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Publish Notice Form */}
          <div className="glass-panel p-6 space-y-4 border-indigo-500/30">
            <h2 className="text-lg font-bold text-slate-100 font-heading flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-indigo-400" /> Publish Verified Official Notice
            </h2>

            <form onSubmit={handleAddNotice} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Notice Headline</label>
                <input
                  type="text"
                  value={newNoticeTitle}
                  onChange={(e) => setNewNoticeTitle(e.target.value)}
                  placeholder="e.g. UPSC CSE 2026 Mains Admit Card Downloading Started"
                  className="input-field py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Official Government PDF / Gazette Link</label>
                <input
                  type="text"
                  value={newNoticeUrl}
                  onChange={(e) => setNewNoticeUrl(e.target.value)}
                  placeholder="https://upsc.gov.in/official-notice.pdf"
                  className="input-field py-2 text-xs"
                />
              </div>

              <button type="submit" className="btn-primary text-xs px-5 py-2.5">
                Publish Verified Notice to AllInPrep Feed
              </button>
            </form>
          </div>
        </div>

        {/* Audit Logs Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-100 font-heading flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" /> System Audit Logs
            </h2>

            <div className="space-y-3 text-xs">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{log.action}</span>
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono">{log.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>By: {log.user}</span>
                    <span>{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
