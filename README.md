# VibeSchool

> 用对话与工程思维，从零打造真正能上线的 AI 产品。

**VibeSchool** 是一个面向中文学习者的开源 AI 与 Vibe Coding 互动式学习平台，内置 12 节实战主线课程、72 个核心概念百科、4 大浏览器本地互动实验室以及新手避坑与救场指令速查。

## 核心特性

- **12 课零基础到上线实战主线**：覆盖「认知破冰 → 表达与上下文 → 全栈实战 → 进阶与上线」4 大阶段，每课提供学习目标、核心心法、可一键复制的实战 Prompt 模板、常见误区与动手微任务。
- **7 大板块 · 72 个核心概念百科**：涵盖大模型底层原理、Prompt 与上下文工程、Vibe Coding 核心工作流、AI 编程工具与 IDE 生态、全栈架构与数据库部署、Agent / MCP 生态、安全与上线运营；支持按板块、难度、掌握状态与关键词筛选及关联词条直达。
- **4 大互动实验工坊**：
  1. **Token 与上下文窗口可视化器**：实时分词切片、128K/200K/1M 窗口占用对比与月度调用成本估算。
  2. **Vibe Prompt 结构化生成器 & 诊断仪**：四要素表单、0–100 实时完整度打分与可复制结构化指令生成。
  3. **Agent & MCP 执行链路动画模拟器**：6 步可视化链路（支持自动播放与单步调试）+ 3 大实战场景 JSON Payload 检视。
  4. **AI 编程工具选型器 & 全景对比表**：3 问智能匹配推荐 + 主流工具（Cursor、Claude Code、Windsurf、GitHub Copilot、v0、Bolt.new、Lovable）对比。
- **新手避坑清单 & 高频救场指令**：8 条真实高频踩坑总结 + 6 条一键复制黄金排错/审查 Prompt。
- **丝滑交互体验**：深色/浅色双主题切换、全局快捷键搜索（`⌘K` / `/`）、Framer Motion 动效、`localStorage` 学习进度持久化。

## 技术栈

- **Vite 6** + **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## 本地开发

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 类型检查与生产构建
npx tsc --noEmit && npm run build

# 本地预览生产构建产物
npm run preview
```

## 一键部署

项目已配置相对资源路径（`base: './'`），同时兼容根域名与子路径托管：

- **GitHub Pages**：仓库已将静态构建产物发布至 `gh-pages` 分支；如需改为 GitHub Actions 自动构建，可将 `docs/deploy-pages.yml` 移至 `.github/workflows/deploy-pages.yml` 并在 `Settings → Pages` 中启用 **GitHub Actions**。
- **Vercel / Cloudflare Pages**：直接导入本 GitHub 仓库，构建命令填写 `npm run build`、输出目录填写 `dist` 即可上线（已附带 `vercel.json`）。

## License

MIT
