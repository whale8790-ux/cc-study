import React, { useState } from 'react';
import { BookOpen, Terminal, ArrowRight, Code, Copy, HelpCircle, Command, Sparkles, Book, FileCode, CheckCircle2, ChevronRight, Award, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TUTORIAL_CHAPTERS, CLI_COMMAND_LIST, KEYBOARD_SHORTCUTS, SCENARIO_PRESETS } from './data';
import { TerminalSimulator } from './components/TerminalSimulator';
import { QuizHub } from './components/QuizHub';
import { ChapterUnlockReport } from './components/ChapterUnlockReport';

function ChapterCircularProgress({ percentage, isDarkMode = true }: { percentage: number; isDarkMode?: boolean }) {
  const radius = 13.5;
  const strokeDasharray = 2 * Math.PI * radius;
  const strokeDashoffset = strokeDasharray - (percentage / 100) * strokeDasharray;

  return (
    <div id={`chapter-progress-ring-${percentage}`} className="relative flex items-center justify-center shrink-0 w-9 h-9 select-none" title={`章节完成度: ${percentage}%`}>
      <svg className="w-9 h-9 transform -rotate-90">
        <circle
          className={isDarkMode ? "text-white/[0.08]" : "text-[#E6E8F0]"}
          strokeWidth="2.8"
          stroke="currentColor"
          fill={isDarkMode ? "rgba(13, 13, 15, 0.65)" : "rgba(255, 255, 255, 0.9)"}
          r={radius}
          cx="18"
          cy="18"
        />
        <circle
          className={`${
            percentage === 100 
              ? 'text-emerald-500' 
              : isDarkMode ? 'text-indigo-500' : 'text-indigo-700'
          } transition-all duration-500 ease-in-out`}
          strokeWidth="2.8"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx="18"
          cy="18"
        />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-[8.5px] font-sans font-extrabold tracking-tighter select-none transition-colors ${
        percentage === 100 
          ? isDarkMode ? 'text-emerald-400 text-xs' : 'text-emerald-600 text-[11px]' 
          : isDarkMode ? 'text-indigo-300' : 'text-indigo-800'
      }`}>
        {percentage === 100 ? '✓' : `${percentage}%`}
      </span>
    </div>
  );
}

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState('chapter_1');
  const [activeTab, setActiveTab] = useState<'lessons' | 'quiz' | 'cheatsheet'>('lessons');
  const [activeSectionId, setActiveSectionId] = useState('s01');
  const [activePresetId, setActivePresetId] = useState<string | undefined>(undefined);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('claude_code_theme_mode');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const updated = !prev;
      try {
        localStorage.setItem('claude_code_theme_mode', updated ? 'dark' : 'light');
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const [completedSections, setCompletedSections] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('claude_code_completed_sections');
      return saved ? JSON.parse(saved) : ['s01'];
    } catch {
      return ['s01'];
    }
  });

  const activeChapter = TUTORIAL_CHAPTERS.find((c) => c.id === activeChapterId) || TUTORIAL_CHAPTERS[0];
  const activeSection = activeChapter.sections.find((s) => s.id === activeSectionId) || activeChapter.sections[0];

  const handleCopyCmd = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const selectSection = (chapterId: string, sectionId: string) => {
    setActiveTab('lessons');
    setActiveChapterId(chapterId);
    setActiveSectionId(sectionId);
  };

  const toggleSectionCompleted = (sectionId: string) => {
    setCompletedSections((prev) => {
      const isCompleted = prev.includes(sectionId);
      const updated = isCompleted
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId];
      try {
        localStorage.setItem('claude_code_completed_sections', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const triggerScenario = (presetId: string) => {
    setActivePresetId(presetId);
    setIsTerminalOpen(true);
  };

  return (
    <div id="tutorial-workspace" className={`min-h-screen flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200 antialiased transition-colors duration-300 ${isDarkMode ? 'bg-[#0D0D0F] text-slate-300' : 'bg-[#F4F5F8] text-slate-700'}`}>
      {/* Upper Navigation Banner */}
      <header id="tutorial-navbar" className={`border-b sticky top-0 z-50 px-4 py-3 sm:px-6 sm:py-4 backdrop-blur-xl transition-all duration-300 ${isDarkMode ? 'border-white/5 bg-[#0F0F12]/90' : 'border-slate-200/80 bg-white/90 shadow-sm'}`}>
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1536px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5 w-full md:w-auto">
            <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/15 ring-1 ring-indigo-400/20 text-white shrink-0">
              <Terminal className="w-5.5 h-5.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                <h1 id="app-main-title" className={`font-extrabold text-base sm:text-lg tracking-tight font-sans truncate transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Claude Code <span className="text-slate-500 font-normal">交互式实战训练营</span></h1>
                <span className={`text-[9px] sm:text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 transition-all duration-300 ${isDarkMode ? 'bg-white/5 text-indigo-400 border-white/10' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>BETA / 中文社区版</span>
              </div>
              <p className={`text-[11px] sm:text-xs font-sans mt-0.5 hidden sm:block transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Anthropic 官方终端智能体命令行工具（Claude Code）高保真实战体验学习平台</p>
            </div>
          </div>
 
          {/* Module Navigation Tabs & Theme Toggle */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0">
            <div className={`flex items-center space-x-1 p-1 rounded-xl border transition-colors duration-300 ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
              <button
                id="tab-lessons"
                type="button"
                onClick={() => setActiveTab('lessons')}
                className={`px-3 py-1.5 sm:px-4 rounded-lg text-xs font-semibold font-sans transition-all flex items-center space-x-1.5 shrink-0 whitespace-nowrap ${
                  activeTab === 'lessons'
                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-600/10'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                <Book className="w-3.5 h-3.5" />
                <span>核心通关课程</span>
              </button>
              <button
                id="tab-quiz"
                type="button"
                onClick={() => setActiveTab('quiz')}
                className={`px-3 py-1.5 sm:px-4 rounded-lg text-xs font-semibold font-sans transition-all flex items-center space-x-1.5 shrink-0 whitespace-nowrap ${
                  activeTab === 'quiz'
                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-600/10'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>知识评测闯关</span>
              </button>
              <button
                id="tab-cheatsheet"
                type="button"
                onClick={() => setActiveTab('cheatsheet')}
                className={`px-3 py-1.5 sm:px-4 rounded-lg text-xs font-semibold font-sans transition-all flex items-center space-x-1.5 shrink-0 whitespace-nowrap ${
                  activeTab === 'cheatsheet'
                    ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-600/10'
                    : isDarkMode
                      ? 'text-slate-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                <Command className="w-3.5 h-3.5" />
                <span>指令速查面板</span>
              </button>
            </div>

            {/* Smooth Theme Mode Switcher */}
            <button
              id="theme-mode-toggle"
              type="button"
              onClick={handleToggleTheme}
              className={`p-2 rounded-xl border transition-all duration-300 flex items-center justify-center shrink-0 active:scale-90 ${
                isDarkMode 
                  ? 'bg-white/5 hover:bg-white/10 border-white/5 text-amber-400 hover:text-amber-400' 
                  : 'bg-white hover:bg-slate-50 border-slate-200 text-zinc-600 hover:text-indigo-700 shadow-sm'
              }`}
              title={isDarkMode ? "切换到：浅色模式" : "切换到：深色模式"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isDarkMode ? 'dark' : 'light'}
                  initial={{ rotate: -60, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 60, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid View */}
      <main id="workspace-grid" className="flex-1 max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1536px] w-full mx-auto p-4 lg:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 h-full pb-24 lg:pb-6">
        {/* Left Side: Index Sidebar Outline (Cols: 3 on xl, hidden underneath) */}
        <aside id="workspace-sidebar" className="hidden xl:block xl:col-span-3 space-y-5">
          <div className={`border rounded-2xl p-4 space-y-4 transition-all duration-300 ${isDarkMode ? 'bg-[#0F0F12]/60 border-white/5' : 'bg-white border-slate-200 shadow-sm shadow-slate-100/50'}`}>
            <h2 className={`text-xs uppercase font-bold tracking-widest font-mono px-1 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>课程目录及主线任务</h2>
            
            <div className="space-y-4">
              {TUTORIAL_CHAPTERS.map((chap) => {
                const completedInChap = chap.sections.filter((s) => completedSections.includes(s.id)).length;
                const percentage = chap.sections.length > 0 ? Math.round((completedInChap / chap.sections.length) * 100) : 0;

                return (
                  <div key={chap.id} className="space-y-1.5">
                    <div className={`px-2 py-1 select-none text-xs font-sans font-bold flex items-center justify-between border-b md:border-b-0 gap-2 transition-colors ${isDarkMode ? 'text-slate-400 border-white/5' : 'text-slate-600 border-slate-100'}`}>
                      <span className="line-clamp-1">{chap.title}</span>
                      <ChapterCircularProgress percentage={percentage} isDarkMode={isDarkMode} />
                    </div>

                    <div className="space-y-1 pl-1">
                      {chap.sections.map((sec) => {
                        const isSelected = activeSectionId === sec.id && activeTab === 'lessons';
                        const isSecCompleted = completedSections.includes(sec.id);
                        return (
                          <button
                            id={`sidebar-sec-${sec.id}`}
                            key={sec.id}
                            type="button"
                            onClick={() => selectSection(chap.id, sec.id)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-sans transition-all flex items-start space-x-2 border ${
                              isSelected
                                ? isDarkMode
                                  ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25'
                                  : 'bg-indigo-50 text-indigo-700 border-indigo-200/60 font-semibold'
                                : isDarkMode
                                  ? 'text-slate-300 hover:text-white hover:bg-white/5 border-transparent'
                                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-transparent'
                            }`}
                          >
                            {isSecCompleted ? (
                              <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-500" />
                            ) : (
                              <FileCode className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`} />
                            )}
                            <span className="line-clamp-2 leading-relaxed">{sec.title}</span>
                          </button>
                        );
                      })}
                    </div>

                    <ChapterUnlockReport
                      chapter={chap}
                      completedSections={completedSections}
                      onSelectSection={selectSection}
                      isDarkMode={isDarkMode}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Shortcuts info widget */}
          <div className={`border p-4 rounded-2xl space-y-3 transition-colors duration-300 ${isDarkMode ? 'bg-[#0F0F12]/30 border-white/5' : 'bg-white border-slate-200 shadow-sm shadow-slate-100/50'}`}>
            <div className="flex items-center space-x-2">
              <Command className="w-4 h-4 text-indigo-500" />
              <h3 className={`text-xs uppercase font-extrabold tracking-wider font-sans transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>终端极客常用快捷键</h3>
            </div>
            <div className="space-y-2">
              {KEYBOARD_SHORTCUTS.slice(0, 3).map((sc, index) => (
                <div key={index} className={`flex justify-between items-start text-[11px] font-sans pb-1.5 border-b transition-colors ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
                  <span className={`font-mono border px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${isDarkMode ? 'bg-[#0D0D0F] text-indigo-400 border-white/10' : 'bg-slate-50 text-indigo-700 border-slate-200'}`}>
                    {sc.key}
                  </span>
                  <span className={`text-right max-w-[140px] leading-snug transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{sc.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Pane: Active Learning Details (Cols: 5 on xl, 7 on lg) */}
        <section id="workspace-center-reader" className="col-span-1 lg:col-span-7 xl:col-span-5 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'lessons' ? (
              <motion.div
                key={activeSection.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="space-y-6"
              >
                {/* Upper card lesson metadata */}
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2 text-indigo-500 dark:text-indigo-400 text-[10px] font-mono tracking-widest uppercase font-bold">
                    <span>{activeChapter.title.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, "")}</span>
                    <span>/</span>
                    <span>SECTION {activeSection.id}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h2 id="lesson-section-title" className={`text-2xl font-black font-sans tracking-tight leading-tight transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {activeSection.title}
                    </h2>
                    <button
                      id={`complete-toggle-btn-${activeSection.id}`}
                      type="button"
                      onClick={() => toggleSectionCompleted(activeSection.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold font-sans transition-all flex items-center space-x-1.5 shrink-0 border select-none ${
                        completedSections.includes(activeSection.id)
                          ? isDarkMode
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : isDarkMode
                            ? 'bg-white/5 text-slate-400 border-white/5 hover:border-white/10 hover:text-white'
                            : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200 hover:text-slate-900'
                      }`}
                    >
                      <CheckCircle2 className={`w-3.5 h-3.5 ${completedSections.includes(activeSection.id) ? 'text-emerald-400' : 'text-slate-500'}`} />
                      <span>{completedSections.includes(activeSection.id) ? '已学完 ✓' : '标记为已学'}</span>
                    </button>
                  </div>
                  <p className={`text-xs leading-relaxed font-sans select-none transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    主线学习：深入阅读下方原理与操作，并在右侧模拟器一探究竟。
                  </p>
                </div>

                {/* Paragraph Content Blocks */}
                <div id="lesson-paragraphs-wrapper" className={`space-y-4 text-sm leading-relaxed font-sans transition-colors duration-300 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {activeSection.content.map((p, idx) => (
                    <p key={idx} className="font-normal">{p}</p>
                  ))}
                </div>

                {/* Optional interactive code block */}
                {activeSection.codeSnippet && (
                  <div className={`border rounded-xl overflow-hidden font-mono text-[11px] shadow-lg transition-colors duration-300 ${isDarkMode ? 'bg-[#0D0D0F] border-white/5' : 'bg-[#18181A] border-slate-200'}`}>
                    <div className={`px-3.5 py-2 border-b flex items-center justify-between transition-colors ${isDarkMode ? 'bg-[#0F0F12] border-white/5 text-slate-400' : 'bg-[#121214] border-white/[0.04] text-slate-400'}`}>
                      <span className="text-[10px] uppercase font-black tracking-wider">{activeSection.codeSnippet.title || '代码范例'}</span>
                      <button
                        id={`copy-snippet-btn-${activeSection.id}`}
                        type="button"
                        onClick={() => handleCopyCmd(activeSection.codeSnippet!.code, activeSection.id)}
                        className="p-1 px-2 rounded hover:bg-white/5 text-[10px] text-slate-400 hover:text-indigo-400 flex items-center space-x-1 transition-all"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedId === activeSection.id ? '已复制✓' : '复制代码'}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-slate-300 leading-relaxed overflow-x-auto whitespace-pre select-text bg-[#0D0D0F]/50">
                      {activeSection.codeSnippet.code}
                    </pre>
                  </div>
                )}

                {/* Lesson tips highlighted card */}
                {activeSection.tips && activeSection.tips.length > 0 && (
                  <div className={`p-4 rounded-2xl space-y-2 relative overflow-hidden border transition-all duration-300 ${isDarkMode ? 'bg-indigo-500/[0.02] border-indigo-500/15' : 'bg-indigo-600/[0.03] bg-indigo-50/20 border-indigo-200 shadow-sm shadow-indigo-100/10'}`}>
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                    <div className="flex items-center space-x-2 text-indigo-500 dark:text-indigo-400 font-bold text-xs font-sans">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>高频避坑与极客秘笈 TIPS</span>
                    </div>
                    <div className="space-y-1.5 pl-0.5">
                      {activeSection.tips.map((tip, idx) => (
                        <p key={idx} className={`text-xs leading-relaxed font-sans transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{tip}</p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Live preset scenario buttons section (Interactive call to action) */}
                <div className={`border-t pt-6 space-y-4 transition-colors duration-300 ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`}>
                  <div className="flex items-center space-x-2 text-slate-400 select-none">
                    <Terminal className="w-4.5 h-4.5 text-indigo-500" />
                    <h3 className={`text-xs uppercase font-black tracking-widest font-sans transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-800'}`}>本地智能体终端一键演练</h3>
                  </div>
                  <p className={`text-xs leading-relaxed font-sans transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    想立刻领略智能体在你的终端中进行查找、写入、并重跑编译错误的视觉震撼吗？在下方选定场景，右侧的终端将全自动流式模拟完整的高级 Agent 闭环开发轨迹！
                  </p>

                  <div id="preset-scenarios-stack" className="space-y-3">
                    {SCENARIO_PRESETS.map((preset) => (
                      <button
                        id={`scenario-preset-btn-${preset.id}`}
                        key={preset.id}
                        type="button"
                        onClick={() => triggerScenario(preset.id)}
                        className={`w-full text-left p-4.5 rounded-2xl border transition-all duration-300 group relative overflow-hidden ${
                          isDarkMode
                            ? 'border-white/5 bg-[#0F0F12]/30 hover:border-indigo-500/30 hover:bg-indigo-500/[0.01]'
                            : 'border-slate-200 bg-white hover:border-indigo-500/30 hover:bg-indigo-50/10 shadow-sm hover:shadow-md hover:shadow-slate-100/50'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1.5">
                              <span className={`font-bold text-sm group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors font-sans ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{preset.title}</span>
                              <span className={`text-[9px] px-1 py-0.5 rounded border transition-all duration-300 ${isDarkMode ? 'bg-[#0D0D0F] text-slate-500 border-white/5' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>SCENARIO</span>
                            </div>
                            <p className={`text-xs line-clamp-2 leading-relaxed font-sans transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{preset.description}</p>
                          </div>
                          <div className={`p-1 px-2.5 rounded-lg border group-hover:bg-indigo-600 group-hover:text-white transition-all font-sans text-[10px] font-bold flex items-center space-x-1 transition-colors duration-300 ${isDarkMode ? 'bg-[#0F0F12] border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                            <span>启动演练</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : activeTab === 'quiz' ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <QuizHub isDarkMode={isDarkMode} />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 font-sans"
              >
                {/* Cheat sheet table directories */}
                <div className="space-y-2">
                  <h2 className={`text-2xl font-black tracking-tight transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>✦ CLI Slash 交互核心命令大全 ✦</h2>
                  <p className={`text-xs leading-relaxed transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    在 Claude Code 的提问输入框中，键入 `/` 开头的指令，可以精准控制上下文深度、管理安全授权并大幅压缩 Token 账单资费。
                  </p>
                </div>

                <div id="cheatsheet-table-wrapper" className={`border rounded-2xl overflow-hidden transition-all duration-305 ${isDarkMode ? 'border-white/5 bg-[#0F0F12]/30' : 'border-slate-200 bg-white shadow-sm shadow-slate-100/50'}`}>
                  <div className={`grid grid-cols-12 p-3 text-xs font-bold border-b select-none transition-colors duration-300 ${isDarkMode ? 'bg-[#0F0F12]/80 text-slate-400 border-white/5' : 'bg-slate-50 text-slate-500 border-slate-200'}`}>
                    <span className="col-span-3">核心指令</span>
                    <span className="col-span-6">功能场景分解</span>
                    <span className="col-span-3 text-right">示例写法</span>
                  </div>
                  <div className={`divide-y transition-colors duration-300 ${isDarkMode ? 'divide-white/5' : 'divide-slate-100'}`}>
                    {CLI_COMMAND_LIST.map((cmd) => (
                      <div key={cmd.name} className={`grid grid-cols-12 p-3.5 text-xs items-center transition-all ${isDarkMode ? 'hover:bg-white/[0.02]' : 'hover:bg-slate-50'}`}>
                        <span className={`col-span-3 font-mono font-black text-sm leading-none ${isDarkMode ? 'text-indigo-400' : 'text-indigo-700'}`}>{cmd.name}</span>
                        <span className={`col-span-6 text-xs leading-normal pr-4 transition-colors duration-300 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{cmd.desc}</span>
                        <div className="col-span-3 text-right">
                          <button
                            id={`copy-cheatsheet-cmd-${cmd.name.replace('/', '')}`}
                            type="button"
                            onClick={() => handleCopyCmd(cmd.example, cmd.name)}
                            className={`font-mono border inline-flex items-center space-x-1.5 text-[11px] p-1.5 px-3 rounded transition-all transition-colors duration-300 ${
                              isDarkMode 
                                ? 'bg-[#0D0D0F] hover:bg-white/5 text-slate-400 hover:text-indigo-300 border-white/10' 
                                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-indigo-700 border-slate-200/80'
                            }`}
                          >
                            <span>{cmd.example}</span>
                            <Copy className="w-3 h-3 text-slate-500" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional tips section client context */}
                <div className={`p-5 rounded-2xl border transition-colors duration-300 ${isDarkMode ? 'bg-[#0F0F12]/40 border-white/5' : 'bg-white border-slate-200 shadow-sm shadow-slate-100/50'}`}>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <BookOpen className="w-4.5 h-4.5 text-indigo-500" />
                    <h3 className={`font-bold text-sm transition-colors ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>最佳安全规范实践</h3>
                  </div>
                  <div className={`space-y-2 text-xs leading-relaxed font-sans mt-3 transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>
                      <p><strong className={isDarkMode ? 'text-slate-300' : 'text-slate-800'}>谨慎对待 Bash 执行权限</strong>：默认情况下 Claude 在运行敏感 shell 时必然会主动向你发起提示确认（[y/N]）。建议在生产工程中始终核对脚本，避免无感静默执行第三方不可逆改写。</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0"></div>
                      <p><strong className={isDarkMode ? 'text-slate-300' : 'text-slate-800'}>缓存与账单节制</strong>：由于内置了 Anthropic 深度思考推理，当遭遇极为复杂的单元测试长修复循环时，请积极跑 `/compact` 减负；完成开发后可打 `/exit` 主动切断网络，保持良好下盘习惯。</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
 
        {/* Right Side: Sticky Terminal Playground Simulator (Cols: 4 on xl, 5 on lg) */}
        <section id="workspace-right-terminal" className="hidden lg:block lg:col-span-5 xl:col-span-4 h-fit lg:sticky lg:top-24">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-slate-400">
                <Terminal className="w-4 h-4 text-indigo-500" />
                <h2 className={`text-xs font-bold uppercase tracking-widest font-mono transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>WORKSPACE TERMINAL SIMULATOR</h2>
              </div>
              <p className="text-[10px] text-slate-500">Interactive live</p>
            </div>
            
            <TerminalSimulator 
              activePresetId={activePresetId}
              onClearPreset={() => setActivePresetId(undefined)}
              isDarkMode={isDarkMode}
            />
          </div>
        </section>
      </main>

      {/* Sleek Minimal Clean Footer */}
      <footer id="workspace-footer" className={`border-t py-6 px-6 mt-12 transition-colors duration-300 ${isDarkMode ? 'border-white/5 bg-[#0F0F12]' : 'border-slate-200 bg-white'}`}>
        <div className="max-w-7xl xl:max-w-[1360px] 2xl:max-w-[1536px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          <span>© 2026 Claude Code Interactive Learn. Powered by AI Studio Build.</span>
          <div className="flex items-center space-x-4">
            <span>设计语言：瑞士现代主义 × 极客终端</span>
            <span>语言：中文 (Simplified Chinese)</span>
          </div>
        </div>
      </footer>

      {/* Mobile Drawer: Chapters Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 xl:hidden"
            />
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed inset-y-0 left-0 w-80 max-w-[85vw] p-5 z-50 overflow-y-auto xl:hidden shadow-2xl flex flex-col border-r transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0A0C] border-white/10' : 'bg-white border-slate-200 text-slate-700'}`}
            >
              <div className={`flex items-center justify-between pb-4 border-b mb-4 shrink-0 transition-colors ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  <h3 className={`font-bold text-sm transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>课程大纲及主线</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(false)}
                  className={`p-1.5 rounded-lg text-slate-400 hover:text-red-500 transition-colors ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
                >
                  ✕
                </button>
              </div>
              
              <div className="flex-1 space-y-6">
                {TUTORIAL_CHAPTERS.map((chap) => {
                  const completedInChap = chap.sections.filter((s) => completedSections.includes(s.id)).length;
                  const percentage = chap.sections.length > 0 ? Math.round((completedInChap / chap.sections.length) * 100) : 0;

                  return (
                    <div key={chap.id} className="space-y-2">
                      <div className={`px-2 py-1 select-none text-xs font-sans font-bold flex items-center justify-between border-b gap-2 transition-colors ${isDarkMode ? 'text-slate-400 border-white/5' : 'text-slate-600 border-slate-100'}`}>
                        <span className="line-clamp-1">{chap.title}</span>
                        <ChapterCircularProgress percentage={percentage} isDarkMode={isDarkMode} />
                      </div>

                      <div className="space-y-1 pl-1">
                        {chap.sections.map((sec) => {
                          const isSelected = activeSectionId === sec.id && activeTab === 'lessons';
                          const isSecCompleted = completedSections.includes(sec.id);
                          return (
                            <button
                              id={`mobile-sidebar-sec-${sec.id}`}
                              key={sec.id}
                              type="button"
                              onClick={() => {
                                selectSection(chap.id, sec.id);
                                setIsSidebarOpen(false);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-sans transition-all flex items-start space-x-2 border transition-colors ${
                                isSelected
                                  ? isDarkMode
                                    ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25'
                                    : 'bg-indigo-50 text-indigo-700 border-indigo-200/60 font-semibold'
                                  : isDarkMode
                                    ? 'text-slate-300 hover:text-white hover:bg-white/5 border-transparent'
                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200 border-transparent'
                              }`}
                            >
                              {isSecCompleted ? (
                                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-500" />
                              ) : (
                                <FileCode className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${isSelected ? 'text-indigo-400' : 'text-slate-400'}`} />
                              )}
                              <span className="line-clamp-2 leading-relaxed">{sec.title}</span>
                            </button>
                          );
                        })}
                      </div>

                      <ChapterUnlockReport
                        chapter={chap}
                        completedSections={completedSections}
                        onSelectSection={(cId, sId) => {
                          selectSection(cId, sId);
                          setIsSidebarOpen(false);
                        }}
                        isDarkMode={isDarkMode}
                      />
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Drawer: Terminal Simulator */}
      <AnimatePresence>
        {isTerminalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTerminalOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 xl:hidden"
            />
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed inset-y-0 right-0 w-96 max-w-[95vw] sm:max-w-[90vw] p-4 sm:p-5 z-50 xl:hidden shadow-2xl flex flex-col h-full overflow-hidden border-l transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0A0C] border-white/10' : 'bg-[#121214] border-slate-700'}`}
            >
              <div className={`flex items-center justify-between pb-4 border-b mb-4 shrink-0 transition-colors ${isDarkMode ? 'border-white/5' : 'border-white/[0.05]'}`}>
                <div className="flex items-center space-x-2">
                  <Terminal className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-extrabold text-white text-sm">模拟命令行终端</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTerminalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                <TerminalSimulator 
                  activePresetId={activePresetId}
                  onClearPreset={() => setActivePresetId(undefined)}
                  isDarkMode={isDarkMode}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile/iPad Responsive Floating Action Bottom Dock */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 xl:hidden z-45 flex items-center justify-between gap-3 p-2.5 rounded-2xl w-[90%] max-w-sm shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 ${isDarkMode ? 'bg-[#111115]/95 border border-white/10' : 'bg-white/95 border border-slate-200 shadow-md shadow-slate-200/20'}`}>
        <button
          id="mobile-toggle-sidebar"
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all border outline-none active:scale-95 ${
            isDarkMode 
              ? 'bg-[#1D1D26] hover:bg-[#252530] border-white/5 text-slate-200 shadow-sm' 
              : 'bg-slate-100 hover:bg-slate-200 border-slate-200/80 text-slate-700 shadow-sm'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
          <span>📚 大纲 ({TUTORIAL_CHAPTERS.length}章)</span>
        </button>
        <button
          id="mobile-toggle-terminal"
          type="button"
          onClick={() => setIsTerminalOpen(true)}
          className="flex-1 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-600 rounded-xl text-xs font-bold text-white flex items-center justify-center space-x-1.5 transition-all shadow-lg shadow-indigo-600/20 active:scale-95 outline-none"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>📟 终端沙盒</span>
        </button>
      </div>
    </div>
  );
}

