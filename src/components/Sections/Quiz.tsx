import React, { useState, useEffect, useCallback } from 'react';
import { quizSectors, QuizQuestion } from '../../data/quizData';
import Section from '../Layout/Section';
import { SectionId } from '../../data/data';

const QUESTION_TIME_LIMIT = 8; // Strict 8-second boundary limits per question

// 1. Added interface to accept the language selection safely
interface QuizProps {
  lang?: 'fr' | 'en' | 'ar' | 'de';
}

// 2. Applied QuizProps directly to the functional component parameters
export default function Quiz({ lang: _lang }: QuizProps) {
  // Navigation & Field state routing engines
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [gameState, setGameState] = useState<'SECTOR_SELECT' | 'PLAYING' | 'ENDED'>('SECTOR_SELECT');
  
  // Scoring & Performance arrays
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [sectorHighScores, setSectorHighScores] = useState<Record<string, number>>({});
  
  // Real-time record-breaking alert triggers
  const [hasSurpassedPreviousRecord, setHasSurpassedPreviousRecord] = useState(false);
  
  // Interactive ticking & countdown storage vectors
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);

  // Active dataset tracking references (Added fallback array to preserve absolute safety bounds)
  const activeQuestionsList: QuizQuestion[] = selectedSector ? (quizSectors[selectedSector] || []) : [];
  const currentQuestion: QuizQuestion = activeQuestionsList[currentIndex];

  // Pull individual historical high-scores safely out of browser memory storage upon execution
  useEffect(() => {
    const scoresMap: Record<string, number> = {};
    Object.keys(quizSectors).forEach((sectorName) => {
      const savedScore = localStorage.getItem(`high_score_${sectorName.replace(/\s+/g, '_')}`);
      scoresMap[sectorName] = savedScore ? parseInt(savedScore, 10) : 0;
    });
    setSectorHighScores(scoresMap);
  }, []);

  // Structural step function to securely push indexes forward
  const advanceToNext = useCallback(() => {
    setSelectedAnswer(null);
    setTimeLeft(QUESTION_TIME_LIMIT);

    setCurrentIndex((prevIndex) => {
      if (prevIndex < activeQuestionsList.length - 1) {
        return prevIndex + 1;
      } else {
        setGameState('ENDED');
        return prevIndex;
      }
    });
  }, [activeQuestionsList.length]);

  // Precise Core Clock Countdown Loop
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    if (selectedAnswer !== null) return; // Freeze countdown the second a choice is clicked

    // Intercept timeouts instantly to bypass re-rendering traps
    if (timeLeft <= 0) {
      advanceToNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(timer);
          return 0;
        }
        return +(prev - 0.1).toFixed(1);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [timeLeft, gameState, selectedAnswer, advanceToNext]);

  // Initialize a clean field matrix session
  const initializeSectorGame = (sectorName: string) => {
    setSelectedSector(sectorName);
    setCurrentIndex(0);
    setScore(0);
    setHasSurpassedPreviousRecord(false);
    setSelectedAnswer(null);
    setTimeLeft(QUESTION_TIME_LIMIT);
    setGameState('PLAYING');
  };

  // Evaluation trigger handles instant scoring updates and check balances
  const handleAnswerSubmit = (option: string) => {
    if (selectedAnswer !== null || !selectedSector) return;

    setSelectedAnswer(option);
    const correct = option === currentQuestion.answer;

    if (correct) {
      setScore((prevScore) => {
        const newScore = prevScore + 1;
        const currentRecord = sectorHighScores[selectedSector] || 0;
        
        // INSTANT NOTIFICATION ENGINE: Fires the exact second you pass your old benchmark
        if (currentRecord > 0 && newScore > currentRecord && !hasSurpassedPreviousRecord) {
          setHasSurpassedPreviousRecord(true);
        }

        if (newScore > currentRecord) {
          setSectorHighScores(prev => ({ ...prev, [selectedSector]: newScore }));
          localStorage.setItem(`high_score_${selectedSector.replace(/\s+/g, '_')}`, newScore.toString());
        }
        return newScore;
      });
    }

    // Give 1.2 seconds for the user to inspect the green/red feedback bounds, then route forward
    setTimeout(() => {
      advanceToNext();
    }, 1200);
  };

  // ACTION TRIGGER: Implements your requested Stop Quiz reset routine
  const handleStopQuizAction = () => {
    if (confirm("Are you sure you want to stop this diagnostic evaluation loop? Session progress will be deleted.")) {
      setSelectedSector(null);
      setHasSurpassedPreviousRecord(false);
      setGameState('SECTOR_SELECT');
    }
  };

  // UI Circular Progress Loop Fixed Math Constants
  const radius = 18;
  const strokeWidth = 3.5;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (timeLeft / QUESTION_TIME_LIMIT) * circumference;

  return (
    <Section sectionId={SectionId.Quiz} className="bg-slate-900 text-white min-h-[75vh] flex items-center py-16">
      <div className="max-w-4xl mx-auto w-full px-4">
        
        {/* BRAND HEADER CONTROL MODULE */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-orange-500 sm:text-4xl tracking-tight uppercase">
            Core Engineering Diagnostics
          </h2>
          <p className="mt-2 text-stone-400 text-sm md:text-base max-w-2xl mx-auto">
            Test technical systems, fluids, safety compliance structures, and thermodynamic vectors under strict timing boundaries.
          </p>
        </div>

        {/* SCREEN STATE 1: SECTOR SELECTION DASHBOARD GRID */}
        {gameState === 'SECTOR_SELECT' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.keys(quizSectors).map((sectorName, index) => {
              const recordScore = sectorHighScores[sectorName] || 0;
              return (
                <button
                  key={index}
                  onClick={() => initializeSectorGame(sectorName)}
                  className="bg-gray-800/50 hover:bg-gray-800 border border-gray-700/70 hover:border-orange-500 rounded-2xl p-5 text-left transition duration-200 group flex flex-col justify-between shadow-lg backdrop-blur-sm relative overflow-hidden"
                >
                  <div>
                    <h3 className="text-lg font-bold text-stone-100 group-hover:text-orange-400 transition mb-1">
                      {sectorName}
                    </h3>
                    <p className="text-xs text-stone-400 font-medium tracking-wide mb-4">
                      30 Advanced Technical Prompts
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-700/50 pt-3 mt-2 w-full text-xs">
                    <span className="text-stone-400">Record Score:</span>
                    <span className="font-mono bg-gray-950 px-2.5 py-1 rounded-md text-orange-400 font-bold border border-gray-800">
                      {recordScore} / 30
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* SCREEN STATE 2: ACTIVE HIGH-FIDELITY PLAYING LAYER */}
        {gameState === 'PLAYING' && currentQuestion && selectedSector && (
          <div className="bg-gray-800/50 rounded-2xl border border-gray-700 p-6 md:p-8 backdrop-blur-md shadow-xl relative overflow-hidden">
            
            {/* Live Score Header Panel & Stop Core Layout */}
            <div className="flex justify-between items-center mb-4 border-b border-gray-700/50 pb-4">
              <div className="flex flex-col">
                <span className="text-xs uppercase font-bold tracking-widest text-orange-500">
                  {selectedSector}
                </span>
                
                {/* INSTANT PERFORMANCE LIVE SCORE COMPONENT */}
                <span className="text-base font-bold text-green-400 mt-1 bg-green-500/10 px-2.5 py-0.5 rounded border border-green-500/20 self-start">
                  Live Score: {score} / {currentIndex}
                </span>
              </div>

              <div className="flex items-center gap-x-4">
                {/* THE STOP BUTTON COMPONENT */}
                <button
                  onClick={handleStopQuizAction}
                  className="px-3.5 py-1.5 bg-red-600/20 hover:bg-red-600 border border-red-500/30 text-red-400 hover:text-white text-xs font-bold rounded-lg uppercase tracking-wider transition duration-150 shadow-sm"
                >
                  ✕ Stop Quiz
                </button>

                {/* COUNTDOWN COUNTER */}
                <div className="relative flex items-center justify-center w-12 h-12 select-none">
                  <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 48 48">
                    <circle
                      className="text-gray-700/70"
                      strokeWidth={strokeWidth}
                      stroke="currentColor"
                      fill="transparent"
                      r={radius}
                      cx="24"
                      cy="24"
                    />
                    <circle
                      className={`${timeLeft <= 2.5 ? 'text-red-500' : 'text-orange-500'} transition-all duration-100 ease-linear`}
                      strokeWidth={strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r={radius}
                      cx="24"
                      cy="24"
                    />
                  </svg>
                  <span className="absolute text-xs font-mono font-bold text-stone-100 tracking-tighter">
                    {Math.ceil(timeLeft)}s
                  </span>
                </div>
              </div>
            </div>

            {/* LIVE RECORD-SURPASSED NOTIFICATION TOAST POP-UP */}
            {hasSurpassedPreviousRecord && (
              <div className="mb-5 p-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 text-sm rounded-xl font-bold text-center animate-pulse flex items-center justify-center gap-x-2 shadow-inner">
                🔥 New High Score Record Vector Achieved! You have cleared your old benchmark! 🏆
              </div>
            )}

            {/* Horizontal Segment Loader tracking element bar */}
            <div className="w-full h-1 bg-gray-700/60 rounded-full mb-6 overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / activeQuestionsList.length) * 100}%` }}
              />
            </div>

            {/* Question Text Frame */}
            <div className="mb-2 text-xs text-stone-400 tracking-wide">
              Evaluation Module {currentIndex + 1} of {activeQuestionsList.length}
            </div>
            <h3 className="text-lg md:text-xl font-medium text-stone-100 mb-6 leading-snug">
              {currentQuestion.question}
            </h3>

            {/* Grid Assessment Cluster Buttons Selection matrix */}
            <div className="grid grid-cols-1 gap-y-3">
              {currentQuestion.options.map((option, idx) => {
                let btnStyle = "border-gray-700 bg-gray-800/40 hover:bg-gray-700/50 text-stone-200";

                if (selectedAnswer !== null) {
                  if (option === currentQuestion.answer) {
                    btnStyle = "border-green-500 bg-green-500/20 text-green-300 font-bold";
                  } else if (selectedAnswer === option) {
                    btnStyle = "border-red-500 bg-red-500/20 text-red-300";
                  } else {
                    btnStyle = "border-gray-800 bg-gray-900/20 text-stone-500 opacity-40 line-through";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswerSubmit(option)}
                    className={`w-full text-left p-4 rounded-xl border text-sm md:text-base font-medium transition duration-200 flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {selectedAnswer !== null && option === currentQuestion.answer && (
                      <span className="text-green-400 font-bold text-xs uppercase bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">Passed</span>
                    )}
                    {selectedAnswer === option && option !== currentQuestion.answer && (
                      <span className="text-red-400 font-bold text-xs uppercase bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">Fault</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SCREEN STATE 3: REPORT SUMMARY METRIC SCORING VIEW */}
        {gameState === 'ENDED' && selectedSector && (
          <div className="bg-gray-800/60 rounded-2xl border border-gray-700 p-8 text-center backdrop-blur-md shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">{selectedSector} Sequence Complete</h3>
            <p className="text-stone-400 text-sm mb-6">Final technical competence evaluation parameters</p>
            
            <div className="inline-flex flex-col items-center justify-center p-6 bg-gray-900/60 rounded-xl border border-gray-700/60 mb-6 min-w-[220px]">
              <span className="text-5xl font-extrabold text-orange-500">{score} / 30</span>
              <span className="text-xs text-stone-400 uppercase font-bold mt-2 tracking-widest">Validated Inputs</span>
            </div>

            <div className="text-stone-300 text-sm max-w-sm mx-auto mb-8 font-medium">
              Current Vector Baseline Record: <strong className="text-orange-400 font-mono text-base ml-1">{sectorHighScores[selectedSector] || 0} / 30</strong>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button
                onClick={() => initializeSectorGame(selectedSector)}
                className="w-full sm:w-auto px-6 py-2.5 bg-orange-500 hover:bg-orange-600 font-bold text-white text-sm tracking-wide rounded-full transition active:scale-95 shadow-lg shadow-orange-500/15"
              >
                Re-Initialize Sequence
              </button>
              <button
                onClick={() => {
                  setSelectedSector(null);
                  setGameState('SECTOR_SELECT');
                }}
                className="w-full sm:w-auto px-6 py-2.5 bg-transparent hover:bg-white/5 border border-stone-500 hover:border-white font-medium text-stone-200 hover:text-white text-sm tracking-wide rounded-full transition active:scale-95"
              >
                Return to Sector Dashboard
              </button>
            </div>
          </div>
        )}

      </div>
    </Section>
  );
}