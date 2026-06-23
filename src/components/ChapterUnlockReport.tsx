import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, Sparkles, Trophy, Gift, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { Chapter } from '../types';

interface ChapterUnlockReportProps {
  chapter: Chapter;
  completedSections: string[];
  onSelectSection: (chapterId: string, sectionId: string) => void;
  isDarkMode?: boolean;
}

const CHAPTER_EASTER_EGGS: Record<string, { badge: string; icon: string; egg: string }> = {
  chapter_1: {
    badge: '🌌 智能代理探索先锋',
    icon: '🚀',
    egg: '【秘法彩蛋】Claude Code 绝不仅仅是一个文字处理器。其运行机制中植入了“多维度动态决策树”，它会感知你的宿主 CPU、操作系统路径及当前所在的 Git 状态分支，并且会悄悄把你的环境依赖作为最优先级的上下文环境进行自我对齐！',
  },
  chapter_2: {
    badge: '🛠️ 宿主筑基筑梦大师',
    icon: '⚡',
    egg: '【秘法彩蛋】遇到 ANTHROPIC_API_KEY 环境变量配置繁琐时，直接跑 `claude` 即可唤醒基于 RFC 7636 (PKCE) 标准的前端浏览器单点登录授权。它通过动态重定向本地 3000+ 端口接收加密令牌，无需手动复制凭证！',
  },
  chapter_3: {
    badge: '⚡ 极速降噪掌门人',
    icon: '🔮',
    egg: '【秘法彩蛋】当你觉得 Token 消耗过载，运行 `/compact` 绝非无情地清除记忆。Claude 会在后台默默拉起一个“超级压缩摘要子代理”，将复杂的长跑排错历程及关键修改快照，总结成高浓度的“记忆质子块”重新注入缓存，以此节省高达 70% 的续航账单！',
  },
  chapter_4: {
    badge: '🚀 自主代理终极行者',
    icon: '👑',
    egg: '【秘法彩蛋】恭喜您达成全部通关勋章！在正式的真实终端交互中，你可以尝试输入「为我的工程文件编写一个恶搞彩蛋，且仅当本地时间是星期五下午5点过后部署，并帮我自动写个脚本让它跑通编译」，看看 Agent 能够如何自主编排完美闭环。',
  },
};

export function ChapterUnlockReport({ chapter, completedSections, onSelectSection, isDarkMode = true }: ChapterUnlockReportProps) {
  const totalSections = chapter.sections.length;
  const completedInChap = chapter.sections.filter((s) => completedSections.includes(s.id)).length;
  const isCompleted = completedInChap === totalSections;
  const percentage = totalSections > 0 ? Math.round((completedInChap / totalSections) * 100) : 0;

  const infoEgg = CHAPTER_EASTER_EGGS[chapter.id] || {
    badge: '🌟 章节探索尊师',
    icon: '⭐',
    egg: '您已完美完成了本章的所有核心实战任务，去其他的领域一展宏图吧！',
  };

  return (
    <div 
      id={`unlock-report-card-${chapter.id}`}
      className={`mt-3.5 p-3.5 rounded-2xl border transition-all duration-300 relative overflow-hidden text-xs ${
        isDarkMode 
          ? 'bg-[#0F0F12]/80 border-white/5' 
          : 'bg-white border-slate-200/80 shadow-sm shadow-slate-100/50'
      }`}
    >
      {/* Dynamic Background Gradients */}
      {isCompleted ? (
        <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl pointer-events-none animate-pulse"></div>
      ) : (
        <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-white/[0.02] rounded-full blur-xl pointer-events-none"></div>
      )}

      {/* Header section */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1.5 text-slate-400">
          {isCompleted ? (
            <Unlock className="w-3.5 h-3.5 text-indigo-400 animate-bounce" />
          ) : (
            <Lock className="w-3.5 h-3.5 text-slate-500" />
          )}
          <span className={`font-sans font-bold tracking-tight text-[11px] ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>
            {isCompleted ? '🎉 章节任务全部通关' : '🔑 章节解锁度报告'}
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-500">
          {completedInChap}/{totalSections} 课
        </span>
      </div>

      {/* Progress line indicator */}
      <div className={`w-full h-1 rounded-full overflow-hidden mb-3 ${isDarkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
        <div 
          className={`h-full transition-all duration-500 ease-in-out ${isCompleted ? 'bg-gradient-to-r from-indigo-500 to-emerald-500' : 'bg-indigo-600'}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <AnimatePresence mode="wait">
        {isCompleted ? (
          <motion.div
            key="chapter-completed"
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -5 }}
            className="space-y-2.5"
          >
            {/* Shimmering Badge */}
            <div className={`flex items-center space-x-2 border rounded-xl p-2.5 ${
              isDarkMode ? 'bg-indigo-500/10 border-indigo-500/20' : 'bg-indigo-100/50 border-indigo-200/50'
            }`}>
              <span className="text-xl shrink-0 select-none animate-pulse">{infoEgg.icon}</span>
              <div>
                <div className="text-[10px] text-indigo-600 font-mono tracking-widest font-black">GET ACHIEVEMENT</div>
                <h4 className={`font-bold text-[11px] leading-tight flex items-center gap-1 ${isDarkMode ? 'text-white' : 'text-indigo-950'}`}>
                  <span>{infoEgg.badge}</span>
                  <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400/20 animate-pulse" />
                </h4>
              </div>
            </div>

            {/* Secret Easter Egg Hint */}
            <div className={`p-2 border rounded-xl leading-relaxed text-[11px] select-text collapse-words ${
              isDarkMode 
                ? 'bg-[#0D0D10]/50 border-white/5 text-slate-400' 
                : 'bg-emerald-50/50 border-emerald-200 text-slate-600'
            }`}>
              <span className="text-emerald-500 font-bold flex items-center space-x-1 gap-1 mb-1">
                <Gift className="w-3 h-3 shrink-0" />
                <span>极客隐藏彩蛋</span>
              </span>
              <p className={`font-sans leading-relaxed text-[10.5px] ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {infoEgg.egg}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="chapter-incomplete"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`text-[11px] font-sans space-y-2 ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}
          >
            <p className="leading-snug">
              本章节还剩 <strong className="text-indigo-400 font-mono">{totalSections - completedInChap}</strong> 个主线任务未学完。请勾选右侧「已学完」来完成充能，彻底唤醒章节极客彩蛋并收集成就！
            </p>
            
            {/* Find incomplete section and guide user to click */}
            {chapter.sections.map((sec) => {
              const isSecCompleted = completedSections.includes(sec.id);
              if (!isSecCompleted) {
                return (
                  <button
                    key={sec.id}
                    id={`guide-incomplete-${sec.id}`}
                    type="button"
                    onClick={() => onSelectSection(chapter.id, sec.id)}
                    className={`w-full text-left p-1.5 px-2 border rounded-lg text-[10px] transition-all flex items-center justify-between ${
                      isDarkMode 
                        ? 'bg-white/[0.02] hover:bg-white/5 border-white/5 hover:border-white/10 text-indigo-300' 
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200/60 text-indigo-700'
                    }`}
                  >
                    <span className="truncate max-w-[150px]">🚀 下一步任务：{sec.title}</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </button>
                );
              }
              return null;
            }).find(Boolean)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
