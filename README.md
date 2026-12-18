# VibeSchool

> 用对话与工程思维，从零打造真正能上线的 AI 产品。

**VibeSchool** 是一个面向中文学习者的开源全链路 AI 与 Vibe Coding 互动学习平台（v2.0 旗舰版），一站打通从零基础环境配置、核心概念理解、大模型路由、真实项目从 0 到 1 拆解、可下载工程规则模板到情景闯关测验的完整闭环。

## 核心模块一览（v2.0）

1. **12 课零基础到上线实战主线**：4 阶段 × 3 课，每课附学习目标、核心心法、可一键复制实战 Prompt 模板、常见误区与动手微任务。
2. **实战样板间 · 4 个真实项目从 0 到 1 拆解**：高转化产品落地页、带 Supabase 的全栈 SaaS 小工具、个人 AI RAG 知识库助手、Chrome Manifest V3 插件；均提供目录树、完整轻量 PRD、4 步分阶段 Prompt 与本地持久化上线验收清单。
3. **7 大板块 · 72 个核心概念百科**：底层原理、Prompt 与上下文工程、Vibe Coding 工作流、AI IDE 生态、全栈架构与部署、Agent / MCP 生态、安全与上线运营，支持多维筛选与关联词条直达。
4. **主流大模型全景对比 & 场景路由选型器**：5 大高频场景一键推荐模型组合，详解“规划用强推理 → 实现用主力编码 → 高频用快速模型”的分层省钱路由策略。
5. **4 大互动实验工坊**：Token 与上下文窗口可视化器、Vibe Prompt 结构化生成与诊断仪、Agent & MCP 6 步动画模拟器、AI 编程工具选型器与全景对比表。
6. **零基础环境搭建与终端急救包**：macOS / Windows 5 步首日环境向导 + 8 大高频真实报错（`command not found` / `EACCES` / `ERESOLVE` / 端口占用 / Git 冲突 / CORS / 部署白屏 404 / 密钥误提交）排查命令与一键复制发给 AI 的排错提示词。
7. **开箱即用规则与模板库**：`AGENTS.md`、`.cursorrules`、`CLAUDE.md`、一页纸 PRD、Bug 汇报模板、安全审计模板与上线最终验收清单，全部支持 **一键复制** 与 **一键下载 `.md` 文件**。
8. **新手避坑清单 & 12 题实战闯关段位**：8 条避坑总结 + 6 条黄金救场指令 + 12 道真实情景选择题，综合课程、词条与答题进度实时解锁 **Vibe Coder 实战段位（Lv.1 – Lv.4）**。

## 技术栈

- **Vite 6** + **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## 本地开发

```bash
npm install
npm run dev
npx tsc --noEmit && npm run build
npm run preview
```

## 部署

已配置相对资源路径（`base: './'`）与 `vercel.json`，无缝兼容 GitHub Pages、Vercel 与 Cloudflare Pages。

## License

MIT
