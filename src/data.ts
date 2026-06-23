import { Chapter, QuizQuestion } from './types';

export const CLI_COMMAND_LIST = [
  { name: 'npm start', desc: '启动本地 Agentic Harness 控制台交互主循环', example: 'npm start' },
  { name: '/compact', desc: '执行 S08 级的四层压缩策略，压实超限的上下文历史，降低 Token 资费', example: '/compact' },
  { name: '/mcp list', desc: '列出当前 S19 中通过 Model Context Protocol 挂载的所有外部工具集', example: '/mcp list' },
  { name: '/board', desc: '查看 S17 面向自主团队的看板，审查 Pending/Doing 状态的任务认领分布', example: '/board' },
  { name: '/worktree', desc: '查询 S18 中多 Agent 并发隔离执行的临时 Git Worktree 自治环境', example: '/worktree' },
  { name: '/view-plan', desc: '获取 S05 中针对当前复杂大任务自动生成的 JSON 规划执行链路图', example: '/view-plan shadow-fix' },
  { name: '/undo-patch', desc: '回滚或清除 S11 自纠错机制中最新生成但编译产生副作用的文件补丁', example: '/undo-patch' },
  { name: '/hooks', desc: '列出 S04 中已挂载的 before/after 拦截器插槽及调用频次', example: '/hooks' },
  { name: '/toggle-consent', desc: '切换 S03 安全控制门槛（全自动静默执行 vs. 危险命令用户显式确认）', example: '/toggle-consent' },
  { name: '/exit', desc: '正常终止当前的 Agent 演练主循环并保存最新的内存快照文件', example: '/exit' },
];

export const KEYBOARD_SHORTCUTS = [
  { key: 'Tab', desc: '自动补全文件路径、已注册的 Handler 指令或 MCP 外接函数' },
  { key: 'Enter', desc: '将当前键盘输入或命令作为新指令注入 Agent 主循环' },
  { key: 'Ctrl + C', desc: '安全中止后台正在跑的长命令（如 S13 中的长跑编译单元测试）' },
  { key: 'Ctrl + D', desc: '挂载当前会话快照，极其优雅地瞬间断开 Node 连接并退出' },
  { key: '↑ / ↓', desc: '历史键盘指令记录翻动，便于复现相同调测用例' },
];

export const SCENARIO_PRESETS = [
  {
    id: 'launch_harness',
    title: '启动极简 Agent Harness 核心循环',
    subtitle: '运行 s01 基本框架，体验 CLI 主事件响应',
    prompt: 'npm start --chapter=s01',
    description: '拉起一个带有 readline 交互事件、底层绑定 bash 执行器的单步智能体闭环。尝试输入命令分析当前 git 树！',
  },
  {
    id: 'compact_history',
    title: '触发 S08 段的四层上下文压实机制',
    subtitle: '/compact 进行记忆重置与摘要归档',
    prompt: '/compact --level=hierarchical',
    description: '当会话历史由于持续的代码修补和复杂的报错信息开始过载时，自主调用低资费模型，将非核心中间态进行“电磁塌缩”。',
  },
  {
    id: 'mcp_integration',
    title: '外部 MCP 数据库工具快速接入',
    subtitle: 's19 标准下的 Model Context Protocol 挂载样例',
    prompt: '/mcp connect postgresql-local-connector',
    description: '通过标准的 JSON-RPC 协议建立连接，无需重改主循环，即可直接让 LLM 获得对本地数据库的 CRUD 权限！',
  },
];

export const TUTORIAL_CHAPTERS: Chapter[] = [
  {
    id: 'chapter_1',
    title: '🎓 基础循环与事件分发',
    description: '打通 Agentic 开发的核心地基。理解如何用一个极简循环驱动工具调用，并建立高度可扩展的事件派发与安全防线。',
    sections: [
      {
        id: 's01',
        title: 's01 "One loop & Bash is all you need"',
        subtitle: '一个工具 + 一个循环 = 一个 Agent',
        content: [
          'Agent 的本质并没有魔法：它是一个不断获取外界观测、进行推理、决定动作、接着运行工具的自主闭环。在这个初始阶段，我们将极简地编写一个基于 JavaScript/Node.js 的 `while(true)` 或递归式的交互式 CLI 读取输入。',
          '通过注入一个最基本的 `executeBash` 工具（即封装 Node 的 `execSync`），结合 AI 的多步骤决策反应，你就拥有了一个真正的雏形 Agent：它既能够感知本地文件文件目录，又能够根据指令触发具体的 shell 执行，不断产生活性结果汇报。'
        ],
        codeSnippet: {
          code: `import readline from 'readline';
import { execSync } from 'child_process';

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function agentLoop(userInput) {
  let prompt = \`当前工作目录有如下文件:\\n\${execSync('ls').toString()}\\n用户指令: \${userInput}\\n你可以选择执行 Bash 命令以解决用户指令。生成格式: \\"RUN: <bash_command>\\" 或是最终解答 \`;
  
  while (true) {
    const response = await callLLM(prompt);
    if (response.startsWith('RUN:')) {
      const cmd = response.replace('RUN:', '').trim();
      console.log(\`⚙ 正在执行工具 Bash: \${cmd}\`);
      const output = execSync(cmd).toString();
      prompt += \`\\n执行结果:\\n\${output}\\n请根据最新输出，决定下一步：继续执行 Bash 还是给出最终解答。\`;
    } else {
      console.log(\`🎯 Agent 最终回复: \${response}\`);
      break;
    }
  }
}`,
          language: 'typescript',
          title: 's01 极简主循环与 Bash 执行工具实现',
        },
        tips: [
          '这是整个 Agent Harness 进化的原始原点。把工具看作是 Agent 的五官与手脚，而循环就是不间断泵动血液的核心心脏。',
        ],
      },
      {
        id: 's02',
        title: 's02 "加一个工具，只加一个 handler"',
        subtitle: '循环不用动，新工具注册进 dispatch map 就行',
        content: [
          '在第一课中，我们直接把 `RUN:` 命令硬编码在主循环里。这样做的隐患很大：只要我们想让 Agent 学会读文件、写文件、搜索引擎、甚至连网，底层的 loop 代码就会变得臃肿、难以测试且极易崩溃。',
          '本课的黄金法治是：引入 **事件分发映射 (Dispatch Map)**。定义一套标准的 `ToolHandler` 规范，所有新加入的技能（读/写/搜索等）只需要实现基础接口，并把它们的模式定义 (Schema) 与行为函数注册进 Map 中。主循环只需纯粹地提取 LLM 生成的 JSON 工具名称，通过 Dispatch Map 直接找到相应 Handler 路由执行即可。核心逻辑实现高内聚，零侵入性。'
        ],
        codeSnippet: {
          code: `interface ToolHandler {
  name: string;
  description: string;
  parameters: any;
  execute: (args: any) => Promise<string> | string;
}

const ToolDispatchMap = new Map<string, ToolHandler>();

// 注册新工具超级轻松，完全无需修改主 Agent 循环
ToolDispatchMap.set('write_file', {
  name: 'write_file',
  description: '在指定路径创建或覆写文件',
  parameters: { path: 'string', content: 'string' },
  execute: ({ path, content }) => {
    fs.writeFileSync(path, content);
    return \`成功写入文件: \${path}\`;
  }
});

async function dispatchTool(toolName: string, args: any) {
  const handler = ToolDispatchMap.get(toolName);
  if (!handler) throw new Error(\`工具 \${toolName} 未注册\`);
  return await handler.execute(args);
}`,
          language: 'typescript',
          title: 's02 声明式 ToolHandler 与事件分发路由',
        },
        tips: [
          '将工具的 Schema 模型描述与真实的底层实现进行松耦合，是开发高级 Agent 工程框架并保证其敏捷进化的高频秘笈。',
        ],
      },
      {
        id: 's03',
        title: 's03 "先划边界，再给自由"',
        subtitle: '先判断操作能不能做，要不要问用户',
        content: [
          '当 Agent 获得了本地文件和 shell 控制权时，它就像一匹脱缰的野马。万一大模型由于幻觉或者某些恶意注入，决定运行 `rm -rf /`，整个宿主开发环境将会瞬间被葬送！防脆弱设计重于泰山。',
          '这就是“边界与自由结合”的安全防线机制。在 Tool 执行前，引入一套**安全检测与安全审批门锁 (Safety Guardrails)**。我们将操作分成“只读级文件操作（免去打扰）”和“毁灭性 shell 命令/网络请求（挂起状态，向用户弹窗或 CLI 提问，只有输入 [y/Y] 正确才准予流通）”，实现主动风险隔离。'
        ],
        codeSnippet: {
          code: `function isCommandDangerous(cmd: string): boolean {
  const blacklist = [/rm\\s+-rf/, /chmod/, /mv\\s+.*\\/dev/, /:(\\){:|:};:/];
  return blacklist.some(regex => regex.test(cmd));
}

async function executeWithGuard(cmd: string) {
  if (isCommandDangerous(cmd)) {
    throw new Error('❌ 触发严重安全威胁过滤：此行为已被智能体安全边界强制封锁！');
  }

  const needApproval = cmd.includes('install') || cmd.includes('deploy') || cmd.includes('git');
  if (needApproval) {
    const approved = await askUserConsent(\`Agent 触发敏感操作【\${cmd}】，是否授权允许? (y/n)\`);
    if (!approved) return '❌ 用户拒绝授权，操作被回滚阻断';
  }

  return execSync(cmd).toString();
}`,
          language: 'typescript',
          title: 's03 主动危险检测与用户审批过滤网',
        },
        tips: [
          '即使是在全自动化的生产场景下，针对破坏性行为的确认拦截依然是 AI 系统架构落地时的不二铁律，这就是 Agent 的刹车闸门。',
        ],
      },
      {
        id: 's04',
        title: 's04 "挂在循环上，不写进循环里"',
        subtitle: '在工具前后留插口，不改主循环也能扩展',
        content: [
          '随着 Agent 业务深度加深，你可能开始需要监控：每次工具调用消耗了多少毫秒？工具的出入参日志归集？调用前是否从缓存读结果？在主循环中硬塞这堆打点上报，会很快毁掉代码的简洁度。',
          '本课的顶尖设计是：**中间件钩子系统面像切面编程 (AOP)**。在 Dispatch Map 的前后增加 `beforeToolCall` 和 `afterToolCall` 插桩。你可以通过动态注册切面钩子（Middleware），无感、高内聚地在底层实现遥测日志、性能监控和请求缓存。'
        ],
        codeSnippet: {
          code: `type ToolHook = (context: { toolName: string, args: any }) => void;

class AgentHarness {
  private beforeHooks: ToolHook[] = [];
  private afterHooks: ToolHook[] = [];

  public registerBefore(hook: ToolHook) { this.beforeHooks.push(hook); }

  public async runTool(toolName: string, args: any) {
    // 挨个触发 before 插桩
    for (const hook of this.beforeHooks) {
      hook({ toolName, args });
    }

    const result = await realDispatchAndRun(toolName, args);

    // 挨个触发 after 插桩
    for (const hook of this.afterHooks) {
      // 可以在这里统计耗时和做日志落盘
    }
    return result;
  }
}`,
          language: 'typescript',
          title: 's04 AOP 工具生命周期钩子容器',
        },
        tips: [
          '优雅的代码像水流一般自然。保持主循环逻辑只承载核心决策本身，将日志等观测负担全放在 Hook 中，系统扩展性自然无比坚韧。',
        ],
      },
    ],
  },
  {
    id: 'chapter_2',
    title: '🎯 任务规划与上下文流',
    description: '深度学习如何让 Agent 脱离「走一步看一步」的毛躁状态，实现复杂的跨步骤前置规划，并建立高级的上下文压缩与减负载机制。',
    sections: [
      {
        id: 's05',
        title: 's05 "没有计划的 agent 走哪算哪"',
        subtitle: '先列步骤再动手，完成率翻倍',
        content: [
          '直觉反应式的 Agent 极易在解决中大型缺陷或实现跨文件重构时，陷入不断盲目试错、修改 A 弄坏 B 的死胡同里。',
          '本课我们为 Agent 注入强大的 **“先规划，后行动 (Plan-and-Solve)”** 思维模式。在拿到复杂大目标时，第一步并非直接写代码，而是强制命令其先吐出一个具有严格依赖拓扑、描述清晰的 JSON 计划任务书。之后的每一轮执行，主循环只需要作为忠实的监督人，对照当前处于 “todo / doing / done” 的步骤步步为营。有了长足的蓝图规划，工程成功率和准确度能实现质的提升。'
        ],
        codeSnippet: {
          code: `interface PlanStep {
  id: number;
  description: string;
  assignedTool: string;
  status: 'pending' | 'active' | 'completed';
}

class Planner {
  async constructPlan(goal: string): Promise<PlanStep[]> {
    const rawPlan = await callLLM(\`
      你是一个专业规划师。请把任务: "\${goal}" 拆解为最多5个递进式子任务。
      输出格式必须为 JSON 数组: [ { "id": number, "description": "...", "assignedTool": "..." } ]
    \`);
    return JSON.parse(rawPlan);
  }
}`,
          language: 'typescript',
          title: 's05 任务规划器与 JSON 行动任务书生成',
        },
        tips: [
          '没有蓝图，AI 便会沦为随波漂浮的落叶。规划阶段不仅能够帮助模型对齐思路，也极大提高了主进程的执行可见度。',
        ],
      },
      {
        id: 's06',
        title: 's06 "大任务拆小，每个小任务干净的上下文"',
        subtitle: '子 Agent 自己干活，只把结果带回来',
        content: [
          '当我们的主 Agent 试图在一个超级单一工程中同时承担：阅读 10 个测试用例、排查底层 API、打包前端 webpack、以及书写日志，长会话下被污染的庞大 Context 将会让模型错漏百出。',
          '这就引入了经典的 **“子代理分权分配 (Delegator & Sub-Agents / Orchestrator-Workers)”**。主智能体是一个优雅的 Orchestrator，它发现目标很大时，会通过 Node 子进程或者全新的闭沙箱 LLM 呼唤并派发专属的 Worker 智能体。Worker 拿着最精简的上下文执行单一子任务，完事后只把极小的一个 string 核心成果带回。由于 worker 之间物理和上下文逻辑双重隔离，Agent 总能保持高精度。'
        ],
        codeSnippet: {
          code: `class WorkerAgent {
  async runSubTask(scopeFile: string, request: string): Promise<string> {
    // 为子智能体组装极致精简、防污染的独立上下文
    const compactCtx = \`你是一个专注文件修改的局部专家。文件:\${scopeFile}\\n任务:\${request}\`;
    return await callCustomEndpoint(compactCtx);
  }
}

// 主 Orchestrator 调用
const orchestrator = async () => {
  const worker = new WorkerAgent();
  const report = await worker.runSubTask('src/db.ts', '增加异常情况自动捕获');
  console.log(\`✅ 子代完成任务并带回精炼汇报: \${report}\`);
};`,
          language: 'typescript',
          title: 's06 领航-子代多智能体分派机制',
        },
        tips: [
          '分而治之 (Divide and Conquer) 是任何规模化工程软件设计的灵丹妙药。对于 Agent，它就像隔离了易爆物品一样，避免了上下文污染。',
        ],
      },
      {
        id: 's07',
        title: 's07 "用到时再加载，别全塞 prompt 里"',
        subtitle: '技能先列目录，用到时再展开',
        content: [
          '为了让 Agent 无所不能，很多初学者在系统初始化时，就把多达 50 个工具的所有参数格式、长篇文档和代码范例一股脑全部塞入 System Prompt 中。结果是：还没开始打一个招呼文字，可怜的 token 额度已经被消耗了大半。',
          '本课精髓在于：**工具定义的动态按需加载模式**。在主 Prompt 里我们仅仅给出极简的工具名称列表以及一两句说明。只有当模型经过一轮粗决策，明确声明“我下一步需要使用 `recharts_visualizer` 绘制图表”时，Harness 底层检测到行为，才会将该工具具体而精细的参数结构和案例临时动态注入那一轮请求，大大压缩了默认消耗。'
        ],
        codeSnippet: {
          code: `const MinimalToolDirectory = {
  get_sheets: "CRUD 电子表格工具",
  execute_sql: "执行 Cloud SQL 调试工具",
};

// 后台根据 LLM 决策，动态匹配注入精确 Schema
function getPromptWithDynamicTools(claimedTool: string) {
  let finalPrompt = \`快速工具名录: \${JSON.stringify(MinimalToolDirectory)}\\n\`;
  
  if (claimedTool === 'execute_sql') {
    // 仅在使用时，塞入体积庞大的 DDL SQL 安全等长篇指导文档
    finalPrompt += \`【高级提示】检测到您选择使用 execute_sql。该工具入参格式如下：...\`;
  }
  return finalPrompt;
}`,
          language: 'typescript',
          title: 's07 工具模式动态解析及懒载机制',
        },
        tips: [
          '保持首轮请求的苗条身姿，能显著提高 LLM 的响应速度并削减多余延迟。这同样保证了 Agent 在长期会话中的记忆质量。',
        ],
      },
      {
        id: 's08',
        title: 's08 "上下文总会满，要有办法腾地方"',
        subtitle: '四层压缩策略，便宜的先跑贵的后跑',
        content: [
          '即便我们做了各种控制，连续对话 100 轮后，由于大量的调试报错堆栈与文件快照，上下文还是会溢出。这也是 Claude Code 内置 `/compact` 的根本大前提。',
          '本课倾力呈现 **“四层分级压缩架构 (Hierarchical Compaction Strategy)”**。当上下文长度逼近模型极限时，Agent 按如下漏斗自主腾出空间：1. 清除中间过程的 stderr 垃圾信息；2. 调用本地最快最便宜的模型一键自动将前 20 轮对话压缩合并为一行“现状背景”；3. 将文件最新内容和快照直接放入缓存；4. 释放废弃对话。低成本高能效地扩充对话容纳量。'
        ],
        codeSnippet: {
          code: `async function hierarchicalCompact(history: Message[]): Promise<Message[]> {
  if (estimateTokens(history) < LIMIT_THRESHOLD) return history;
  
  console.warn('⚡ 上下文历史暴涨！触发 S08 hierarchical 压缩。');
  const [oldMessages, recentMessages] = splitHistory(history);
  
  // 核心！调用低成本高速模型去提取极简精短的对话摘要
  const condensedMemo = await callCheaperModel(\`
    请将以下对话历史归纳压缩为一行一句话背景。
    历史记录: \${JSON.stringify(oldMessages)}
  \`);
  
  return [
    { role: 'system', content: \`【极简记忆电磁塌缩块】此前多轮对话的大局进展是: \${condensedMemo}\` },
    ...recentMessages
  ];
}`,
          language: 'typescript',
          title: 's08 阶梯分层压缩合并与记忆塌缩实现',
        },
        tips: [
          '这就像是人脑一样，我们会将童年的琐碎记忆打包成模糊的综合情感印象，只将精确度留给最迫切需要决策的当下。',
        ],
      },
    ],
  },
  {
    id: 'chapter_3',
    title: '🧠 状态记忆与持久容错',
    description: '深入了解长期记忆过滤、动态系统 Prompt 敏捷编译器、自纠错高阶重试循环以及文件级任务图 DAG 的设计。',
    sections: [
      {
        id: 's09',
        title: 's09 "记住该记的，忘掉该忘的"',
        subtitle: '三个子系统：筛选、提取、整理',
        content: [
          '如果每一次 Agent 对话，都要把整个本地终端产生的“进程正在启动”、“已写入 2MB 字节”、“警告：某库在将来可能会被弃用”这些纯噪音都记录在 memory 数组中，很快它就会迷失。',
          '本课我们将重点打造一个标准的 **“长短半衰期状态记忆过滤机制”**，其由三个精密的子系统构成：**筛选器 (Filter)** 过滤终端无关废话；**提取器 (Extractor)** 剥离关键变量（修改了哪一行代码，什么测试挂了）；**整理器 (Collator)** 保持持久化。这使得 Agent 的记忆可以高信噪比持久固化到 `.agent/state.json` 文件中，跨进程随载随用。'
        ],
        codeSnippet: {
          code: `class SemanticMemoryFilter {
  cleanInput(terminalStream: string): string {
    // 筛选：利用行内正则、词袋快速剪裁去除冗余无用的底层构建进度条 logs (e.g., 85% building)
    const noiseLines = [/building\\s+\\d+%/, /webpack\\s+stale/];
    return terminalStream.split('\\n')
      .filter(line => !noiseLines.some(re => re.test(line)))
      .join('\\n');
  }

  extractFacts(cleanLog: string): string[] {
    // 提取：获取工程中最关键的事实变迁
    const facts: string[] = [];
    if (cleanLog.includes('AssertionError')) facts.push('单元测试在 UserLogin 出现断言报错');
    return facts;
  }
}`,
          language: 'typescript',
          title: 's09 三级记忆过滤筛与语义提取逻辑',
        },
        tips: [
          '对于 Agent，噪声就是毒药。高信噪比的输入能极大缩短模型推理迟钝期，帮你榨干 API 模型的最后一丝纯臻智商。',
        ],
      },
      {
        id: 's10',
        title: 's10 "prompt 是组装出来的，不是写死的"',
        subtitle: '分段 + 按需拼接',
        content: [
          '在入门阶段，我们的 system prompt 总是长长一段写死。但一个生产级别的 Agent CLI，面临的场景是变化的：如果当前没有 Git 目录，没必要拼接 git 系统提示；如果处于 Linux 或者是 Windows PowerShell，平台提示完全不同。',
          '本课传授 **“动态 Prompt 敏捷组装器 (Dynamic System Prompt Compiler)”**。通过将 Core System, Environment State、Active Workspace Files、Git Status、Running Process Tasks 划分为模块片。根据底层的实际环境快照，动态高效拼装、缓存并下发 prompt。'
        ],
        codeSnippet: {
          code: `class SystemPromptCompiler {
  compile(env: any, activeFiles: string[]): string {
    const base = '你是一个具备本地终端操作权限的顶尖 Agent。\\n';
    const osPart = \`你当前的宿主环境是: \${env.platform}，请注意对应文件路径以及斜杠写法。\\n\`;
    const gitPart = env.hasGit ? \`当前处于 Git 分支: \${env.branchName}，请随时确保保持 Commit 提交通道规范。\\n\` : '';
    const filesPart = activeFiles.length > 0 
      ? \`你已挂载到上下文的目标文件有: \${activeFiles.join(', ')}。请绝对在操作时优先关联这些区域。\\n\` 
      : '';

    return \`\${base}\${osPart}\${gitPart}\${filesPart}\`;
  }
}`,
          language: 'typescript',
          title: 's10 条件组装型 System Prompt 编译器',
        },
        tips: [
          '动态组装 Prompt 就像是乐高积木拼搭，根据任务的动态现状自由伸缩。这样不仅保证了极致的高精准，还能灵活剪枝无用上下文。',
        ],
      },
      {
        id: 's11',
        title: 's11 "错误不是终点，是重试的起点"',
        subtitle: '出错时会重试、腾空间、换路子',
        content: [
          '一个优秀的自治 Agent 应当具备极强的 **自愈自克错意识**。当写文件失败、运行脚本报错 500、或者是调 LLM 超时时，绝对不能将错误原封不动弹回打断用户。',
          '本课我们将让 Harness 主循环具有自动捕获 Tool 异常和 stderr 拒绝回音的容错机制。捕获之后，它会自动开启带退避延时（Backoff）的重试逻辑。同时，Harness 还会给 Agent 注入专门的“重定向分析（Alternative Strategy）”，将由于写权限、语法报错阻碍的代码，重定向扔下 “alternative” 补丁进行降级修补。'
        ],
        codeSnippet: {
          code: `async function runWithSelfCorrection(action: () => Promise<string>, attempt = 1): Promise<string> {
  try {
    return await action();
  } catch (err: any) {
    if (attempt >= 3) {
      throw new Error(\`❌ [S11-CRITICAL] 历经三次自主代码修正失败，中断求助用户: \${err.message}\`);
    }
    
    console.warn(\`⚠️ 工具出错，正启动 S11 自主补错机制 (第 \${attempt} 次): \${err.message}\`);
    // 关键：将报错堆栈回写作为新上下文背景，注入下轮决策，引导 AI 自研替代路径修补错误
    const newRemedy = await askLlmHowToFixError(err.message);
    await applySuggestedRemedy(newRemedy);
    
    return await runWithSelfCorrection(action, attempt + 1);
  }
}`,
          language: 'typescript',
          title: 's11 工具自愈、自动异常捕获与路径再路由',
        },
        tips: [
          '真正的韧性是在废墟之上重新组装方向。通过将“报错”直接灌输入 Agent 本身的感官循环，Agent 会变得极度抗打击。',
        ],
      },
      {
        id: 's12',
        title: 's12 "大目标拆成小任务，排好序，持久化"',
        subtitle: '文件持久化的任务图，多 agent 协作的基础',
        content: [
          '单步的 plan 如果保存在 RAM 运存里，一旦遭遇用户的 CLI 主进程被不小心意外打断、或机器断电，刚刚推演出的复杂大盘将灰飞烟灭。',
          '本课我们将构建一个完全 **由文件持久化驱动的有向无环任务图 (DAG - Directed Acyclic Graph)**，在 `.agent/task-graph.json` 真实落盘。每一个子任务有明确状态、前置依赖条件、锁标志位（locking）。Harness 不断读取此持久化依赖链路并派发激活。不仅可实现跨进程崩溃完美续点，还是未来多 Worker 智能体安全非线性协跑的基础。'
        ],
        codeSnippet: {
          code: `interface TaskNode {
  id: string;
  dependsOn: string[]; // 依赖的前置 ID 节点
  status: 'pending' | 'ready' | 'running' | 'completed';
  payload: any;
}

class PersistentTaskGraph {
  private filePath = '.agent/task-graph.json';
  
  save(nodes: TaskNode[]) {
    fs.writeFileSync(this.filePath, JSON.stringify({ nodes }, null, 2));
  }

  getNextExecutableTasks(nodes: TaskNode[]): TaskNode[] {
    // 过滤出依赖节点已全部达成 completed 状态，且自身处于 pending 的 ready 任务
    return nodes.filter(node => 
      node.status === 'pending' &&
      node.dependsOn.every(depId => nodes.find(n => n.id === depId)?.status === 'completed')
    );
  }
}`,
          language: 'typescript',
          title: 's12 持久化依赖任务 DAG 引擎调度设计',
        },
        tips: [
          '数据结构的持久化是一个严肃软件工程的前提。任何高级复杂的 AI 行为，在底层最终依然需要扎扎实实归宿为磁盘之上的状态写实。',
        ],
      },
    ],
  },
  {
    id: 'chapter_4',
    title: '⚡ 并发控制与时效驱动',
    description: '摆脱同步阻塞式的单调进程。构建不卡死前台的后台线程命令、异步定时触发机制，以及基于 Actor 模型的多 Agent 异步收件箱。',
    sections: [
      {
        id: 's13',
        title: 's13 "慢操作丢后台，agent 继续思考"',
        subtitle: '后台线程跑命令，完成后注入通知',
        content: [
          '当用户键入“自动打包构建生产包并测试，然后再写日志”，由于 `npm run build` 和单元测试的跑通需要长达两分钟的执行耗时，传统的 Agent 只能同步挂起（blocking），期间无法与用户说一句话，甚至会让界面处于死锁和假死。',
          '本课的解决方案是：**非阻塞式后台子进程容器 (Async Process Spawner)**。当 Agent 发现该操作是长跑慢操作时，它会唤起后台线程将进程移置幕后（Background Execution），自身立刻吐回用户响应权。一旦后台慢操作进程抛出 exitcode 或日志输出完毕，它会异步发布一个 “Terminal Process Done Event” 到主循环邮箱中重新激活主线。'
        ],
        codeSnippet: {
          code: `import { spawn } from 'child_process';

const activeBackgroundProcesses = new Map<string, any>();

function runSlowCommandInBackground(jobId: string, cmd: string, onDone: (output: string) => void) {
  console.log(\`🟢 [S13] 慢任务移至后台静默奔跑中: \${cmd}\`);
  const child = spawn(cmd, { shell: true, detached: true });
  let accumulatedOutput = '';

  child.stdout.on('data', data => { accumulatedOutput += data.toString(); });
  
  child.on('close', (code) => {
    console.log(\`🔔 后台任务 \${jobId} 跑完并退出! Code: \${code}\`);
    onDone(accumulatedOutput); // 触发回调，注入到 Agent 异步事件池
  });

  activeBackgroundProcesses.set(jobId, child);
}`,
          language: 'typescript',
          title: 's13 非阻塞式慢指令后台守护派送实现',
        },
        tips: [
          '优雅的交互和极客风范就来源于对长耗时任务的轻量驾驭。这能使你的 Agent 在干脏活累活时，依然能灵敏响应。',
        ],
      },
      {
        id: 's14',
        title: 's14 "定时触发，不需要人推"',
        subtitle: '按时间自动触发任务',
        content: [
          '在过去，Agent 永远是“被动反应”的——用户输一句它动一下。但对于一个多智能体工程套件，我们需要类似“心跳（Heartbeat）”或者定时卫兵的自我意识。',
          '我们在 Harness 中注入了标准的 **“系统时钟动态事件发射器 (Tempo Tick Event Emitter)”**。哪怕用户没有任何键盘键入，底层的定时器（e.g. 每15秒）也会静默发射微弱的心跳 tick 给 Agent 循环。Agent 可以借助此时钟做出“发现后台打包已经跑完、自动进行校验日志、主动写一封通关快照”的主动行为。'
        ],
        codeSnippet: {
          code: `class TimedHeartbeatAgent {
  private timer: NodeJS.Timeout | null = null;

  startSentinel() {
    this.timer = setInterval(async () => {
      // 每 15 秒向 Agent 的事件循环无声注入一次时钟事件
      console.log('⏰ [S14 Heartbeat] 时效监控点抵达，自主审查有无挂卷打包异常...');
      const backgroundState = checkBackgroundJobs();
      if (backgroundState.hasIssue) {
        await this.handleProactiveAlert('检测到后台单元测试已阻滞，主动提供故障报告。');
      }
    }, 15000);
  }

  stop() { if (this.timer) clearInterval(this.timer); }
}`,
          language: 'typescript',
          title: 's14 自主时效触发与周期性心跳监控卫兵',
        },
        tips: [
          '自主的主动性往往体现于在没有人任何干预的时候，系统依然按照预估的物理惯性向前探索，自主识别不确定性并消除风险。',
        ],
      },
      {
        id: 's15',
        title: 's15 "一个搞不定，组队来"',
        subtitle: '持久化队友 + 异步邮箱',
        content: [
          '单一智能体总会有智商盲点。通过大项目组装“全能型智脑”只会带来毁灭性崩溃。我们需要的是真正的 **多智能体演变网（Multi-Agent Actors & Autonomous Team）**。',
          '本课我们为两个角色：`Coder.ts` 和 `Reviewer.ts` 设立两个彻底独立运作的 Actors。在 `.agent/mailboxes/` 分设两个磁盘异步收件箱。工作方式：Coder 遭遇测试困境时，会写一份 typed 请求发到 Reviewer 的邮箱。Reviewer 收到心跳事件，读取并做代码评审审计，再写一封回执反打入 Coder 收件箱。多人在异步收发协作下，突破了性能天花板。'
        ],
        codeSnippet: {
          code: `class AgentActor {
  constructor(public roleName: string, private mailboxPath: string) {}

  sendMessageToOther(toActor: string, letter: any) {
    const dest = \`.agent/mailboxes/\${toActor}_inbox.json\`;
    const mailbox = fs.existsSync(dest) ? JSON.parse(fs.readFileSync(dest, 'utf-8')) : [];
    mailbox.push({ ...letter, sender: this.roleName, timestamp: Date.now() });
    fs.writeFileSync(dest, JSON.stringify(mailbox, null, 2));
    console.log(\`✉️ \${this.roleName} 寄出一封协作曲至 \${toActor} 的信件。\`);
  }
}`,
          language: 'typescript',
          title: 's15 异步 Actor 邮箱物理隔离通信层结构',
        },
        tips: [
          '一个由精练的轻量角色组成的特种部队，在抗噪性、解决中大工程问题和思维密度上，均全面打爆臃肿的单一神明代理。',
        ],
      },
      {
        id: 's16',
        title: 's16 "队友之间要有约定"',
        subtitle: '用固定的请求-回复格式沟通',
        content: [
          '多智能体如果用信马由缰、带着修辞甚至口癖的自然语言直接交流，很容易迷失在一堆冗余的“亲爱的协作伙伴，非常感谢您的邮件，我认为...”等客套废话中，增加解析开销。',
          '本课的宗旨是：**统一通信规约（Inter-Agent Contract Protocol / Protocol Buffers of Agents）**。队友 Actor 通信必须采用严格格式化的 JSON-RPC 或者是包含 “instruction / codeSnippet / diffPatch / verdict” 的强类型结构。任何一方如果不遵循约定发出脏数据，底层的契约校验拦截器（Contract Validator）将直接打回重报。'
        ],
        codeSnippet: {
          code: `interface AgentMessageContract {
  version: string;
  actionType: 'REQUEST_REVIEW' | 'VERDICT' | 'PATCH_APPLIED';
  payload: {
    targetFile: string;
    proposedDiff?: string;
    score?: number; // 针对 Review 阶段
    comments?: string;
  };
}

function validateAndTee(rawMsg: string): AgentMessageContract {
  try {
    const data = JSON.parse(rawMsg);
    if (!data.actionType || !data.payload) throw new Error();
    return data;
  } catch {
    throw new Error('❌ [S16-CONTRACT_ERROR] 交换契约校验失效：数据内容含有协议无法对齐的自由杂质');
  }
}`,
          language: 'typescript',
          title: 's16 强schema通信契约与契约拦截机制',
        },
        tips: [
          '没有规矩不成方圆，Agent 间的对话同样适用经典的强软件接口契约。抛弃冗长的人类寒暄套词，直切业务状态。',
        ],
      },
    ],
  },
  {
    id: 'chapter_5',
    title: '👑 团队看板与深度拓展',
    description: '真正打通大规模 Agent Harness 落地的最后一公里。实现自组织团队看板、物理级 git worktree 沙盒、外接标准的 MCP 工具，以及终极形态聚合。',
    sections: [
      {
        id: 's17',
        title: 's17 "队友自己看板，有活就认领"',
        subtitle: '不需要领导逐个分配，自组织',
        content: [
          '在老派的架构里，系统总是强行指定 “A 指派给 B 之后 A 只能等”。但在真实的复杂工程中，由于网络波动、API 耗时、或者是临时卡死，我们需要敏捷的自组织架构。',
          '在这节课中，我们在 `.agent/kanban.json` 磁盘数据结构上实现一个标准的 **Agent 极客看板 (Kanban System for Agents)**。大任务拆解并注册到 Pending 任务池中。所有的子 Actors 不断运行高效的无主自调度循环，寻找符合自身技能描述（如 `typescript_fixer`, `assets_optimizer`）的 Ready 项并自动把认领人覆写为自己的 Agent ID（Claim Task）。整个链路极富自组织敏捷性。'
        ],
        codeSnippet: {
          code: `class WorkerKanbanListener {
  constructor(private agentId: string, private specializeTag: string) {}

  claimPendingTasks() {
    const db = loadKanbanData();
    const targetTask = db.tasks.find(t => 
      t.status === 'TODO' && 
      t.requiredSpecialize === this.specializeTag
    );

    if (targetTask) {
      targetTask.status = 'DOING';
      targetTask.claimedBy = this.agentId;
      saveKanbanData(db);
      console.log(\`🟢 [Kanban S17] Agent \${this.agentId} 成功领用并挂锁了任务: \${targetTask.title}\`);
      // 开启实际作业
    }
  }
}`,
          language: 'typescript',
          title: 's17 团队看板无锁化自申领调度原语',
        },
        tips: [
          '自组织消灭了单点拥堵与瓶颈期。依靠共享看板和无中心态的任务自认领，高并发 AI 小队的吞吐效率可以攀升到令人惊叹的高位。',
        ],
      },
      {
        id: 's18',
        title: 's18 "各干各的目录，互不干扰"',
        subtitle: '任务管目标，worktree 管目录，按 ID 绑定',
        content: [
          '当 3 个 Worker 智能体同时在主工作目录并发写入时，必然会出现惨不忍睹的文件内容重叠改写报错！一觉醒来，主干 Git 树已经变成了无法解析的历史泥潭。',
          '本课的终极物理层隔离是：**Git Worktree 独立沙盒池 (Dynamic Isolation Git-Worktrees)**。当有并发的任务被派发时，Harness 底层会通过 Shell 瞬间自动运行 `git worktree add -b <branch> <id_dir>`，在硬盘另外两个空置临时目录为子 Agent 划定完全专属的、带有干净隔离环境的文件工作区（Workspace Sandbox）。写完后在沙盒校验无误，再用标准 git checkout / cherry-pick / merge 系列命令优雅地合并回归主干！避免任何脏逻辑污染主战场。'
        ],
        codeSnippet: {
          code: `import { execSync } from 'child_process';

class WorktreeSandbox {
  static createSandbox(taskId: string): string {
    const path = \`/tmp/agent_sandbox_\${taskId}\`;
    const branchName = \`agent-sandbox-branch-\${taskId}\`;
    
    console.log(\`🛡️ [S18 GIL_WORKTREE] 正在拉起并发干净 worktree 隔离沙盘: \${path}\`);
    // git worktree 瞬间基于当前 main 主干建立独立的物理级平行工作空间
    execSync(\`git worktree add -b \${branchName} \${path} main\`);
    return path;
  }

  static cleanSandbox(taskId: string) {
    const path = \`/tmp/agent_sandbox_\${taskId}\`;
    execSync(\`git worktree remove \${path} -f\`);
  }
}`,
          language: 'typescript',
          title: 's18 基于 Git Worktree 的物理级并行沙盘创建脚本',
        },
        tips: [
          '千万不要和你的并发 AI 队友在同一个文件位置贴身交火。利用 Git worktree 建立高逼近平行时空并最终汇流，是极其干净优美的解法。',
        ],
      },
      {
        id: 's19',
        title: 's19 "能力不够？插上 MCP"',
        subtitle: '把外部工具接进同一个工具池',
        content: [
          '如果每一次想添加外部功能（如在 Slack 上发通知、去 GitHub 提交 Issue、去查 PostgreSQL 内部结构），都要自己在 Harness 中一行行写原生 SDK 逻辑，添加 10 个外置第三方服务后，系统的维护包大小就会爆掉。',
          '这就是强大的 **Model Context Protocol (模型上下文协议 - MCP)** 的救赎所在。MCP 是一种由 Anthropic 牵头的一体化轻量级开源传输基准。外接工具不再是手写定制插件，我们的 Harness 模型化为了一个标准的**MCP 协议通讯客户端 (MCP Client)**。通过一根长链接（SSE 或者是标准的 input/output stdio 管道传输 JSON-RPC），你就可以在运行期随意地“热插拔”几十个业界成熟的开源 MCP 工具服务（如 pgsql-server, memory-graph-server），随时实现 AI 的无限功能破壁。'
        ],
        codeSnippet: {
          code: `import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

async function connectToMcpServer() {
  const transport = new StdioClientTransport({
    command: 'npx',
    args: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://...']
  });

  const mcpClient = new Client({ name: "HarnessMcpClient", version: "1.0.0" });
  await mcpClient.connect(transport);
  
  // 核心：无感合并外部 MCP 抛出的工具列表至主 Harness 事件分发器 ToolDispatchMap
  const tools = await mcpClient.listTools();
  console.log(\`🔌 S19 成功热挂载并扩容了 MCP 工具: \${JSON.stringify(tools.tools.map(t => t.name))}\`);
}`,
          language: 'typescript',
          title: 's19 模型上下文协议 MCP 动态加载外挂实现',
        },
        tips: [
          'MCP 是 AI 与外部大千物理世界连接的标准化桥梁。不要再手挖自建轮子了，直接插拔使用标准的 MCP Connector 获取无尽外扩神力！',
        ],
      },
      {
        id: 's20',
        title: 's20 "机制很多，循环一个"',
        subtitle: '前面所有机制回到一个完整 harness',
        content: [
          '至此，你已经从最不起眼的基础一小行 stdin 循环，经历 Dispatch 事件分发、边界卫兵、Hook、任务 JSON 计划书、Orchestrator-Workers、压缩电磁合并、状态数据模型、自愈 correction、异步长耗时后台、Tempo 定时、Actor、协议契约通信、团队看板、worktree 物理隔离沙盘和 MCP 模型上下文协议。',
          '最后一步：汇流天下。我们在 `MasterHarness.ts` 将这些所有的机制，以优雅地架构手法彻底收束成一个完美的、历久弥新的高内聚生产级微小型 **Agentic Development Platform**。你编写的不仅仅是零散的机制，而是一个有生命力、高内稳态的自控闭环智能体世界。'
        ],
        codeSnippet: {
          code: `class MasterAgentHarness {
  private dispatch = new ToolDispatchMap();
  private safety = new Guardrails();
  private scheduler = new TaskGraphDAG();
  private heartbeat = new TempoSentinel();
  private mcp = new McpManager();

  async initAndStart() {
    this.safety.applyLevel('COMPREHENSIVE');
    this.scheduler.loadHistoricalState();
    await this.mcp.mountAllActiveMcpServers();
    
    // 定时扫描 + 事件轮询
    this.heartbeat.startSentinel();
    
    console.log('👑 [S20] 恭喜您，20-IN-1 Agent Harness 旗舰版通关唤醒成功！');
    await this.startUserCliExchangeLoop();
  }
}`,
          language: 'typescript',
          title: 's20 统一主干架 MasterAgentHarness 结构大聚合',
        },
        tips: [
          '大道至简。无数重型、复杂的原子组件和并发机制，在最外层依然是由一个如此优雅单纯的心脏泵动循环，这就是系统工程极简化美学的极致典范。',
        ],
      },
    ],
  },
];

export const KNOWLEDGE_QUIZ: QuizQuestion[] = [
  {
    id: 'q_1',
    question: '在 S02 "加一个工具，只加一个 handler" 的设计思想中，其核心追求的工程学价值在于？',
    options: [
      '让模型能把工具调用格式直接转译成 Python 代码',
      '在无需繁复修改主循环的基础上，通过 Dispatch Map 实现声明式外接工具与底层逻辑解耦',
      '纯粹为了给代码行数注水以通过性能指标',
      '将核心 Token 发射给备用的多个低端模型'
    ],
    correctAnswerIndex: 1,
    explanation: 'S02 的 Dispatch Map 引入使得我们可以以声明式的方式随时丰富 Agent 的能力。主循环的控制流程无需更改任何一行，便能无感兼容上百种读写控制工具，使架构具有极强的解耦高内聚性。'
  },
  {
    id: 'q_2',
    question: '在 S08 级四层等阶压缩方案中，当 Token 遇到过载极限，Harness 调用低费率模型合并归纳旧记忆，这种向主力模型提供简洁背景的逻辑被称为？',
    options: [
      '随机擦除噪声',
      '记忆电磁塌缩 (Context Compaction memo)',
      '全文本直接截断',
      '丢弃不匹配的文件引用'
    ],
    correctAnswerIndex: 1,
    explanation: '“记忆电磁塌缩/压缩摘要”能够利用廉价大批量生成模型自动清洗、归并旧段落，只在脑中保留核心脉络输入给 Premium 主智能体。这既完美缓解了长文本遗忘效应，也大大克制了溢出账单。'
  },
  {
    id: 'q_3',
    question: '在 S18 中，为了在多个子 Worker 智能体在同一项目并发运行任务时，杜绝由于共同并发覆写导致 Git 树彻底脏乱的问题，我们引入了什么物理级的独立沙盒？',
    options: [
      '直接完全重置本地电脑 Docker',
      'Git Worktree 临时沙盘工作区',
      '将全部未提交文件完全复制 30 份手工备份',
      '只运行只读工具，终结所有写权限'
    ],
    correctAnswerIndex: 1,
    explanation: '通过 `git worktree`，我们可以在物理临时目录快速挂载完全独立且隔离的平行沙箱开发树。并发子工作任务在此安心校验通关测试后，通过 checkout 分支提审回归，实现无交火优雅控制。'
  },
  {
    id: 'q_4',
    question: 'S19 的 Model Context Protocol (模型上下文协议 - MCP) 对现代 Agent Harness 架构最大的革命性在于？',
    options: [
      '这是一种能在一秒钟内自动将 JS 项目整体翻译成 Kotlin 的大型静态编译器',
      '由于定义了统一的通信传输基准，AI CLI 可极简以 JSON-RPC “热插拔”任何符合 MCP 协议的开源工具服务，无需行手工 SDK 定制接口',
      '纯粹是一个用于渲染终端里漂亮 SVG 图案的配色包',
      '用来监控用户当前 CPU 的使用率并在负载高时切断服务'
    ],
    correctAnswerIndex: 1,
    explanation: 'MCP 终结了每一个 AI 助手自己发明一遍 “Slack、SQL 接入、Jira、Github API 调用插件” 的混沌无规约泥沼。通过 MCP Server 标准化长链，智能体主 Harness 可瞬间热插载获取无尽新扩展，威力无限。'
  },
  {
    id: 'q_5',
    question: '在 S12 体系中构建的 DAG持久化有向无环任务图 `.agent/task-graph.json`，其最根本的价值在于？',
    options: [
      '在 Web 页面完美展示一个 D3 图形',
      '实现跨进程级别的“故障断点完美续航”，确保 Harness 被强制退出打断甚至停电后能直接复用快照继续前行',
      '纯粹是增加系统对硬盘 I/O 的模拟压力',
      '用来检验本地 npm 包是否被授权污染'
    ],
    correctAnswerIndex: 1,
    explanation: '将任务依赖 DAG 保存为 JSON 文件，让 Agent 自主调度具有了断电续传能力。主循环即便被中断，重新启动也能秒读取 dependencies 并快速分派，是架构高可靠容错的基础工程底牌。'
  }
];
