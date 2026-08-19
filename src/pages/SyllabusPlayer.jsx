import React, { useState } from 'react';
import { Video, BookOpen, CheckCircle, ShieldCheck, ChevronDown, ChevronUp, Play, Pause, SkipForward, FileText, Download, Bookmark, ArrowRight, Home } from 'lucide-react';

export default function SyllabusPlayer() {
  const [completedItems, setCompletedItems] = useState({
    'item-1': true,
    'item-2': true,
    'item-3': true,
  });

  const [activeItem, setActiveItem] = useState({
    id: 'item-1',
    type: 'video',
    title: 'Introduction to Probability and Statistics',
    duration: '31 mins',
    src: 'intro-stats-vid'
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [isChapterOpen, setIsChapterOpen] = useState(true);

  const toggleComplete = (id) => {
    setCompletedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectItem = (item) => {
    setActiveItem(item);
    setIsPlaying(false);
    setCurrentSlide(1);
  };

  const contentPlaylist = [
    { id: 'item-1', type: 'video', title: 'Introduction to Probability and Statistics', duration: '31 mins' },
    { id: 'item-2', type: 'ppt', title: 'PPT | Introduction to Probability and Statistics', duration: '13 mins', totalSlides: 8 },
    { id: 'item-3', type: 'reading', title: 'Reading Material | Introduction to Probability and Statistics', duration: '30 mins' },
    { id: 'item-4', type: 'video', title: 'Introduction to Statistics & Datasets', duration: '27 mins' },
    { id: 'item-5', type: 'ppt', title: 'PPT | Introduction to Statistics & Datasets', duration: '13 mins', totalSlides: 6 },
    { id: 'item-6', type: 'reading', title: 'Reading Material | Introduction to Statistics & Datasets', duration: '30 mins' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Breadcrumb matching the image */}
      <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold border-b border-slate-900 pb-3">
        <Home className="w-3.5 h-3.5 text-slate-500" />
        <span>/</span>
        <span className="hover:text-slate-200 cursor-pointer">Probability & Statistics</span>
        <span>/</span>
        <span className="text-slate-200">Descriptive Statistics</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* SIDEBAR: Match image exactly */}
        <div className="glass-panel p-4 space-y-4 border-slate-800">
          <button 
            onClick={() => setIsChapterOpen(!isChapterOpen)}
            className="w-full flex items-center justify-between text-left text-sm font-bold text-slate-100 pb-2 border-b border-slate-800"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4.5 h-4.5 text-indigo-400" />
              <span>Descriptive Statistics</span>
            </div>
            {isChapterOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>

          {isChapterOpen && (
            <div className="relative pl-3 space-y-5">
              {/* Vertical timeline line */}
              <div className="absolute left-[23px] top-2 bottom-6 w-0.5 bg-slate-800"></div>

              {contentPlaylist.map((item, idx) => {
                const isCompleted = completedItems[item.id];
                const isActive = activeItem.id === item.id;
                const Icon = item.type === 'video' ? Video : BookOpen;
                const iconColor = item.type === 'video' ? 'text-cyan-400' : 'text-violet-400';

                return (
                  <div key={item.id} className="relative flex items-start gap-4 group">
                    {/* Item icon with timeline dot wrapper */}
                    <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-slate-950 border border-slate-800 text-slate-400 shrink-0">
                      <Icon className={`w-3.5 h-3.5 ${iconColor}`} />
                    </div>

                    {/* Content text */}
                    <div className="flex-1 space-y-1">
                      <button
                        onClick={() => handleSelectItem(item)}
                        className={`text-left text-xs font-bold transition-colors block ${
                          isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {item.title}
                      </button>
                      <span className="text-[10px] text-slate-500 font-mono block">⏱️ {item.duration}</span>
                    </div>

                    {/* Interactive Completion Mark */}
                    <button
                      onClick={() => toggleComplete(item.id)}
                      className={`p-1 rounded hover:bg-slate-800 shrink-0 transition-all ${
                        isCompleted ? 'text-emerald-400' : 'text-slate-600'
                      }`}
                    >
                      <CheckCircle className={`w-4 h-4 ${isCompleted ? 'fill-emerald-500/20 text-emerald-400' : ''}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* MAIN VIEWER / PLAYER */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 space-y-4 border-indigo-500/20 min-h-[450px] flex flex-col justify-between">
            
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Active Resource</span>
                <h2 className="text-base sm:text-lg font-bold text-slate-100 mt-0.5">{activeItem.title}</h2>
              </div>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-indigo-300 font-bold font-mono">
                {activeItem.duration}
              </span>
            </div>

            {/* Video Player Mock */}
            {activeItem.type === 'video' && (
              <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center overflow-hidden shadow-inner group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between text-xs text-white w-full">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="p-2 bg-indigo-600 rounded-full hover:bg-indigo-500 transition-colors">
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    </button>
                    <span className="font-mono text-[10px]">03:45 / {activeItem.duration}</span>
                  </div>
                </div>

                {!isPlaying ? (
                  <button 
                    onClick={() => setIsPlaying(true)}
                    className="p-5 rounded-full bg-indigo-600/90 hover:bg-indigo-500 border border-indigo-400/40 shadow-xl shadow-indigo-600/30 transition-all hover:scale-105 z-20"
                  >
                    <Play className="w-6 h-6 fill-white text-white translate-x-0.5" />
                  </button>
                ) : (
                  <div className="space-y-2 text-center z-20">
                    <div className="pulse-dot mx-auto mb-2"></div>
                    <p className="text-xs text-slate-400 font-bold">Simulated Video Stream Active...</p>
                    <button onClick={() => setIsPlaying(false)} className="text-[11px] text-indigo-400 underline">Pause</button>
                  </div>
                )}
              </div>
            )}

            {/* PPT Slideshow Mock */}
            {activeItem.type === 'ppt' && (
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between aspect-video relative">
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                  <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Slide {currentSlide} of {activeItem.totalSlides || 8}</span>
                  
                  {currentSlide === 1 && (
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-slate-100">Welcome to Descriptive Statistics</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">Understanding Mean, Median, Mode, Variance, and Standard Deviation in Competitive Exam Analytics.</p>
                    </div>
                  )}

                  {currentSlide > 1 && (
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-slate-100">Slide {currentSlide}: Core Formula Definitions</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto font-mono bg-slate-950 p-3 rounded border border-slate-800">
                        Mean (μ) = (Σ x_i) / N <br/>
                        Standard Deviation (σ) = √((Σ (x_i - μ)²) / N)
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-xs">
                  <button 
                    disabled={currentSlide === 1}
                    onClick={() => setCurrentSlide(prev => Math.max(1, prev - 1))}
                    className="btn-secondary py-1 px-3 disabled:opacity-40"
                  >
                    Previous Slide
                  </button>
                  <button 
                    disabled={currentSlide === (activeItem.totalSlides || 8)}
                    onClick={() => setCurrentSlide(prev => Math.min(activeItem.totalSlides || 8, prev + 1))}
                    className="btn-primary py-1 px-3 disabled:opacity-40"
                  >
                    Next Slide
                  </button>
                </div>
              </div>
            )}

            {/* Reading Material notes mockup */}
            {activeItem.type === 'reading' && (
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-xs leading-relaxed max-h-80 overflow-y-auto pr-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-bold text-slate-200">Revision Study Notes</span>
                  <button className="text-indigo-400 hover:underline flex items-center gap-1 font-bold">
                    <Download className="w-3.5 h-3.5" /> PDF Summary
                  </button>
                </div>

                <div className="space-y-3 text-slate-300">
                  <h4 className="font-bold text-slate-100">1. Measure of Central Tendency</h4>
                  <p>Central tendency represents the single central value of a dataset. It is primarily measured by three statistics: Arithmetic Mean, Median, and Mode.</p>
                  
                  <h4 className="font-bold text-slate-100">2. Mean vs Median</h4>
                  <p>While the Mean is highly sensitive to extreme outliers, the Median provides a more robust measure for skewed distributions. For exam questions, always analyze the skewness if Mean &gt; Median (positive skew).</p>
                  
                  <h4 className="font-bold text-slate-100">3. Standard Deviation Formula</h4>
                  <p>Standard deviation quantifies the amount of dispersion or variation in a dataset. A low SD indicates data points tend to be close to the mean.</p>
                </div>
              </div>
            )}

            {/* Bottom complete status toggle */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
              <span className="text-slate-400">Done learning this topic? Mark it to update dashboard score.</span>
              <button
                onClick={() => toggleComplete(activeItem.id)}
                className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  completedItems[activeItem.id]
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                <span>{completedItems[activeItem.id] ? 'Completed' : 'Mark Completed'}</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
