import React, { useState } from 'react';
import { ShieldCheck, ExternalLink, Download, Calendar, BookOpen, Award, CheckCircle2, Clock, FileText, ArrowRight, Bookmark, ArrowLeft } from 'lucide-react';
import { EXAMS_DATA } from '../data/examsData';
import { SYLLABUS_DATA } from '../data/syllabusData';
import { toggleBookmarkStorage, getStoredBookmarks } from '../utils/storage';

export default function ExamDetail({ examId, onNavigate, onBookmarkChange }) {
  const [activeTab, setActiveTab] = useState('official-info');
  const exam = EXAMS_DATA.find((e) => e.id === examId) || EXAMS_DATA[0];
  const syllabus = SYLLABUS_DATA[exam.id] || [];

  const [bookmarks, setBookmarks] = useState(getStoredBookmarks());
  const isBookmarked = bookmarks.some((b) => b.id === exam.id);

  const handleBookmarkToggle = () => {
    const updated = toggleBookmarkStorage({ id: exam.id, title: exam.title, type: 'EXAM', shortName: exam.shortName });
    setBookmarks(updated);
    if (onBookmarkChange) onBookmarkChange(updated.length);
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <button
        onClick={() => onNavigate('exams')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Verified Exams
      </button>

      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 space-y-6 relative overflow-hidden border-emerald-500/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge-verified">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Official Source Verified
              </span>
              <span className="text-xs text-slate-400">
                Last Verified: <strong className="text-slate-200">{exam.lastUpdated}</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
              {exam.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-medium">
              Conducting Authority: <strong className="text-indigo-300">{exam.conductingBody}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleBookmarkToggle}
              className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                isBookmarked
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-cyan-400 text-cyan-400' : ''}`} />
              <span>{isBookmarked ? 'Bookmarked' : 'Save Exam'}</span>
            </button>

            <a
              href={exam.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs px-4 py-3 flex items-center gap-1.5"
            >
              <span>Official Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Quick Links Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800 text-xs">
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Min Qualification</span>
            <span className="text-slate-200 font-bold">{exam.eligibility.qualification}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Age Limit</span>
            <span className="text-slate-200 font-bold">{exam.eligibility.minAge} - {exam.eligibility.maxAge} Years</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Total Stages</span>
            <span className="text-slate-200 font-bold">{exam.pattern.totalStages} Exam Phases</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 font-semibold block text-[10px] uppercase">Notification Link</span>
            <a href={exam.officialNotificationUrl} target="_blank" rel="noreferrer" className="text-indigo-400 font-bold hover:underline flex items-center gap-1">
              Official PDF <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Tabs Header */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
        {[
          { id: 'official-info', label: 'Official Info & Dates' },
          { id: 'pattern-cutoffs', label: 'Exam Pattern & Cutoffs' },
          { id: 'syllabus', label: 'Syllabus Breakdown' },
          { id: 'documents', label: 'Official Downloads' },
          { id: 'practice-resources', label: 'Practice Portals (Free)' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-t-lg transition-all ${
              activeTab === tab.id
                ? 'bg-slate-800/80 text-indigo-300 border-b-2 border-indigo-500'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Official Info & Dates */}
      {activeTab === 'official-info' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Key Dates Schedule */}
          <div className="md:col-span-2 glass-panel p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 font-heading">
              <Calendar className="w-5 h-5 text-indigo-400" /> Verified Important Dates Schedule
            </h3>
            <div className="space-y-3">
              {exam.importantDates.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className={`w-4 h-4 ${item.status === 'completed' ? 'text-emerald-400' : 'text-amber-400'}`} />
                    <span className="font-semibold text-slate-200">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-indigo-300 font-bold">{item.date}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      item.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Eligibility Specs */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 font-heading">
              <Award className="w-5 h-5 text-cyan-400" /> Eligibility Rules
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block">Nationality</span>
                <span className="text-slate-200 font-semibold">{exam.eligibility.nationality}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Educational Qualification</span>
                <span className="text-slate-200 font-semibold">{exam.eligibility.qualification}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Age Boundaries</span>
                <span className="text-slate-200 font-semibold">{exam.eligibility.minAge} to {exam.eligibility.maxAge} Years</span>
              </div>
              <div>
                <span className="text-slate-400 block">Attempt Rules</span>
                <span className="text-slate-200 font-semibold">{exam.eligibility.attempts}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Exam Pattern & Cutoffs */}
      {activeTab === 'pattern-cutoffs' && (
        <div className="space-y-6">
          {/* Stages Breakdown */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 font-heading">Exam Pattern & Stage Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {exam.pattern.stages.map((stage, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Phase {idx + 1}</span>
                  <h4 className="font-bold text-slate-100 text-sm">{stage.name}</h4>
                  <p className="text-slate-400 line-clamp-3">{stage.details}</p>
                  <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px]">
                    <div><span className="text-slate-500">Duration:</span> <span className="text-slate-200 font-bold">{stage.duration}</span></div>
                    <div><span className="text-slate-500">Total Marks:</span> <span className="text-slate-200 font-bold">{stage.totalMarks}</span></div>
                    <div><span className="text-slate-500">Negative Marking:</span> <span className="text-rose-400 font-bold">{stage.negativeMarking}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cutoff Table */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 font-heading">Official Previous Years Cutoffs</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px]">
                    <th className="py-2.5 px-3">Exam Year / Phase</th>
                    <th className="py-2.5 px-3">General</th>
                    <th className="py-2.5 px-3">OBC</th>
                    <th className="py-2.5 px-3">EWS</th>
                    <th className="py-2.5 px-3">SC</th>
                    <th className="py-2.5 px-3">ST</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-200">
                  {exam.cutoffs.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40">
                      <td className="py-3 px-3 font-bold text-indigo-300">{row.year}</td>
                      <td className="py-3 px-3 font-mono font-semibold">{row.general}</td>
                      <td className="py-3 px-3 font-mono">{row.obc}</td>
                      <td className="py-3 px-3 font-mono">{row.ew}</td>
                      <td className="py-3 px-3 font-mono">{row.sc}</td>
                      <td className="py-3 px-3 font-mono">{row.st}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Syllabus */}
      {activeTab === 'syllabus' && (
        <div className="glass-panel p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-100 font-heading">Structured Chapter-wise Syllabus</h3>
              <p className="text-xs text-slate-400">Master every topic with embedded PYQ counts</p>
            </div>
            <button
              onClick={() => onNavigate('question-bank', exam.id)}
              className="btn-primary text-xs px-4 py-2"
            >
              Practice Question Bank
            </button>
          </div>

          {syllabus.length === 0 ? (
            <p className="text-xs text-slate-400">Standardized syllabus breakdown available under Practice Engine.</p>
          ) : (
            <div className="space-y-6">
              {syllabus.map((subj) => (
                <div key={subj.subjectId} className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h4 className="font-bold text-indigo-300 text-sm">{subj.subjectName}</h4>
                    <span className="text-xs text-slate-400">Weightage: <strong className="text-slate-200">{subj.totalWeightage}</strong></span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {subj.chapters.map((ch) => (
                      <div key={ch.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="font-bold text-slate-100 text-xs">{ch.title}</h5>
                          <span className="text-[10px] text-slate-500 font-mono">{ch.estimatedHours}h study</span>
                        </div>
                        <div className="space-y-1.5 text-xs">
                          {ch.topics.map((top) => (
                            <div key={top.id} className="flex items-center justify-between p-1.5 rounded bg-slate-950/50">
                              <span className="text-slate-300 text-[11px] line-clamp-1">{top.name}</span>
                              <span className="badge-pyq text-[9px]">{top.pyqCount} PYQs</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Official Downloads */}
      {activeTab === 'documents' && (
        <div className="glass-panel p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-100 font-heading">Verified Official PDF Downloads</h3>
          <div className="space-y-3">
            {exam.officialDocuments.map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  <div>
                    <p className="font-bold text-slate-200">{doc.title}</p>
                    <span className="text-[10px] text-slate-500">File Format: {doc.type} • Size: {doc.size}</span>
                  </div>
                </div>
                <a
                  href={exam.officialNotificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Practice Resources */}
      {activeTab === 'practice-resources' && (
        <div className="space-y-6">
          {/* Highlight for IT Sector / TCS NQT */}
          {exam.category === 'it_sector' && (
            <div className="glass-panel p-6 border-indigo-500/40 bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-cyan-950/30 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase">
                  Featured IT Resource
                </span>
                <span className="text-[10px] text-slate-400">Verified Placement Guide</span>
              </div>
              <h4 className="text-xl font-bold text-slate-100 font-heading">
                GeeksforGeeks TCS NQT Preparation Guide 2026
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                Access GeeksforGeeks' premium portal specifically optimized for the TCS National Qualifier Test (NQT) 2026. Contains video lectures, aptitude MCQ question banks, coding practice compilers, and actual past placement test papers.
              </p>
              <a
                href="https://www.geeksforgeeks.org/interview-prep/tcs-nqt-preparation-guide-2026-videos-mcqs-questions-bank/?fbclid=PAb21jcATfiWVPTUNQBNvx4GV4dG4DYWVtAjEwAHNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp2ZCRCZ6ejlE24UNt2gjsYCkBIt2LJ1tSGc4lVB5ZEOwzcwyGQlPB2Xe1Pz4_aem_k-S3IWObUFxGe8q1s75OpQ"
                target="_blank"
                rel="noreferrer"
                className="btn-primary text-xs px-5 py-2.5 inline-flex items-center gap-1.5 border-none cursor-pointer"
              >
                <span>Go to TCS NQT Prep Guide</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Standard 5 Trusted Practice Portals */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 font-heading">
              Universal Practice Portals for Competitive Exams
            </h3>
            <p className="text-xs text-slate-400">
              Use these top-rated free external websites to practice MCQs, watch video courses, solve mocks, and review study materials for this exam:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {[
                {
                  name: 'ExamVeda',
                  tag: 'MCQ Practice & Explanations',
                  desc: 'Comprehensive repository of subject-wise objective questions with answers and detailed explanation logic for govt and tech exams.',
                  link: 'https://www.examveda.com'
                },
                {
                  name: 'Magnet Brains',
                  tag: 'Free Video Lectures',
                  desc: 'Completely free high-quality video courses and lectures covering school syllabus, boards, NCERT topics, and foundation concepts.',
                  link: 'https://www.magnetbrains.com'
                },
                {
                  name: 'Tayari24',
                  tag: 'Free Mock Tests',
                  desc: 'Comprehensive practice platform for taking subject-wise mock test papers, mock simulations, and current affairs mock questions.',
                  link: 'https://www.tayari24.com'
                },
                {
                  name: 'SaralStudy',
                  tag: 'NCERT & Study Material',
                  desc: 'Clean study notes, NCERT textbook solutions, subject-wise explanations, and learning blueprints for competitive prep.',
                  link: 'https://www.saralstudy.com'
                },
                {
                  name: 'IndiaBIX',
                  tag: 'Aptitude & Reasoning Hub',
                  desc: 'Number one platform to master Quantitative Aptitude, Logical Reasoning, Verbal Ability, Technical MCQs, and Placement Interview puzzles.',
                  link: 'https://www.indiabix.com'
                }
              ].map((site, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-indigo-300 text-sm">{site.name}</h4>
                      <span className="bg-slate-800 text-slate-400 text-[9px] font-mono px-2 py-0.5 rounded">
                        {site.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{site.desc}</p>
                  </div>
                  <a
                    href={site.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 mt-auto"
                  >
                    <span>Practice on {site.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
