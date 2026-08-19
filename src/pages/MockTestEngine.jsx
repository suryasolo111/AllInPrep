import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle2, AlertCircle, Award, BarChart2, ShieldCheck, ChevronRight, RotateCcw, Cpu, Bookmark, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOCK_TESTS_DATA } from '../data/mockTestsData';
import { analyzeMockPerformanceAI } from '../utils/aiEngine';
import { saveMockResultStorage } from '../utils/storage';

export default function MockTestEngine({ onNavigate }) {
  const [selectedMock, setSelectedMock] = useState(MOCK_TESTS_DATA[0]);
  const [testStarted, setTestStarted] = useState(false);
  const [testSubmitted, setTestSubmitted] = useState(false);

  // Test state
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { qId: optionId }
  const [markedForReview, setMarkedForReview] = useState({}); // { qId: boolean }
  const [timeLeft, setTimeLeft] = useState(0);
  const [scorecard, setScorecard] = useState(null);

  // Timer effect
  useEffect(() => {
    let timer;
    if (testStarted && !testSubmitted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [testStarted, testSubmitted, timeLeft]);

  const handleStartTest = (mock) => {
    setSelectedMock(mock);
    setAnswers({});
    setMarkedForReview({});
    setCurrentSection(0);
    setCurrentQuestionIdx(0);
    setTimeLeft(mock.durationMins * 60);
    setTestSubmitted(false);
    setScorecard(null);
    setTestStarted(true);
  };

  const handleOptionSelect = (qId, optionId) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionId }));
  };

  const toggleMarkForReview = (qId) => {
    setMarkedForReview((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleSubmitTest = () => {
    setTestSubmitted(true);
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });

    // Calculate score
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    selectedMock.questions.forEach((q) => {
      const userAns = answers[q.id];
      if (!userAns) {
        unattempted++;
      } else if (userAns === q.correctOption) {
        correct++;
      } else {
        incorrect++;
      }
    });

    const marksPerQ = selectedMock.totalMarks / selectedMock.questions.length;
    const negMarksPerQ = marksPerQ * 0.33;
    const obtained = Math.max(0, Math.round((correct * marksPerQ - incorrect * negMarksPerQ) * 100) / 100);

    const scorecardData = {
      testId: selectedMock.id,
      title: selectedMock.title,
      date: new Date().toISOString(),
      totalQuestions: selectedMock.questions.length,
      correct,
      incorrect,
      unattempted,
      obtainedMarks: obtained,
      totalMarks: selectedMock.totalMarks
    };

    setScorecard(scorecardData);
    saveMockResultStorage(scorecardData);
  };

  const currentQuestion = selectedMock.questions[currentQuestionIdx];

  // Helper time format
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. MOCK SELECTION VIEW */}
      {!testStarted && (
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Award className="w-4 h-4" /> Real Exam Atmosphere Simulator
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
              Full-Length Timed Mock Tests & Sectional Tests
            </h1>
            <p className="text-xs text-slate-400">
              Simulate actual computer-based test (CBT) interfaces with section timer, question palette, and AI performance analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_TESTS_DATA.map((mock) => (
              <div key={mock.id} className="glass-panel p-6 space-y-4 hover:border-indigo-500/50 transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="badge-verified">
                      <ShieldCheck className="w-3.5 h-3.5" /> Official Exam Standard
                    </span>
                    <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded">
                      {mock.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-100">{mock.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{mock.description}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2">
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Duration</span>
                      <strong className="text-indigo-300">{mock.durationMins} Mins</strong>
                    </div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Questions</span>
                      <strong className="text-slate-200">{mock.totalQuestions} Qs</strong>
                    </div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[10px]">Marks</span>
                      <strong className="text-emerald-400">{mock.totalMarks} Marks</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-rose-400 font-semibold">Negative: {mock.negativeMarking}</span>
                  <button
                    onClick={() => handleStartTest(mock)}
                    className="btn-primary text-xs px-5 py-2.5 flex items-center gap-1"
                  >
                    <span>Start Test</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. ACTIVE TEST INTERFACE */}
      {testStarted && !testSubmitted && (
        <div className="space-y-6">
          {/* Test Header */}
          <div className="glass-panel p-4 flex flex-wrap items-center justify-between gap-4 border-indigo-500/40">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-100">{selectedMock.title}</h2>
              <p className="text-xs text-slate-400">Question {currentQuestionIdx + 1} of {selectedMock.questions.length}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-sm font-bold text-amber-400">
                <Clock className="w-4 h-4 animate-pulse" />
                <span>{formatTime(timeLeft)}</span>
              </div>
              <button
                onClick={handleSubmitTest}
                className="btn-emerald text-xs px-4 py-2"
              >
                Submit Test
              </button>
            </div>
          </div>

          {/* Test Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Question Screen */}
            <div className="lg:col-span-3 glass-panel p-6 space-y-6 flex flex-col justify-between min-h-[420px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
                  <span className="font-bold text-indigo-300">Question {currentQuestionIdx + 1}</span>
                  <span className="text-slate-400">Section: General Awareness / Core</span>
                </div>

                <div className="text-sm sm:text-base text-slate-100 font-medium whitespace-pre-line leading-relaxed">
                  {currentQuestion?.questionText}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {currentQuestion?.options.map((opt) => {
                    const isSelected = answers[currentQuestion.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleOptionSelect(currentQuestion.id, opt.id)}
                        className={`p-3 rounded-xl border text-xs text-left flex items-start gap-3 transition-all ${
                          isSelected
                            ? 'bg-indigo-600/30 border-indigo-500 text-white font-bold'
                            : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-slate-800 text-slate-300 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {opt.id}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                <button
                  onClick={() => toggleMarkForReview(currentQuestion.id)}
                  className={`px-3 py-1.5 rounded-lg border font-semibold ${
                    markedForReview[currentQuestion.id]
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {markedForReview[currentQuestion.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    disabled={currentQuestionIdx === 0}
                    onClick={() => setCurrentQuestionIdx(prev => Math.max(0, prev - 1))}
                    className="btn-secondary text-xs px-4 py-2 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentQuestionIdx(prev => Math.min(selectedMock.questions.length - 1, prev + 1))}
                    className="btn-primary text-xs px-4 py-2"
                  >
                    Save & Next
                  </button>
                </div>
              </div>
            </div>

            {/* Question Palette Sidebar */}
            <div className="glass-panel p-4 space-y-4 text-xs">
              <h3 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Question Palette</h3>

              <div className="grid grid-cols-5 gap-2">
                {selectedMock.questions.map((q, idx) => {
                  const isAns = answers[q.id];
                  const isMarked = markedForReview[q.id];
                  const isCurrent = idx === currentQuestionIdx;

                  let badgeColor = 'bg-slate-800 text-slate-400 border-slate-700';
                  if (isAns) badgeColor = 'bg-emerald-600 text-white font-bold border-emerald-500';
                  if (isMarked) badgeColor = 'bg-amber-600 text-white font-bold border-amber-500';
                  if (isCurrent) badgeColor += ' ring-2 ring-indigo-400';

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQuestionIdx(idx)}
                      className={`h-9 rounded-lg border flex items-center justify-center font-mono font-semibold transition-all ${badgeColor}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="pt-3 border-t border-slate-800 space-y-2 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-emerald-600"></span>
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-amber-600"></span>
                  <span>Marked for Review</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-slate-800 border border-slate-700"></span>
                  <span>Not Attempted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. TEST RESULT SCORECARD */}
      {testSubmitted && scorecard && (
        <div className="space-y-8 animate-in fade-in">
          <div className="glass-panel p-8 text-center space-y-6 border-indigo-500/40">
            <div className="inline-flex p-3 rounded-full bg-emerald-500/10 text-emerald-400 mb-2">
              <Award className="w-10 h-10" />
            </div>

            <h2 className="text-3xl font-extrabold text-white font-heading">
              Mock Test Evaluation Completed!
            </h2>
            <p className="text-xs text-slate-400">{scorecard.title}</p>

            {/* Score Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-2">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-xs block">Obtained Marks</span>
                <p className="text-2xl font-extrabold text-indigo-400 font-heading">{scorecard.obtainedMarks} / {scorecard.totalMarks}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-xs block">Accuracy</span>
                <p className="text-2xl font-extrabold text-emerald-400 font-heading">
                  {Math.round((scorecard.correct / (scorecard.correct + scorecard.incorrect || 1)) * 100)}%
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-xs block">Correct Answers</span>
                <p className="text-2xl font-extrabold text-emerald-400 font-heading">{scorecard.correct}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-slate-400 text-xs block">Incorrect Answers</span>
                <p className="text-2xl font-extrabold text-rose-400 font-heading">{scorecard.incorrect}</p>
              </div>
            </div>

            {/* AI Diagnostics Box */}
            {(() => {
              const aiDiag = analyzeMockPerformanceAI(scorecard);
              return (
                <div className="max-w-3xl mx-auto p-6 rounded-xl bg-slate-950 border border-cyan-500/30 text-left space-y-4 text-xs">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                    <Cpu className="w-5 h-5" /> AI Diagnostic Performance Insight
                  </div>

                  <p className="text-slate-300 font-semibold">Readiness Band: <span className="text-indigo-300">{aiDiag.grade}</span></p>

                  <div className="space-y-1">
                    <span className="text-slate-400 font-bold">Key Observations:</span>
                    <ul className="list-disc list-inside text-slate-300 space-y-1">
                      {aiDiag.insights.map((ins, i) => (
                        <li key={i}>{ins}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1 pt-2">
                    <span className="text-amber-400 font-bold">Recommended Next Steps:</span>
                    <ul className="list-disc list-inside text-slate-300 space-y-1">
                      {aiDiag.nextSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })()}

            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setTestStarted(false)}
                className="btn-secondary text-xs px-6 py-3 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Retake / Choose Another Mock
              </button>
              <button
                onClick={() => onNavigate('question-bank')}
                className="btn-primary text-xs px-6 py-3"
              >
                Review Question Solutions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
