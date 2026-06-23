# Claude Code 交互式学习教程

Anthropic 官方终端 AI 编程助手 Claude Code 的交互式学习平台。

项目是纯前端 SPA（单页应用），所有终端响应、命令行为、知识闯关内容均在前端 mock（写死），不依赖任何后端服务、无 API key、无环境变量。

## 运行

**前置条件**：Node.js

```bash
npm install
npm run dev        # 启动开发服务器，端口 3000
npm run build      # 生产构建到 dist/
npm run preview    # 本地预览构建产物
npm run lint       # TypeScript 类型检查（tsc --noEmit）
npm run clean      # 删除 dist/ 与 server.js
```

## 项目结构

```
.
├── index.html              # HTML 入口
├── vite.config.ts          # Vite 配置（含 React、Tailwind、@ 别名）
├── tsconfig.json           # TypeScript 配置
├── src/
│   ├── main.tsx            # React 根挂载
│   ├── App.tsx             # 主应用（导航 + 侧边栏 + 内容区）
│   ├── components/
│   │   ├── ChapterUnlockReport.tsx  # 章节完成度 + 极客彩蛋面板
│   │   ├── QuizHub.tsx               # 知识闯关
│   │   └── TerminalSimulator.tsx     # 模拟 Claude Code 终端
│   ├── data.ts             # 教程章节、命令列表、场景预设、知识题库
│   ├── types.ts            # TypeScript 类型定义
│   └── index.css           # Tailwind 入口
├── scripts/
│   └── fix-fake-colors.py  # 开发辅助：批量修复非标准 Tailwind 色档
└── metadata.json           # AI Studio 元数据
```

## 数据持久化

学习进度（已学完的 section、主题模式）通过 `localStorage` 本地存储：

- `claude_code_completed_sections`：已学完的 section id 列表（JSON 数组）
- `claude_code_theme_mode`：`dark` / `light`

清浏览器存储会重置进度。

## 技术栈

- React 19 + Vite 6
- TypeScript 5.8
- Tailwind CSS v4（通过 `@tailwindcss/vite` 插件）
- Motion（Framer Motion 后继）
- Lucide React（图标）