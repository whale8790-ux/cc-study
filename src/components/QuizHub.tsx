import React, { useState } from 'react';
import { Award, CheckCircle, XCircle, ChevronRight, RotateCcw, ShieldCheck, Trophy, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { KNOWLEDGE_QUIZ } from '../data';

export function QuizHub({ isDarkMode = true }: { isDarkMode?: boolean }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = KNOWLEDGE_QUIZ[currentIdx];

  const handleOptionSelect = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOpt(idx);
  };

  const handleAnswerSubmit = () => {
    if (selectedOpt === null || isSubmitted) return;
    
    if (selectedOpt === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < KNOWLEDGE_QUIZ.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const scorePercent = Math.round((score / KNOWLEDGE_QUIZ.length) * 100);

  return (
    <div 
      id="quiz-container-card"
      className={`rounded-xl p-6 shadow-xl relative overflow-hidden transition-all duration-300 border ${
        isDarkMode 
          ? 'bg-[#0F0F12] border-white/5 text-slate-200' 
          : 'bg-white border-slate-200 text-slate-700 shadow-sm'
      }`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-colors ${
        isDarkMode ? 'bg-indigo-500/5' : 'bg-indigo-500/10'
      }`}></div>

      {/* Header section */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b transition-colors ${
        isDarkMode ? 'border-white/5' : 'border-slate-200'
      }`}>
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded-lg shrink-0 border transition-colors ${
            isDarkMode 
              ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' 
              : 'bg-indigo-50 text-indigo-600 border-indigo-100'
          }`}>
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 id="quiz-heading" className={`font-bold text-base font-sans tracking-tight transition-colors ${
              isDarkMode ? 'text-slate-100' : 'text-slate-900'
            }`}>🎓 知识闯关与技能鉴别</h3>
            <p className={`text-xs font-sans mt-0.5 transition-colors ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>答完 5 道核心诊断题，解锁 Claude Code 专业开发者勋章</p>
          </div>
        </div>
        {!quizFinished && (
          <div className={`text-xs font-mono px-2.5 py-1 rounded-full animate-pulse self-start sm:self-center shrink-0 border transition-colors ${
            isDarkMode 
              ? 'bg-[#0D0D0F] text-slate-400 border-white/5' 
              : 'bg-slate-100 text-slate-600 border-slate-300'
          }`}>
            进展: {currentIdx + 1} / {KNOWLEDGE_QUIZ.length}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Progress Bar */}
            <div className={`h-1.5 rounded-full overflow-hidden border transition-all ${
              isDarkMode ? 'bg-[#0D0D0F] border-white/5' : 'bg-slate-100 border-slate-200'
            }`}>
              <div 
                className="bg-indigo-600 h-full transition-all duration-300"
                style={{ width: `${((currentIdx + (isSubmitted ? 1 : 0)) / KNOWLEDGE_QUIZ.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Text */}
            <div id="quiz-question-wrapper" className={`p-4 rounded-xl border transition-colors ${
              isDarkMode ? 'bg-[#0D0D0F]/40 border-white/5' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className={`font-bold text-xs font-mono uppercase tracking-wider block mb-2 transition-colors ${
                isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
              }`}>QUESTION {currentIdx + 1}</span>
              <p className={`text-sm leading-relaxed font-sans font-medium transition-colors ${
                isDarkMode ? 'text-slate-100' : 'text-slate-800'
              }`}>{currentQuestion.question}</p>
            </div>

            {/* Choices Options list */}
            <div id="quiz-options-list" className="space-y-2.5">
              {currentQuestion.options.map((opt, i) => {
                // Determine CSS styling based on state
                let optionStyle = isDarkMode
                  ? 'border-white/5 bg-[#0D0D0F] hover:bg-white/5 text-slate-300'
                  : 'border-slate-200 bg-[#FAFAFC] hover:bg-slate-100/70 text-slate-700';

                if (selectedOpt === i) {
                  optionStyle = isDarkMode
                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300 ring-1 ring-indigo-500/20'
                    : 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-500/25 font-semibold';
                }

                if (isSubmitted) {
                  if (i === currentQuestion.correctAnswerIndex) {
                    optionStyle = isDarkMode
                      ? 'border-emerald-500/60 bg-emerald-950/35 text-emerald-300 ring-1 ring-emerald-500/30 font-semibold'
                      : 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-400/20 font-semibold';
                  } else if (selectedOpt === i) {
                    optionStyle = isDarkMode
                      ? 'border-rose-500/60 bg-rose-950/25 text-rose-300 ring-1 ring-rose-500/30 opacity-80'
                      : 'border-rose-400 bg-rose-50 text-rose-700 ring-1 ring-rose-400/20 opacity-90';
                  } else {
                    optionStyle = isDarkMode
                      ? 'border-transparent bg-slate-950/20 text-slate-500 opacity-40 pointer-events-none'
                      : 'border-transparent bg-slate-100/40 text-slate-400 opacity-50 pointer-events-none';
                  }
                }

                return (
                  <button
                    id={`quiz-option-${i}`}
                    key={i}
                    type="button"
                    onClick={() => handleOptionSelect(i)}
                    disabled={isSubmitted}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all duration-200 flex items-start space-x-3 ${optionStyle}`}
                  >
                    <span className={`font-mono pt-0.5 font-bold uppercase select-none w-5 h-5 rounded flex items-center justify-center text-xs border transition-colors ${
                      isDarkMode 
                        ? 'text-slate-400 bg-white/5 border-white/10' 
                        : 'text-slate-500 bg-white border-slate-200 shadow-sm'
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                    {isSubmitted && i === currentQuestion.correctAnswerIndex && (
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 self-center" />
                    )}
                    {isSubmitted && selectedOpt === i && i !== currentQuestion.correctAnswerIndex && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0 self-center" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Interactive Feedback Panel */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border space-y-2 font-sans transition-colors ${
                    isDarkMode ? 'border-white/5 bg-[#0D0D0F]/80' : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {selectedOpt === currentQuestion.correctAnswerIndex ? (
                      <span className="text-emerald-500 font-bold text-xs flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" /> 回答正确！
                      </span>
                    ) : (
                      <span className="text-rose-500 font-bold text-xs flex items-center">
                        <XCircle className="w-4 h-4 mr-1" /> 回答错误
                      </span>
                    )}
                  </div>
                  <p className={`text-xs leading-relaxed transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    <span className="text-slate-500 font-semibold">详细透析：</span>
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Bar */}
            <div className="flex items-center justify-end space-x-3 pt-2">
              {!isSubmitted ? (
                <button
                  id="quiz-submit"
                  type="button"
                  onClick={handleAnswerSubmit}
                  disabled={selectedOpt === null}
                  className="px-5 py-2.5 rounded-xl text-xs bg-indigo-600 text-white font-bold hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 transition-colors cursor-pointer"
                >
                  提交答案
                </button>
              ) : (
                <button
                  id="quiz-next"
                  type="button"
                  onClick={handleNextQuestion}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-colors flex items-center space-x-1 cursor-pointer ${
                    isDarkMode 
                      ? 'bg-[#0D0D0F] hover:bg-white/5 text-slate-100 border-white/10' 
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
                  }`}
                >
                  <span>{currentIdx + 1 === KNOWLEDGE_QUIZ.length ? '查看最终评级' : '下一题'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-6"
          >
            {/* Cert Badge presentation */}
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl animate-pulse"></div>
              {score === KNOWLEDGE_QUIZ.length ? (
                <div className={`relative p-6 rounded-full border-2 text-indigo-400 inline-flex items-center justify-center transition-colors ${
                  isDarkMode ? 'bg-[#0D0D0F] border-indigo-500' : 'bg-indigo-50 border-indigo-500'
                }`}>
                  <Award className="w-16 h-16 animate-bounce text-indigo-500" />
                  <Sparkles className="w-6 h-6 absolute top-2 right-2 text-amber-500 animate-pulse" />
                </div>
              ) : (
                <div className={`relative p-6 rounded-full border-2 text-slate-400 inline-flex items-center justify-center transition-colors ${
                  isDarkMode ? 'bg-[#0D0D0F] border-white/10' : 'bg-slate-100 border-slate-300'
                }`}>
                  <ShieldCheck className="w-16 h-16" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4 id="quiz-result-title" className={`text-xl font-bold font-sans tracking-tight transition-colors ${
                isDarkMode ? 'text-slate-100' : 'text-slate-900'
              }`}>
                {score === KNOWLEDGE_QUIZ.length ? '👑 恭喜解锁：Claude Code 终极大师勋章' : '🌟 知识测试完成！'}
              </h4>
              <p className={`text-sm max-w-md mx-auto leading-relaxed transition-colors ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                你的最终成绩是 <span className="font-mono text-indigo-500 font-bold text-base px-1">{score} / {KNOWLEDGE_QUIZ.length}</span>（得分率 {scorePercent}%）。
                {score === KNOWLEDGE_QUIZ.length 
                  ? '你已经彻底理解了 Claude Code 的代理模型调用、上下文压实 `/compact` 机制和终端调试秘诀。你已经是一名合格的高效终端极客！' 
                  : '你的表现相当不错，但还有少数细节命令尚未完全吃透。推荐快速阅览左侧章节或重复测试以达成100%全满贯。'}
              </p>
            </div>

            {/* Mastery Certificate visual box */}
            {score === KNOWLEDGE_QUIZ.length && (
              <div className={`border p-4 rounded-xl max-w-sm mx-auto text-left space-y-2.5 transition-colors ${
                isDarkMode ? 'border-indigo-500/20 bg-indigo-950/20' : 'border-indigo-200 bg-indigo-50/50'
              }`}>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping"></div>
                  <span className="text-[10px] text-indigo-500 font-mono tracking-widest font-bold">DIGITAL BADGE</span>
                </div>
                <div className={`font-mono text-xs transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <div className={`flex justify-between border-b pb-1 transition-colors ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
                    <span className="text-slate-500">Holder ID:</span>
                    <span>whale.4655 (Guest Developer)</span>
                  </div>
                  <div className={`flex justify-between border-b pb-1 pt-1 transition-colors ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
                    <span className="text-slate-500">Issue Date:</span>
                    <span>2026-06-12</span>
                  </div>
                  <div className={`flex justify-between border-b pb-1 pt-1 transition-colors ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
                    <span className="text-slate-500">Status:</span>
                    <span className="text-indigo-500 font-bold">CERTIFIED COMMAND MASTER</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-center space-x-4 pt-4">
              <button
                id="quiz-restart-btn"
                type="button"
                onClick={handleRestartQuiz}
                className={`px-5 py-2.5 rounded-xl text-xs border font-bold transition-colors flex items-center space-x-1.5 cursor-pointer ${
                  isDarkMode 
                    ? 'bg-[#0D0D0F] hover:bg-white/5 text-slate-200 border-white/10' 
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重新挑战</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
