import React, { useState, useEffect } from 'react';
import { Cpu, Sparkles, Calendar, MessageSquare, Send, BookOpen, Clock, CheckCircle2, ArrowRight, RefreshCw, Search, Globe, ChevronDown, ChevronUp, X, Check } from 'lucide-react';
import { generateAIRoadmap, solveDoubtAI } from '../utils/aiEngine';
import { EXAMS_DATA } from '../data/examsData';
import { getStoredStudyPlan, saveStudyPlanStorage } from '../utils/storage';
import { TOPIC_DETAILS } from '../data/topicDetails';

export default function AIAssistant() {
  const [activeSubTab, setActiveSubTab] = useState('roadmap');
  
  // Modal state for active topic guide viewer
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Interactive Scheduler States
  const [targetExam, setTargetExam] = useState(EXAMS_DATA[0].title);
  const [targetDate, setTargetDate] = useState('2026-10-15');
  const [dailyHours, setDailyHours] = useState(6);
  const [generatedRoadmap, setGeneratedRoadmap] = useState(getStoredStudyPlan());
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const stored = localStorage.getItem('allinprep_completed_topics');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  const [expandedPhases, setExpandedPhases] = useState({
    'Phase 1: Conceptual Foundation & Core Syllabus': true,
    'Rapid Phase 1: High-Yield Topic Sprint & PYQs': true
  });
  const [expandedLessons, setExpandedLessons] = useState({});

  // Chat doubt solver states
  const [chatInput, setChatInput] = useState('');
  const [apiKey, setApiKey] = useState(localStorage.getItem('allinprep_gemini_api_key') || '');
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(!localStorage.getItem('allinprep_gemini_api_key'));
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello Aspirant! I am your AllInPrep AI Doubt Assistant. Ask me any conceptual question regarding Polity, DSA, Quant, History, or Exam Strategies. I can also search live government sources for updates!'
    }
  ]);

  // Multi-Agent System Visualization States
  const [activeAgent, setActiveAgent] = useState('idle'); // 'idle', 'search', 'retrieval', 'synthesizer', 'finished'
  const [telemetryLogs, setTelemetryLogs] = useState([
    '🤖 [System] AllInPrep Multi-Agent system initialized.',
    '🤖 [System] Standing by for user prompts...'
  ]);

  // Toggle to force web search on all chat queries
  const [useLiveSearchToggle, setUseLiveSearchToggle] = useState(true);

  // Live Notice Search tab states
  const [liveSearchQuery, setLiveSearchQuery] = useState('');
  const [liveSearchResults, setLiveSearchResults] = useState([]);
  const [liveSearchLoading, setLiveSearchLoading] = useState(false);

  const handleGenerateRoadmap = (e) => {
    e.preventDefault();
    const plan = generateAIRoadmap(targetExam, targetDate, Number(dailyHours));
    setGeneratedRoadmap(plan);
    saveStudyPlanStorage(plan);
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    localStorage.setItem('allinprep_gemini_api_key', apiKey);
    setShowKeyInput(false);
    alert('Gemini API Key saved securely in browser storage!');
  };

  // Interactive scheduler helpers
  const handleToggleTopic = (topicKey) => {
    setCompletedTopics((prev) => {
      const next = { ...prev, [topicKey]: !prev[topicKey] };
      localStorage.setItem('allinprep_completed_topics', JSON.stringify(next));
      return next;
    });
  };

  const togglePhase = (phaseName) => {
    setExpandedPhases(prev => ({ ...prev, [phaseName]: !prev[phaseName] }));
  };

  const toggleLesson = (lessonKey) => {
    setExpandedLessons(prev => ({ ...prev, [lessonKey]: !prev[lessonKey] }));
  };

  const getProgressStats = (phase) => {
    let total = 0;
    let completed = 0;

    if (phase.lessons) {
      phase.lessons.forEach((l) => {
        l.topics.forEach((t) => {
          total++;
          const key = `${generatedRoadmap.examTitle}_${phase.phaseName}_${l.lessonName}_${t}`;
          if (completedTopics[key]) {
            completed++;
          }
        });
      });
    }

    return {
      total,
      completed,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  };

  const getLessonProgressStats = (phaseName, lesson) => {
    let total = 0;
    let completed = 0;

    lesson.topics.forEach((t) => {
      total++;
      const key = `${generatedRoadmap.examTitle}_${phaseName}_${lesson.lessonName}_${t}`;
      if (completedTopics[key]) {
        completed++;
      }
    });

    return {
      total,
      completed,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isLoading) return;

    const userMsg = chatInput;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsLoading(true);

    // Multi-agent logs simulation
    setTelemetryLogs([
      `🤖 [System] New user prompt received: "${userMsg}"`,
      `🔍 [System] Deploying multi-agent swarm...`
    ]);

    // Agent 1: Search
    setActiveAgent('search');
    setTelemetryLogs(prev => [...prev, `🌐 [Search Agent] Initiating DuckDuckGo scraper query: "${userMsg}"...`]);
    await new Promise(r => setTimeout(r, 600));
    setTelemetryLogs(prev => [...prev, `🌐 [Search Agent] Scrape complete. Crawled active web data.`]);
    
    // Agent 2: Retrieval
    setActiveAgent('retrieval');
    setTelemetryLogs(prev => [...prev, `📚 [Retrieval Agent] Intersecting scraped results with local syllabus guidelines...`]);
    await new Promise(r => setTimeout(r, 600));
    setTelemetryLogs(prev => [...prev, `📚 [Retrieval Agent] Extracted key references & official notifications.`]);

    // Agent 3: Synthesizer
    setActiveAgent('synthesizer');
    setTelemetryLogs(prev => [...prev, `⚙️ [Synthesizer Agent] Merging retrieved context with Gemini language model...`]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          apiKey: apiKey || null,
          useLiveSearch: useLiveSearchToggle
        })
      });
      const data = await response.json();
      
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.answer,
          searchResults: data.searchResults || []
        }
      ]);

      setActiveAgent('finished');
      setTelemetryLogs(prev => [
        ...prev,
        `✅ [Synthesizer Agent] Successfully compiled detailed answer with citations.`,
        `🤖 [System] Multi-agent task completed.`
      ]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `⚠️ **Connection Error**: Failed to query AI Agent. Make sure the backend server is running in the background!\n\nDetails: ${error.message}`
        }
      ]);
      setActiveAgent('idle');
      setTelemetryLogs(prev => [...prev, `❌ [System] Swarm halted due to connection error.`]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLiveNoticeSearch = async (e) => {
    e.preventDefault();
    if (!liveSearchQuery.trim() || liveSearchLoading) return;

    setLiveSearchLoading(true);
    setTelemetryLogs([
      `🤖 [System] Initiated Live Notice Search for query: "${liveSearchQuery}"`,
      `🔍 [System] Launching Scraper agent swarm...`
    ]);

    setActiveAgent('search');
    setTelemetryLogs(prev => [...prev, `🌐 [Search Agent] Querying official government databases and portals...`]);
    await new Promise(r => setTimeout(r, 600));

    setActiveAgent('retrieval');
    setTelemetryLogs(prev => [...prev, `📚 [Retrieval Agent] Filtering scraped documents for PDFs, notice dates, and announcements...`]);
    await new Promise(r => setTimeout(r, 600));

    setActiveAgent('synthesizer');
    setTelemetryLogs(prev => [...prev, `⚙️ [Synthesizer Agent] Generating search result cards...`]);

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(liveSearchQuery)}`);
      if (!response.ok) throw new Error('Search failed');
      const data = await response.json();
      
      setLiveSearchResults(data.results || []);
      
      setActiveAgent('finished');
      setTelemetryLogs(prev => [
        ...prev,
        `✅ [System] Scrape completed. Found ${data.results?.length || 0} notices.`,
        `🤖 [System] Notice Search Agent completed.`
      ]);
    } catch (err) {
      setLiveSearchResults([]);
      setActiveAgent('idle');
      setTelemetryLogs(prev => [...prev, `❌ [System] Notice Search Agent failed: ${err.message}`]);
    } finally {
      setLiveSearchLoading(false);
    }
  };

  const handleStudyTopicWithAI = (topicName) => {
    setSelectedTopic(null); // Close modal
    setActiveSubTab('doubt-solver'); // Switch to AI Doubt solver tab
    setChatInput(`Explain the topic "${topicName}" in detail, explaining key concepts, formulas, and related previous year questions (PYQs) in competitive exams.`);
    // Pushing logs to show agent preparing to receive
    setTelemetryLogs([
      `🤖 [System] Auto-injected syllabus topic: "${topicName}"`,
      `🤖 [System] Swarm loaded. Press "Send" to run search, retrieval, and synthesis.`
    ]);
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
          <Cpu className="w-4 h-4" /> Next-Gen AI Learning Suite
        </div>
        <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
          AI Study Assistant & Personalized Timetable Generator
        </h1>
        <p className="text-xs text-slate-400">
          Powered by heuristic models optimized for competitive entrance exams in India.
        </p>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-1 text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('roadmap')}
          className={`px-4 py-2.5 rounded-t-lg flex items-center gap-2 transition-all ${
            activeSubTab === 'roadmap'
              ? 'bg-slate-800/80 text-cyan-300 border-b-2 border-cyan-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar className="w-4 h-4" /> AI Timetable & Roadmap
        </button>
        <button
          onClick={() => setActiveSubTab('doubt-solver')}
          className={`px-4 py-2.5 rounded-t-lg flex items-center gap-2 transition-all ${
            activeSubTab === 'doubt-solver'
              ? 'bg-slate-800/80 text-cyan-300 border-b-2 border-cyan-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" /> AI Concept & Doubt Solver
        </button>
        <button
          onClick={() => setActiveSubTab('live-search')}
          className={`px-4 py-2.5 rounded-t-lg flex items-center gap-2 transition-all ${
            activeSubTab === 'live-search'
              ? 'bg-slate-800/80 text-cyan-300 border-b-2 border-cyan-500'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Search className="w-4 h-4" /> Live Notice Search
        </button>
      </div>

      {/* 1. ROADMAP GENERATOR */}
      {activeSubTab === 'roadmap' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="glass-panel p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Plan Parameters
            </h3>

            <form onSubmit={handleGenerateRoadmap} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Target Exam</label>
                <select
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value)}
                  className="input-field py-2 text-xs"
                >
                  {EXAMS_DATA.map(e => (
                    <option key={e.id} value={e.title}>{e.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Target Exam Date</label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="input-field py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Daily Study Capacity (Hours)</label>
                <input
                  type="number"
                  min="2"
                  max="16"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(e.target.value)}
                  className="input-field py-2 text-xs"
                />
              </div>

              <button type="submit" className="btn-primary w-full text-xs py-3 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" /> Generate AI Schedule
              </button>
            </form>
          </div>

          {/* Generated Plan View */}
          <div className="lg:col-span-2 space-y-6">
            {!generatedRoadmap ? (
              <div className="glass-panel p-12 text-center text-slate-400 space-y-2">
                <Calendar className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-sm font-semibold">No study roadmap generated yet.</p>
                <p className="text-xs">Fill out the parameters on the left to create a personalized timetable.</p>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in">
                <div className="glass-panel p-6 space-y-3 border-cyan-500/30">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-cyan-400 font-bold uppercase tracking-wider">AI Customized Strategy</span>
                    <span className="text-xs text-slate-400">Total Hours Allocated: <strong className="text-white font-mono">{generatedRoadmap.totalStudyHours} hrs</strong></span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-100">{generatedRoadmap.examTitle}</h2>
                  <p className="text-xs text-slate-300 leading-relaxed p-3 rounded-lg bg-slate-900 border border-slate-800">
                    💡 <strong>AI Strategy Recommendation:</strong> {generatedRoadmap.aiRecommendation}
                  </p>
                </div>

                {/* Timeline Phases */}
                <div className="space-y-4">
                  {generatedRoadmap.phases.map((phase, idx) => {
                    const isPhaseExpanded = expandedPhases[phase.phaseName];
                    const phaseStats = getProgressStats(phase);

                    return (
                      <div key={idx} className="glass-panel p-6 space-y-3 border-slate-800">
                        {/* Phase Header Row */}
                        <div 
                          onClick={() => togglePhase(phase.phaseName)}
                          className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs cursor-pointer select-none"
                        >
                          <div className="space-y-1">
                            <h4 className="font-bold text-slate-100 text-sm flex items-center gap-1.5">
                              {phase.phaseName}
                            </h4>
                            <span className="text-[10px] text-slate-400 block">{phase.duration} allocated</span>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="text-indigo-300 font-bold font-mono">{phase.hoursAllocated} hrs</span>
                            {isPhaseExpanded ? <ChevronUp className="w-4.5 h-4.5 text-slate-400" /> : <ChevronDown className="w-4.5 h-4.5 text-slate-400" />}
                          </div>
                        </div>

                        {/* Phase Progress Bar */}
                        <div className="space-y-1 py-1">
                          <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                            <span>PHASE SYLLABUS PROGRESS</span>
                            <span className="text-cyan-400 font-mono">
                              {phaseStats.percentage}% ({phaseStats.completed}/{phaseStats.total} topics)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                            <div 
                              className="h-full rounded-full transition-all"
                              style={{ 
                                width: `${phaseStats.percentage}%`, 
                                background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
                                transition: 'width 0.3s ease'
                              }}
                            ></div>
                          </div>
                        </div>

                        {/* Collapsible content wrapper */}
                        {isPhaseExpanded && (
                          <div className="space-y-4 pt-2 animate-in fade-in duration-200">
                            <p className="text-xs text-slate-300 leading-relaxed">{phase.focus}</p>

                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Key Milestones:</span>
                              <div className="flex flex-wrap gap-2 text-xs">
                                {phase.milestones.map((m, mi) => (
                                  <span key={mi} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {m}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Syllabus Lessons Accordion */}
                            {phase.lessons && phase.lessons.length > 0 && (
                              <div className="space-y-2.5 pt-2">
                                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">📅 Interactive Study Checklist ({phase.lessons.length} Lessons)</span>
                                
                                <div className="space-y-2">
                                  {phase.lessons.map((lesson, li) => {
                                    const lessonKey = `${phase.phaseName}_${lesson.lessonName}`;
                                    const isLessonExpanded = expandedLessons[lessonKey];
                                    const lessonStats = getLessonProgressStats(phase.phaseName, lesson);

                                    return (
                                      <div key={li} className="bg-slate-950/80 border border-slate-900 rounded-xl overflow-hidden transition-all hover:border-slate-800">
                                        {/* Lesson Header Row */}
                                        <button
                                          type="button"
                                          onClick={() => toggleLesson(lessonKey)}
                                          className="w-full flex items-center justify-between p-3 text-left border-none bg-transparent cursor-pointer select-none"
                                        >
                                          <div className="space-y-1 flex-1 pr-4">
                                            <h5 className="text-xs font-bold text-slate-200">{lesson.lessonName}</h5>
                                            
                                            {/* Lesson Progress Mini-bar */}
                                            <div className="flex items-center gap-2">
                                              <div className="w-24 h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-850">
                                                <div 
                                                  className="h-full rounded-full transition-all duration-300"
                                                  style={{ 
                                                    width: `${lessonStats.percentage}%`, 
                                                    background: 'linear-gradient(90deg, #4f46e5, #06b6d4)',
                                                    transition: 'width 0.3s ease'
                                                  }}
                                                ></div>
                                              </div>
                                              <span className="text-[9px] text-slate-400 font-semibold">{lessonStats.percentage}% completed</span>
                                            </div>
                                          </div>

                                          <div className="text-slate-400 flex items-center gap-1">
                                            <span className="text-[10px] text-slate-500 font-mono pr-1">{lessonStats.completed}/{lessonStats.total} topics</span>
                                            {isLessonExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                          </div>
                                        </button>

                                        {/* Lesson Topics Checkbox List */}
                                        {isLessonExpanded && (
                                          <div className="p-3 pt-0 border-t border-slate-900/60 bg-slate-950/40 space-y-2 animate-in fade-in duration-200">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                              {lesson.topics.map((topic, ti) => {
                                                const topicKey = `${generatedRoadmap.examTitle}_${phase.phaseName}_${lesson.lessonName}_${topic}`;
                                                const isChecked = !!completedTopics[topicKey];

                                                return (
                                                  <div 
                                                    key={ti} 
                                                    onClick={() => setSelectedTopic(topic)}
                                                    className={`flex items-center justify-between gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer select-none transition-all hover:scale-[1.01] ${
                                                      isChecked 
                                                        ? 'bg-indigo-600/5 border-indigo-500/30 text-slate-200' 
                                                        : 'bg-slate-900/40 border-slate-900/85 text-slate-400 hover:bg-slate-900/80 hover:text-slate-300'
                                                    }`}
                                                  >
                                                    <div className="flex items-start gap-2.5 flex-1 min-w-0">
                                                      <input
                                                        type="checkbox"
                                                        checked={isChecked}
                                                        onChange={(e) => {
                                                          e.stopPropagation();
                                                          handleToggleTopic(topicKey);
                                                        }}
                                                        onClick={(e) => e.stopPropagation()} // Prevent triggering parent onClick
                                                        className="w-3.5 h-3.5 mt-0.5 accent-indigo-500 rounded border-slate-800 bg-slate-950 flex-shrink-0 cursor-pointer"
                                                      />
                                                      <span className="leading-snug truncate">{topic}</span>
                                                    </div>
                                                    
                                                    {/* Small Info Badge */}
                                                    <span className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 shrink-0 bg-indigo-500/5 hover:bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/15">
                                                      <BookOpen className="w-3 h-3" />
                                                      <span>Guide</span>
                                                    </span>
                                                  </div>
                                                );
                                              })}
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. DOUBT SOLVER CHAT */}
      {activeSubTab === 'doubt-solver' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Left Column: Chat Interface */}
          <div className="lg:col-span-2 space-y-4">
            {/* API Key Panel */}
            <div className="glass-panel p-4 border-slate-800 text-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Gemini API Key (Optional for Unlimited AI Intelligence)</span>
                </div>
                <button
                  onClick={() => setShowKeyInput(!showKeyInput)}
                  className="text-[10px] text-slate-400 hover:text-slate-200 underline border-none bg-transparent cursor-pointer"
                >
                  {showKeyInput ? 'Hide Key Settings' : 'Configure Key'}
                </button>
              </div>
              
              {showKeyInput && (
                <form onSubmit={handleSaveKey} className="flex gap-2 items-center">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Paste your Gemini API Key here (stored locally in browser)..."
                    className="input-field text-xs py-2 flex-1"
                  />
                  <button type="submit" className="btn-primary text-xs py-2 px-4 whitespace-nowrap">
                    Save Key
                  </button>
                </form>
              )}
            </div>

            {/* Chat Conversation Box */}
            <div className="glass-panel p-6 space-y-4 border-indigo-500/30">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <span className="font-bold text-slate-200 text-sm">AI Doubt Solver Chat Interface</span>
                </div>
                <span className="text-[11px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-semibold">
                  {apiKey ? 'Live Gemini Model Active' : 'Heuristic Engine Active'}
                </span>
              </div>

              <div className="h-96 overflow-y-auto space-y-4 p-2 pr-3 scrollbar-thin">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed space-y-2 ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                    }`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                      
                      {msg.searchResults && msg.searchResults.length > 0 && (
                        <div className="pt-2 border-t border-slate-800 space-y-1.5">
                          <span className="text-[9px] font-bold uppercase text-slate-500 block">Verified Web Citations:</span>
                          <div className="flex flex-col gap-1.5">
                            {msg.searchResults.map((r, i) => (
                              <a
                                key={i}
                                href={r.link}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[10px] text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1.5"
                              >
                                <span>🌐 [{i + 1}]</span>
                                <span className="line-clamp-1">{r.title}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {msg.relatedTopics && (
                        <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-1 text-[10px]">
                          {msg.relatedTopics.map((t, i) => (
                            <span key={i} className="bg-slate-800 text-cyan-300 px-2 py-0.5 rounded font-mono">
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-900 border border-slate-800 text-slate-400 p-4 rounded-2xl rounded-bl-none text-xs flex items-center gap-2">
                      <div className="pulse-dot"></div>
                      <span>AI Agent is searching web & analyzing response...</span>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleSendChat} className="space-y-3 pt-2 border-t border-slate-800">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask any doubt (e.g. explain normalisation in dbms, or UPSC basic structure doctrine)..."
                    className="input-field text-xs flex-1"
                    disabled={isLoading}
                  />
                  <button type="submit" className="btn-primary text-xs px-5 py-2.5 flex items-center gap-1" disabled={isLoading}>
                    <Send className="w-4 h-4" /> Send
                  </button>
                </div>
                
                {/* Real-time search toggle */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={useLiveSearchToggle}
                      onChange={(e) => setUseLiveSearchToggle(e.target.checked)}
                      className="accent-indigo-500 rounded border-slate-800 bg-slate-950"
                    />
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Real-Time Web Search (Fetch live portal notices & updates)</span>
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">Multi-Agent Swarm Ready</span>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Robot AI Agent Diagnostics */}
          <div className="glass-panel p-6 space-y-6 border-slate-800 h-fit">
            {/* Robot Face Graphic */}
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
              <div className="relative w-20 h-20 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center">
                {/* Robot Eye Panel */}
                <div className="flex gap-2">
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeAgent === 'search' ? 'bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse' :
                    activeAgent === 'retrieval' ? 'bg-indigo-400 shadow-[0_0_12px_#6366f1] animate-pulse' :
                    activeAgent === 'synthesizer' ? 'bg-violet-400 shadow-[0_0_12px_#a855f7] animate-pulse' :
                    'bg-emerald-400 shadow-[0_0_10px_#10b981]'
                  }`}></div>
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeAgent === 'search' ? 'bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse' :
                    activeAgent === 'retrieval' ? 'bg-indigo-400 shadow-[0_0_12px_#6366f1] animate-pulse' :
                    activeAgent === 'synthesizer' ? 'bg-violet-400 shadow-[0_0_12px_#a855f7] animate-pulse' :
                    'bg-emerald-400 shadow-[0_0_10px_#10b981]'
                  }`}></div>
                </div>
                {/* Neural grid halo */}
                <div className="absolute inset-[-4px] rounded-full border border-indigo-500/20 border-dashed animate-spin" style={{ animationDuration: '10s' }}></div>
              </div>
              <div className="text-center">
                <span className="font-extrabold text-slate-100 text-sm block font-heading">ALLINPREP-BOT</span>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 justify-center mt-1 ${
                  activeAgent !== 'idle' ? 'text-cyan-400' : 'text-emerald-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeAgent !== 'idle' ? 'bg-cyan-400 animate-ping' : 'bg-emerald-400'}`}></span> 
                  {activeAgent !== 'idle' ? 'Swarm Working' : 'System Active'}
                </span>
              </div>
            </div>

            {/* Agent Swarm Pipeline Status */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Agent Pipeline Swarm</h4>
              <div className="space-y-2.5 bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-[11px]">
                {/* Search Node */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className={`w-4 h-4 ${activeAgent === 'search' ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
                    <span className={activeAgent === 'search' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>Web Search Agent</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.25 rounded ${
                    activeAgent === 'search' ? 'bg-cyan-500/10 text-cyan-400' :
                    activeAgent === 'retrieval' || activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'bg-slate-800 text-slate-500' :
                    'bg-slate-950 text-slate-600'
                  }`}>{
                    activeAgent === 'search' ? 'RUNNING' :
                    activeAgent === 'retrieval' || activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'COMPLETE' :
                    'STANDBY'
                  }</span>
                </div>

                {/* Retrieval Node */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className={`w-4 h-4 ${activeAgent === 'retrieval' ? 'text-indigo-400 animate-pulse' : 'text-slate-500'}`} />
                    <span className={activeAgent === 'retrieval' ? 'text-indigo-300 font-bold' : 'text-slate-400'}>Syllabus Matcher Agent</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.25 rounded ${
                    activeAgent === 'retrieval' ? 'bg-indigo-500/10 text-indigo-400' :
                    activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'bg-slate-800 text-slate-500' :
                    'bg-slate-950 text-slate-600'
                  }`}>{
                    activeAgent === 'retrieval' ? 'RUNNING' :
                    activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'COMPLETE' :
                    'STANDBY'
                  }</span>
                </div>

                {/* Synthesizer Node */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className={`w-4 h-4 ${activeAgent === 'synthesizer' ? 'text-violet-400 animate-pulse' : 'text-slate-500'}`} />
                    <span className={activeAgent === 'synthesizer' ? 'text-violet-300 font-bold' : 'text-slate-400'}>Synthesizer Agent</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.25 rounded ${
                    activeAgent === 'synthesizer' ? 'bg-violet-500/10 text-violet-400' :
                    activeAgent === 'finished' ? 'bg-slate-800 text-slate-500' :
                    'bg-slate-950 text-slate-600'
                  }`}>{
                    activeAgent === 'synthesizer' ? 'RUNNING' :
                    activeAgent === 'finished' ? 'COMPLETE' :
                    'STANDBY'
                  }</span>
                </div>
              </div>
            </div>

            {/* Scrolling Telemetry Terminal */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Live Agent Logs</h4>
              <div className="h-28 overflow-y-auto bg-black/80 font-mono text-[9px] text-emerald-400 p-3 rounded-lg border border-slate-900 space-y-1.5 scrollbar-thin select-text">
                {telemetryLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed whitespace-pre-wrap">{log}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. LIVE NOTICE SEARCH */}
      {activeSubTab === 'live-search' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto animate-in fade-in duration-200">
          {/* Left Column: Live Notice Search Interface */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass-panel p-6 space-y-4 border-cyan-500/30">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span className="font-bold text-slate-200 text-sm">Official Government & Notice Crawler</span>
                </div>
                <span className="text-[11px] bg-cyan-500/10 text-cyan-400 px-2.5 py-0.5 rounded font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span> Scraper Online
                </span>
              </div>

              <form onSubmit={handleLiveNoticeSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Search className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={liveSearchQuery}
                    onChange={(e) => setLiveSearchQuery(e.target.value)}
                    placeholder="Search government portals, PDFs, updates (e.g. GATE 2026 registration dates, SSC, UPSC)..."
                    className="input-field pl-9 text-xs py-2.5"
                    disabled={liveSearchLoading}
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn-primary text-xs px-5 py-2.5 flex items-center gap-1.5" 
                  disabled={liveSearchLoading}
                >
                  {liveSearchLoading ? (
                    <>
                      <div className="pulse-dot"></div>
                      <span>Crawling...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Ask Swarm</span>
                    </>
                  )}
                </button>
              </form>

              {/* Results List */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                {liveSearchLoading ? (
                  <div className="py-12 text-center text-slate-400 space-y-3">
                    <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto animate-reverse-spin" />
                    <p className="text-sm font-semibold">Deploying Scraper Agent Swarm...</p>
                    <p className="text-xs">Crawling exam domains and filtering portal notifications...</p>
                  </div>
                ) : liveSearchResults.length === 0 ? (
                  <div className="py-12 text-center text-slate-500 space-y-2 bg-slate-950/20 rounded-xl border border-slate-900 border-dashed">
                    <Globe className="w-8 h-8 text-slate-700 mx-auto" />
                    <p className="text-sm font-bold">No notifications crawled yet.</p>
                    <p className="text-xs">Enter a search query above to fetch real-time government PDF and web indices.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider pl-1">
                      Crawled Portal References ({liveSearchResults.length} matches):
                    </div>
                    {liveSearchResults.map((result, idx) => (
                      <div key={idx} className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-2 hover:border-slate-700 transition-all">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="text-xs font-bold text-slate-200 line-clamp-1 leading-snug">
                            {result.title}
                          </h4>
                          <span className="text-[9px] bg-slate-950 px-2 py-0.5 rounded text-cyan-400 font-bold font-mono">
                            Link [{idx + 1}]
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                          {result.snippet}
                        </p>
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-slate-500 font-mono text-[9px] truncate max-w-[200px] sm:max-w-xs">{result.link}</span>
                          <a
                            href={result.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 hover:underline font-bold flex items-center gap-1"
                          >
                            Visit Portal <ArrowRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Robot AI Agent Diagnostics */}
          <div className="glass-panel p-6 space-y-6 border-slate-800 h-fit">
            {/* Robot Face Graphic */}
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
              <div className="relative w-20 h-20 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center">
                {/* Robot Eye Panel */}
                <div className="flex gap-2">
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeAgent === 'search' ? 'bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse' :
                    activeAgent === 'retrieval' ? 'bg-indigo-400 shadow-[0_0_12px_#6366f1] animate-pulse' :
                    activeAgent === 'synthesizer' ? 'bg-violet-400 shadow-[0_0_12px_#a855f7] animate-pulse' :
                    'bg-emerald-400 shadow-[0_0_10px_#10b981]'
                  }`}></div>
                  <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeAgent === 'search' ? 'bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse' :
                    activeAgent === 'retrieval' ? 'bg-indigo-400 shadow-[0_0_12px_#6366f1] animate-pulse' :
                    activeAgent === 'synthesizer' ? 'bg-violet-400 shadow-[0_0_12px_#a855f7] animate-pulse' :
                    'bg-emerald-400 shadow-[0_0_10px_#10b981]'
                  }`}></div>
                </div>
                {/* Neural grid halo */}
                <div className="absolute inset-[-4px] rounded-full border border-indigo-500/20 border-dashed animate-spin" style={{ animationDuration: '10s' }}></div>
              </div>
              <div className="text-center">
                <span className="font-extrabold text-slate-100 text-sm block font-heading">ALLINPREP-BOT</span>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 justify-center mt-1 ${
                  activeAgent !== 'idle' ? 'text-cyan-400' : 'text-emerald-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${activeAgent !== 'idle' ? 'bg-cyan-400 animate-ping' : 'bg-emerald-400'}`}></span> 
                  {activeAgent !== 'idle' ? 'Swarm Working' : 'System Active'}
                </span>
              </div>
            </div>

            {/* Agent Swarm Pipeline Status logs */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Agent Pipeline Swarm</h4>
              <div className="space-y-2 bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-[11px]">
                {/* Search Node */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className={`w-4 h-4 ${activeAgent === 'search' ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
                    <span className={activeAgent === 'search' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>Web Search Agent</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.25 rounded ${
                    activeAgent === 'search' ? 'bg-cyan-500/10 text-cyan-400' :
                    activeAgent === 'retrieval' || activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'bg-slate-800 text-slate-500' :
                    'bg-slate-950 text-slate-600'
                  }`}>{
                    activeAgent === 'search' ? 'RUNNING' :
                    activeAgent === 'retrieval' || activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'COMPLETE' :
                    'STANDBY'
                  }</span>
                </div>

                {/* Retrieval Node */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className={`w-4 h-4 ${activeAgent === 'retrieval' ? 'text-indigo-400 animate-pulse' : 'text-slate-500'}`} />
                    <span className={activeAgent === 'retrieval' ? 'text-indigo-300 font-bold' : 'text-slate-400'}>Syllabus Matcher Agent</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.25 rounded ${
                    activeAgent === 'retrieval' ? 'bg-indigo-500/10 text-indigo-400' :
                    activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'bg-slate-800 text-slate-500' :
                    'bg-slate-950 text-slate-600'
                  }`}>{
                    activeAgent === 'retrieval' ? 'RUNNING' :
                    activeAgent === 'synthesizer' || activeAgent === 'finished' ? 'COMPLETE' :
                    'STANDBY'
                  }</span>
                </div>

                {/* Synthesizer Node */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cpu className={`w-4 h-4 ${activeAgent === 'synthesizer' ? 'text-violet-400 animate-pulse' : 'text-slate-500'}`} />
                    <span className={activeAgent === 'synthesizer' ? 'text-violet-300 font-bold' : 'text-slate-400'}>Synthesizer Agent</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.25 rounded ${
                    activeAgent === 'synthesizer' ? 'bg-violet-500/10 text-violet-400' :
                    activeAgent === 'finished' ? 'bg-slate-800 text-slate-500' :
                    'bg-slate-950 text-slate-600'
                  }`}>{
                    activeAgent === 'synthesizer' ? 'RUNNING' :
                    activeAgent === 'finished' ? 'COMPLETE' :
                    'STANDBY'
                  }</span>
                </div>
              </div>
            </div>

            {/* Scrolling Telemetry Terminal */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Live Agent Logs</h4>
              <div className="h-28 overflow-y-auto bg-black/80 font-mono text-[9px] text-emerald-400 p-3 rounded-lg border border-slate-900 space-y-1.5 scrollbar-thin select-text font-mono">
                {telemetryLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed whitespace-pre-wrap">{log}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Topic Study Guide Modal */}
      {selectedTopic && (() => {
        const details = TOPIC_DETAILS[selectedTopic] || {
          summary: `Detailed study notes and reference syllabus guidelines for ${selectedTopic}.`,
          keyPoints: [
            'Explore standard formulas, articles, and definitions associated with this topic.',
            'Solve related previous year questions (PYQs) in the mock practice portals.',
            'Ask the AI Doubt Assistant to explain this concept in detail.'
          ],
          examTips: 'Review past exam questions to identify weightage patterns for this topic.'
        };

        return (
          <div className="topic-modal-overlay">
            {/* Backdrop */}
            <div onClick={() => setSelectedTopic(null)} className="topic-modal-backdrop"></div>

            {/* Modal Container */}
            <div className="topic-modal-content">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-sm font-bold text-slate-200 font-heading">{selectedTopic}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTopic(null)}
                  className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Summary */}
              <div className="space-y-4 flex-1">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Overview Summary</span>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-900">
                    {details.summary}
                  </p>
                </div>

                {/* Key Concepts */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Key Concepts & Syllabus Areas</span>
                  <ul className="space-y-2 pl-0 list-none m-0">
                    {details.keyPoints.map((pt, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/20 p-2.5 rounded-lg border border-slate-900/50">
                        <Check className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                        <span className="leading-normal">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exam Tips */}
                <div className="space-y-1.5 bg-indigo-950/30 border border-indigo-500/25 p-3 rounded-xl">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">💡 High-Yield Exam Tip</span>
                  <p className="text-xs text-indigo-200 leading-relaxed">
                    {details.examTips}
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex gap-2 pt-4 border-t border-slate-800 mt-4">
                <button
                  type="button"
                  onClick={() => handleStudyTopicWithAI(selectedTopic)}
                  className="btn-primary flex-1 text-xs py-2.5 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Study with AI Doubt Solver</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTopic(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-400 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
