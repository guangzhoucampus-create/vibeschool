import type { AiTool, GoldenPrompt, Pitfall } from '../types';

export const PITFALLS: Pitfall[] = [
  {
    "id": "one-shot-everything",
    "title": "一口气塞进十几个需求",
    "symptom": "单条消息写满一整页需求，结果 AI 漏掉一半细节，改东坏西，代码根本跑不起来。",
    "fix": "按“数据结构 → 静态布局 → 核心交互 → 视觉打磨”拆分，每步只做一件事，验收通过立刻提交 Git。",
    "tag": "工作流"
  },
  {
    "id": "blind-error-report",
    "title": "只说“报错了”却不给上下文",
    "symptom": "对 AI 说“页面打不开了”或“按钮没反应”，AI 只能瞎猜十种可能，越修越偏。",
    "fix": "把完整终端报错、浏览器 Console 堆栈以及触发步骤原封不动贴过去，并附上相关文件路径。",
    "tag": "排错"
  },
  {
    "id": "polluted-thread",
    "title": "死磕超长烂尾对话不肯开新会话",
    "symptom": "聊了四五十轮之后，AI 反复恢复你早就删掉的旧代码，或者彻底无视新指令。",
    "fix": "一旦完成一个里程碑或发现 AI 开始“鬼打墙”，让它总结当前进度，马上开启新对话并只挂载关键文件。",
    "tag": "上下文"
  },
  {
    "id": "no-git-checkpoint",
    "title": "从不做 Git 提交，改崩无法回退",
    "symptom": "原本运行良好的页面，在一次大幅重构后彻底崩坏，又记不清改了哪十个文件。",
    "fix": "把 Git 当作游戏存档点：每跑通一个可用状态就 commit 一次，AI 改乱直接回滚重来。",
    "tag": "工程习惯"
  },
  {
    "id": "exposed-secrets",
    "title": "把 API Key 硬编码在前端代码里",
    "symptom": "为了省事把密钥直接写进 React 组件并推上公开仓库，几小时内额度被盗刷一空。",
    "fix": "私密密钥必须放服务端环境变量，仓库里只留 .env.example，并确认 .env 已加入 .gitignore。",
    "tag": "安全"
  },
  {
    "id": "skip-build-check",
    "title": "只看开发模式，上线前不跑生产构建",
    "symptom": "本地 dev 模式看着没问题，部署到线上却因 TypeScript 类型错误或资源路径 404 直接失败。",
    "fix": "每次准备发布前，务必运行一次类型检查（tsc --noEmit）和生产构建（npm run build），并用 preview 本地实测。",
    "tag": "部署"
  },
  {
    "id": "over-engineering",
    "title": "MVP 阶段就上复杂微服务与重型架构",
    "symptom": "第一个用户还没来，就已经搭了消息队列、微前端和五层抽象，开发速度慢如蜗牛。",
    "fix": "先用最简单体 + 托管服务验证核心价值，等真实流量和业务复杂度到来再针对性演进。",
    "tag": "架构"
  },
  {
    "id": "accept-without-review",
    "title": "完全不看 Diff 就一路点击“全部接受”",
    "symptom": "AI 顺手改掉了无关配置、删掉了已有校验逻辑或引入了冗余依赖，埋下隐蔽隐患。",
    "fix": "哪怕不懂每行语法，也要扫一眼改动了哪些文件、增删行数是否合理，对可疑改动追问“为什么改这里”。",
    "tag": "审查"
  }
];

export const GOLDEN_PROMPTS: GoldenPrompt[] = [
  {
    "id": "root-cause-debug",
    "title": "根因定位排错指令",
    "scenario": "遇到顽固报错、防止 AI 盲目乱改时",
    "prompt": "先不要直接改代码。请根据下面的报错日志和相关文件：\n1. 列出 2 个最可能的根因，并说明如何验证哪一个是真正原因；\n2. 给出改动面最小的修复方案；\n3. 说明修复后需要检查哪些关联功能避免回归。"
  },
  {
    "id": "plan-before-code",
    "title": "先出方案再动手（Plan Mode）",
    "scenario": "开发新功能或做跨文件改动前",
    "prompt": "先只输出实施计划，不要修改任何文件：\n1. 需要新增或修改的文件清单与各自职责；\n2. 关键数据结构与状态流转；\n3. 可能遇到的边界情况（空状态、加载态、错误处理）。\n等我确认计划后再开始写代码。"
  },
  {
    "id": "safe-refactor",
    "title": "零行为变更安全重构",
    "scenario": "单文件代码太长、需要拆分组件时",
    "prompt": "请对指定文件进行组件拆分重构，严格遵守：\n1. 不改变任何现有 UI 样式、文案与交互行为；\n2. 每个子组件职责单一、Props 类型清晰；\n3. 重构完成后运行类型检查与构建命令，确保零报错。"
  },
  {
    "id": "ui-polish",
    "title": "视觉与响应式精修",
    "scenario": "功能已跑通，想把界面打磨到上线水准时",
    "prompt": "请以资深设计工程师的标准审视当前页面并优化：\n1. 强化信息层级（主标题、辅助文案、操作按钮的视觉权重对比）；\n2. 检查 375px 移动端与 1440px 桌面端的间距与换行，消除横向滚动；\n3. 为交互元素补齐 hover/focus 状态与轻量克制的过渡动效。"
  },
  {
    "id": "security-audit",
    "title": "上线前安全与边界自检",
    "scenario": "准备部署到公网之前",
    "prompt": "请对当前仓库做一次上线前自检，输出简明清单：\n1. 是否存在硬编码密钥、调试日志残留或死链接；\n2. 表单与外部输入是否做了基础校验与异常处理；\n3. 静态资源路径是否兼容根域名与子路径部署。"
  },
  {
    "id": "handoff-summary",
    "title": "跨会话交接摘要",
    "scenario": "当前对话过长，准备开新窗口继续开发时",
    "prompt": "我们准备开启一个新对话继续开发。请用 200 字以内输出一份精准交接摘要：\n1. 已完成的功能与关键文件路径；\n2. 当前项目的技术栈与核心约定；\n3. 下一步待办任务以及需要注意的坑。"
  }
];

export const AI_TOOLS: AiTool[] = [
  {
    "id": "cursor",
    "name": "Cursor",
    "category": "AI IDE",
    "tagline": "目前最均衡的 AI 原生代码编辑器，Tab 补全与多文件编辑体验极佳。",
    "bestFor": [
      "全栈 Web 开发",
      "日常高频迭代",
      "边学边改真实项目"
    ],
    "pricing": "免费版 / Pro $20/月",
    "budgetTier": "standard",
    "skillFit": [
      "zero",
      "builder",
      "engineer"
    ],
    "goalFit": [
      "prototype",
      "fullstack"
    ],
    "strengths": [
      "极速 Tab 预测补全",
      "多文件 Composer 与清晰 Diff 审查",
      "丰富的 Rules 与 MCP 生态"
    ],
    "watchOut": "复杂大改动仍需自己做好 Git 存档和分步验收。"
  },
  {
    "id": "claude-code",
    "name": "Claude Code",
    "category": "CLI Agent",
    "tagline": "终端里的深度工程 Agent，擅长跨仓库推理、复杂重构与自动化排错。",
    "bestFor": [
      "中大型代码库重构",
      "全自动测试与修 Bug",
      "命令行自动化工作流"
    ],
    "pricing": "按量计费或订阅套餐",
    "budgetTier": "pro",
    "skillFit": [
      "builder",
      "engineer"
    ],
    "goalFit": [
      "fullstack",
      "automation"
    ],
    "strengths": [
      "极强的多文件上下文理解",
      "原生执行终端命令形成验证闭环",
      "深度支持 CLAUDE.md 与 MCP"
    ],
    "watchOut": "纯终端交互对零基础新手有一定上手门槛。"
  },
  {
    "id": "windsurf",
    "name": "Windsurf",
    "category": "AI IDE",
    "tagline": "强调心流协作的 AI IDE，Cascade 引擎自动追踪上下文与终端状态。",
    "bestFor": [
      "注重顺滑体验的开发者",
      "中小型全栈项目",
      "需要自动上下文感知"
    ],
    "pricing": "免费版 / Pro $15/月",
    "budgetTier": "standard",
    "skillFit": [
      "zero",
      "builder",
      "engineer"
    ],
    "goalFit": [
      "prototype",
      "fullstack"
    ],
    "strengths": [
      "Cascade 自动上下文检索省心",
      "内置预览与一键部署体验流畅",
      "订阅性价比较高"
    ],
    "watchOut": "生态插件与社区教程数量略少于 Cursor。"
  },
  {
    "id": "github-copilot",
    "name": "GitHub Copilot",
    "category": "插件辅助",
    "tagline": "无缝融入 VS Code 与 JetBrains 的主流 AI 助手，企业合规性突出。",
    "bestFor": [
      "已有成熟 IDE 习惯的团队",
      "企业级合规环境",
      "与 GitHub PR 深度联动"
    ],
    "pricing": "免费额度 / Pro $10/月",
    "budgetTier": "free",
    "skillFit": [
      "builder",
      "engineer"
    ],
    "goalFit": [
      "fullstack",
      "automation"
    ],
    "strengths": [
      "直接复用现有 VS Code/JetBrains 配置",
      "支持多模型切换与 Agent 模式",
      "学生与开源维护者福利好"
    ],
    "watchOut": "在激进的 AI 原生交互探索上节奏比独立 IDE 略保守。"
  },
  {
    "id": "v0",
    "name": "v0 by Vercel",
    "category": "云端原型",
    "tagline": "前端 UI 与高颜值界面生成利器，React + Tailwind 审美在线。",
    "bestFor": [
      "快速出高保真前端界面",
      "Landing Page 与后台原型",
      "一键部署到 Vercel"
    ],
    "pricing": "免费额度 / Premium $20/月",
    "budgetTier": "free",
    "skillFit": [
      "zero",
      "builder"
    ],
    "goalFit": [
      "prototype"
    ],
    "strengths": [
      "审美与组件质量极高",
      "浏览器里零配置实时预览",
      "支持直接导出代码到本地继续开发"
    ],
    "watchOut": "复杂后端逻辑和自定义服务端集成不如本地 IDE 灵活。"
  },
  {
    "id": "bolt-new",
    "name": "Bolt.new",
    "category": "云端原型",
    "tagline": "基于浏览器 WebContainers 的全栈即时生成环境，装包运行全在网页内完成。",
    "bestFor": [
      "零环境配置体验全栈开发",
      "黑客松快速出 Demo",
      "非技术背景验证产品想法"
    ],
    "pricing": "免费额度 / Pro $20/月起",
    "budgetTier": "standard",
    "skillFit": [
      "zero",
      "builder"
    ],
    "goalFit": [
      "prototype",
      "fullstack"
    ],
    "strengths": [
      "免装 Node 与本地环境，打开网页即跑",
      "支持前端 + 数据库 + 一键上线",
      "适合快速向客户演示可交互原型"
    ],
    "watchOut": "项目变大后 Token 消耗较快，建议成熟后导出到本地 Git 仓库。"
  },
  {
    "id": "lovable",
    "name": "Lovable",
    "category": "云端原型",
    "tagline": "面向产品经理与独立创作者的全栈应用生成器，Supabase 集成极顺滑。",
    "bestFor": [
      "0 代码基础做可上线 SaaS 原型",
      "快速接入登录与数据库",
      "可视化点选微调界面"
    ],
    "pricing": "免费额度 / Starter $25/月起",
    "budgetTier": "pro",
    "skillFit": [
      "zero",
      "builder"
    ],
    "goalFit": [
      "prototype",
      "fullstack"
    ],
    "strengths": [
      "内置 Supabase 鉴权与数据库一条龙",
      "支持双向同步 GitHub 仓库",
      "可视化元素选中修改非常直观"
    ],
    "watchOut": "精细底层定制仍需同步到 GitHub 后用 Cursor / Claude Code 接管。"
  }
];
