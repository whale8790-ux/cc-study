import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Play, Sparkles, RefreshCw, Layers, Sliders, ChevronRight, CornerDownLeft, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TerminalMessage } from '../types';
import { CLI_COMMAND_LIST, SCENARIO_PRESETS } from '../data';

interface TerminalSimulatorProps {
  onCommandTriggered?: (command: string) => void;
  activePresetId?: string;
  onClearPreset?: () => void;
  isDarkMode?: boolean;
}

export function TerminalSimulator({ onCommandTriggered, activePresetId, onClearPreset, isDarkMode = true }: TerminalSimulatorProps) {
  const [inputText, setInputText] = useState('');
  const [history, setHistory] = useState<TerminalMessage[]>([
    {
      id: 'init_1',
      type: 'system',
      content: 'Initializing Claude Code dev environment agent...',
      timestamp: new Date().toLocaleTimeString(),
    },
    {
      id: 'init_2',
      type: 'output',
      content: 'Claude Code (v0.1.2-beta)\nConnecting to Local Workspace ~/project-workspace...\nLogged in as whale.4655@gmail.com\n\n键入 /help 调出核心指令集，或输入你想让 AI 代理全自动解决的研发任务。',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Execute active preset scenarios
  useEffect(() => {
    if (activePresetId) {
      runPresetFlow(activePresetId);
    }
  }, [activePresetId]);

  const addLog = (type: TerminalMessage['type'], content: string, toolName?: string, diffData?: TerminalMessage['diffData']) => {
    const newLog: TerminalMessage = {
      id: `log_${Math.random().toString(36).substr(2, 9)}`,
      type,
      content,
      timestamp: new Date().toLocaleTimeString(),
      toolName,
      diffData,
    };
    setHistory((prev) => [...prev, newLog]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isRunning) return;

    const command = inputText.trim();
    setInputText('');
    setShowSuggestions(false);

    // Render user input
    addLog('input', command);

    // Process the standard slash commands
    setIsRunning(true);
    setTimeout(() => {
      const lower = command.toLowerCase();
      if (lower === '/help') {
        let helpContent = '✦ CLAUDE CODE 终端命令参考手册 ✦\n\n';
        CLI_COMMAND_LIST.forEach((cmd) => {
          helpContent += `${cmd.name.padEnd(12)} - ${cmd.desc} (例如: ${cmd.example})\n`;
        });
        helpContent += '\n基础快捷键: [Tab] 自动补全 | [Ctrl+C] 打断执行';
        addLog('output', helpContent);
      } else if (lower === '/clear') {
        setHistory([
          {
            id: 'clear_log',
            type: 'system',
            content: 'Conversation history cleared.',
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      } else if (lower === '/compact') {
        addLog('system', 'Compressing conversation history... ♻️');
        setTimeout(() => {
          addLog('success', '✓ Done! Successfully compacted history. Retained active project summaries. Saved 4,210 tokens (approx. -68% cost on next turn).');
        }, 800);
      } else if (lower === '/view') {
        addLog('tool-call', '分析当前已加载到 AI 分析目录的文件树...', 'read_context');
        setTimeout(() => {
          addLog('output', '📁 Active Claude Context (4 files, ~24KB):\n• src/App.tsx (2.1KB)\n• src/main.tsx (0.8KB)\n• package.json (1.2KB)\n• tsconfig.json (1.5KB)\n\n运行 /remove <文件名> 可缩减上下文。');
        }, 600);
      } else if (lower === '/undo') {
        addLog('system', 'Rolling back the last file modifications made by Claude... ↩');
        setTimeout(() => {
          addLog('success', '✓ Rolled back modifications in src/App.tsx clean. Workspace file restored.');
        }, 1000);
      } else if (lower.startsWith('/search')) {
        const query = lower.replace('/search', '').trim() || 'App';
        addLog('tool-call', `Searching codebase for files matching: "${query}"`, 'grep');
        setTimeout(() => {
          addLog('output', `✓ Found matching pattern in 2 files:\n  - src/App.tsx [Lines 12 & 35]\n  - src/main.tsx [Line 3]`);
        }, 800);
      } else if (lower.startsWith('/add')) {
        const file = lower.replace('/add', '').trim() || 'src/App.tsx';
        addLog('success', `✓ Successfully added [${file}] to active context list.`);
      } else {
        // Generic AI responses
        addLog('tool-call', 'Thinking and planning next steps...', 'claude-planner');
        setTimeout(() => {
          addLog('output', `Claude Agent 针对你的输入「${command}」正在分析核心依赖。若要体验高真实感交互操作，强力推荐点击左侧【终极实战场景】快速阅览最炸裂的自动 debug 或者是自动生成 Git 提交的完整交互过程！`);
          setIsRunning(false);
        }, 1200);
        return;
      }
      setIsRunning(false);
    }, 400);
  };

  const runPresetFlow = async (presetId: string) => {
    if (isRunning) return;
    setIsRunning(true);
    const preset = SCENARIO_PRESETS.find((p) => p.id === presetId);
    if (!preset) {
      setIsRunning(false);
      return;
    }

    // Step 0: Input trigger command
    addLog('input', preset.prompt);

    if (presetId === 'fix_tests') {
      // Step 1: Run standard diagnostic command
      await delay(1200);
      addLog('tool-call', 'Executing terminal command as background sub-process...', 'run_command');
      addLog('output', '$ npm run test\n\n❯ vitest run\n\n✕ src/App.test.tsx (1 failed)\n  ✕ App component > should render app title (Failed)\n    - Expected: "Claude Code Guide"\n    - Actual: "Untitled App"\n\nTest Run Failed. 1 failed | 0 passed (1.2s)');

      // Step 2: Search and analyze code
      await delay(1500);
      addLog('tool-call', 'Searching for instances of "Untitled App" to identify where title is set', 'grep');
      addLog('output', '✓ Found 1 result:\n  src/App.tsx (Line 8):  <h1 className="title">Untitled App</h1>');

      // Step 3: Propose Diff and Edit File
      await delay(1800);
      addLog('tool-call', 'Synthesizing bug fix patch for src/App.tsx', 'edit_file');
      addLog('diff', 'Claude 自动修改了本地文件：src/App.tsx', undefined, {
        filename: 'src/App.tsx',
        additions: ['  <h1 className="title text-emerald-400">Claude Code Guide</h1>'],
        deletions: ['  <h1 className="title">Untitled App</h1>'],
      });

      // Step 4: Verify test results
      await delay(1505);
      addLog('system', 'Re-running test flow to verify that changes resolve the issue...');
      addLog('tool-call', 'Re-running test runner', 'run_command');
      addLog('output', '$ npm run test\n\n❯ vitest run\n\n✓ src/App.test.tsx (1 passed)\n  ✓ App component > should render app title (0.04s)\n\nTest Run Successful! 1 passed | 0 failed (0.8s)');

      // Step 5: Final achievement report
      await delay(1200);
      addLog('success', '✓ Completed Successfully! 我已经诊断、修改并重新完成了自动化测试套件的校验，该单元测试目前全部恢复安全绿灯运行！如果没有其他需要我可以帮你将这一变更加入 Git。');

    } else if (presetId === 'git_commit') {
      // Step 1: Diff local workspace
      await delay(1000);
      addLog('tool-call', 'Executing git status and fetch active worktree logs', 'run_command');
      addLog('output', 'On branch main\nYour branch is up to date with \'origin/main\'.\n\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n\tmodified:   src/App.tsx\n\tmodified:   src/components/TerminalSimulator.tsx\n\nno changes added to commit (use "git add" and/or "git commit -a")');

      // Step 2: Generate perfect Git messages
      await delay(1600);
      addLog('tool-call', 'Drafting conventional git patch documentation based on diff analysis', 'git_agent');
      addLog('output', `基于您对 App.tsx (调整标题) 和 TerminalSimulator.tsx (增加自动场景播放) 的修改，我精选了最清晰的约定式提报格式：

feat(ui): implement responsive terminal simulator & fix main course guide title

• Added high-fidelity simulated console environment with automatic playback.
• Fixed target header rendering in App.tsx to align with the core Claude Code tutorial instructions.
• Configured active input text autocomplete matching slash commands.

是否以此 Commit message 执行代码提交？(y/N)`);

      // Step 3: Execute git commit
      await delay(1500);
      addLog('input', 'y');
      addLog('tool-call', 'Staging modifications & executing local commit', 'run_command');
      addLog('output', '$ git add . && git commit -m "feat(ui): implement responsive terminal simulator & fix main course guide title"\n\n[main ee4a5a1] feat(ui): implement responsive terminal simulator & fix main course guide title\n 2 files changed, 204 insertions(+), 8 deletions(-)\n\n$ git push origin main\nEverything up-to-date!');
      addLog('success', '✓ Excellent! 本地的变更已经完美符合官方约定，一次性完成规范打包并且提拉推送到远程 Git 仓库中。');

    } else if (presetId === 'explain_code') {
      // Step 1: Add files context
      await delay(1000);
      addLog('tool-call', 'Injecting key files to active neural context list', 'add_context');
      addLog('success', '✓ Successfully added [src/App.tsx] to active context (2.4KB).');

      // Step 2: Detailed architecture map
      await delay(1500);
      addLog('tool-call', 'Auditing state graphs & layout loops inside React tree', 'code_explainer');
      addLog('output', `✦ src/App.tsx 全景架构与代码精拆 ✦

该项目整体属于典型的「单视图交互式高聚合架构」，在单一视图下协调了三个核心状态集群：

1. **教程章节导航层 (ActiveChapter State)**:
   - 驱动左侧 aside 快捷选框、右下悬浮球、顶部 navbar 核心进程跳转及环形完成率指示仪。

2. **核心文档渲染器 (ActiveTab / ActiveSection State)**:
   - 全响应式处理 markdown-body 的富文本自适应。极简 light 模式下保持高对比排版增强可读性。

3. **仿真终端沙盒 (TerminalSimulator Component)**:
   - 脱离真实后端服务器依赖，全前台微仿真真实 Claude Code 的 /help, /search, /compact 运作逻辑，提供极客拟真。`);
    }

    setIsRunning(false);
  };

  const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const applySuggestion = (cmdName: string) => {
    setInputText(cmdName);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputText(val);
    setShowSuggestions(val.startsWith('/'));
  };

  return (
    <div 
      id="terminal-card-container"
      className={`flex flex-col h-full rounded-xl shadow-2xl overflow-hidden font-mono text-xs transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-[#0D0D0F] border border-white/5 text-slate-300' 
          : 'bg-slate-50 border border-slate-200 text-slate-700'
      }`}
    >
      {/* OS Mac-like Terminal Header */}
      <div 
        id="terminal-window-header" 
        className={`flex items-center justify-between px-4 py-3 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-[#0F0F12] border-b border-white/5' 
            : 'bg-slate-100 border-b border-slate-200'
        }`}
      >
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className={`text-[11px] font-sans ml-2 font-medium transition-colors duration-300 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            claude-code: ~/project-workspace
          </span>
        </div>
        <div className="flex items-center space-x-1.5 text-[10px]">
          <span className={`px-1.5 py-0.5 rounded font-semibold transition-colors duration-300 ${
            isDarkMode 
              ? 'bg-[#0D0D0F] text-indigo-400 border border-white/10' 
              : 'bg-slate-200 text-indigo-600 border border-slate-300/60'
          }`}>
            LOCAL AGENT
          </span>
        </div>
      </div>

      {/* Terminal History Display */}
      <div 
        id="terminal-history-scroll" 
        className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[500px] min-h-[350px]"
      >
        {history.map((msg) => (
          <div key={msg.id} className="space-y-1">
            {/* Timestamp & Type Label */}
            <div className={`flex items-center justify-between text-[10px] border-b border-dashed pb-1 transition-colors duration-300 ${
              isDarkMode 
                ? 'text-slate-600 border-white/5' 
                : 'text-slate-400 border-slate-200'
            }`}>
              <span className="flex items-center space-x-1">
                {msg.type === 'input' && <span className="text-indigo-500 font-bold">● 键盘输入</span>}
                {msg.type === 'tool-call' && <span className="text-amber-500 font-semibold">⚙ 智能体工具调用「{msg.toolName}」</span>}
                {msg.type === 'diff' && <span className="text-sky-500 font-semibold">✦ 代码行内修补补丁</span>}
                {msg.type === 'success' && <span className="text-emerald-500 font-bold">✓ 任务达成</span>}
                {msg.type === 'system' && <span className="text-slate-400">⚙ 代理系统</span>}
                {msg.type === 'output' && <span className="text-slate-400">⌨ 命令行输出</span>}
              </span>
              <span>{msg.timestamp}</span>
            </div>

            {/* Content rendering based on type */}
            <div className="pl-1 pt-1">
              {msg.type === 'input' ? (
                <div className={`flex items-start space-x-2 font-bold text-sm transition-colors ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                  <span className="text-indigo-500 text-base leading-none">❯</span>
                  <span>{msg.content}</span>
                </div>
              ) : msg.type === 'tool-call' ? (
                <div className={`flex items-center space-x-2 py-1 px-2.5 border rounded transition-colors duration-300 ${
                  isDarkMode 
                    ? 'text-amber-300 bg-amber-500/5 border-amber-500/10' 
                    : 'text-amber-800 bg-amber-50 border-amber-200'
                }`}>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                  <span className="font-semibold">{msg.content}</span>
                </div>
              ) : msg.type === 'diff' ? (
                <div className={`my-2 border rounded overflow-hidden transition-all duration-300 ${
                  isDarkMode ? 'border-white/5 bg-[#0D0D0F]/60' : 'border-slate-200 bg-white shadow-sm'
                }`}>
                  <div className={`px-3 py-1 border-b text-slate-400 flex items-center justify-between transition-colors duration-300 ${
                    isDarkMode ? 'bg-[#0F0F12] border-white/5' : 'bg-slate-100 border-slate-200'
                  }`}>
                    <span className="font-semibold">{msg.diffData?.filename}</span>
                    <span className="text-[10px] px-1 bg-sky-100 text-sky-600 border border-sky-200 rounded font-bold font-sans">PATCHED</span>
                  </div>
                  <div className="p-3 space-y-1 font-mono text-[11px]">
                    {msg.diffData?.deletions.map((del, i) => (
                      <div key={i} className="text-rose-600 bg-rose-500/5 px-2 py-0.5 rounded border-l-2 border-rose-500">
                        - {del}
                      </div>
                    ))}
                    {msg.diffData?.additions.map((add, i) => (
                      <div key={i} className="text-indigo-600 bg-indigo-500/5 px-2 py-0.5 rounded border-l-2 border-indigo-600 font-bold">
                        + {add}
                      </div>
                    ))}
                  </div>
                </div>
              ) : msg.type === 'success' ? (
                <div className={`p-3 border rounded leading-relaxed transition-colors duration-300 ${
                  isDarkMode 
                    ? 'bg-indigo-500/5 border-indigo-500/20 text-indigo-300' 
                    : 'bg-indigo-50/50 border-indigo-200 text-indigo-700 font-medium shadow-sm'
                }`}>
                  {msg.content}
                </div>
              ) : msg.type === 'system' ? (
                <div className="text-slate-400 italic font-medium">
                  {msg.content}
                </div>
              ) : (
                <pre className={`leading-relaxed overflow-x-auto whitespace-pre-wrap py-1 select-text transition-colors ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-800 font-medium'
                }`}>
                  {msg.content}
                </pre>
              )}
            </div>
          </div>
        ))}

        {isRunning && (
          <div className="flex items-center space-x-2 text-slate-500 italic py-2 pl-4 text-[11px]">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Claude Code Agent 正在高效运行中，分析并编译逻辑...</span>
          </div>
        )}

        {/* Ref scroll target */}
        <div ref={terminalEndRef} />
      </div>

      {/* Autocomplete suggestions dropdown when typing '/' */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            id="autocomplete-dropdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`border-t p-1.5 max-h-44 overflow-y-auto divide-y transition-colors duration-300 ${
              isDarkMode 
                ? 'border-white/10 bg-[#0F0F12]/95 backdrop-blur-md divide-white/5' 
                : 'border-slate-200 bg-white shadow-lg divide-slate-100'
            }`}
          >
            <div className="px-2 py-1 text-[10px] text-slate-400 font-sans font-semibold flex items-center justify-between">
              <span>快捷输入推荐</span>
              <span>点击对应行直接填装</span>
            </div>
            {CLI_COMMAND_LIST.filter(c => c.name.startsWith(inputText)).map((cmd) => (
              <button
                id={`suggest-btn-${cmd.name.replace('/', '')}`}
                key={cmd.name}
                type="button"
                className={`w-full text-left px-2.5 py-2 flex items-center justify-between group transition-colors rounded ${
                  isDarkMode 
                    ? 'hover:bg-indigo-500/10 hover:text-indigo-300' 
                    : 'hover:bg-indigo-50 hover:text-indigo-700'
                }`}
                onClick={() => applySuggestion(cmd.name)}
              >
                <span className="font-bold text-indigo-500 group-hover:underline">{cmd.name}</span>
                <span className="text-[10px] text-slate-400 text-right line-clamp-1">{cmd.desc}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal Input Form */}
      <form 
        id="terminal-command-form"
        onSubmit={handleCommandSubmit} 
        className={`p-3 border-t flex items-center space-x-2 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-[#0F0F12] border-white/5' 
            : 'bg-slate-100 border-slate-200'
        }`}
      >
        <span className="text-indigo-500 text-sm font-bold">❯</span>
        <input
          id="terminal-user-input"
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={handleInputChange}
          placeholder="在此输入您的任务建议、Slash 命令或点按左侧场景..."
          disabled={isRunning}
          autoComplete="off"
          className={`flex-1 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 transition-colors duration-300 ${
            isDarkMode 
              ? 'text-slate-200 placeholder:text-slate-600' 
              : 'text-slate-800 placeholder:text-slate-400'
          }`}
        />
        <button
          id="terminal-submit-button"
          type="submit"
          disabled={isRunning || !inputText.trim()}
          className="p-1 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-sans font-bold flex items-center space-x-1.5 transition-colors disabled:opacity-40"
        >
          <span>发送</span>
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
