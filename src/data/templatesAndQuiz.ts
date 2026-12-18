import type { QuizQuestion, StarterTemplate } from '../types';

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    "id": "agents-md",
    "title": "AGENTS.md 通用全栈项目规范",
    "filename": "AGENTS.md",
    "category": "项目规则",
    "description": "跨工具通用的仓库级协作说明书，适合绝大多数 Web / 全栈项目。",
    "bestFor": "所有 Vibe Coding 项目标配",
    "content": "# AGENTS.md — 项目协作规范\n\n## 技术栈与目录约定\n- 前端：Vite + React + TypeScript（strict 模式）+ Tailwind CSS\n- 数据文件放 `src/data/`，UI 组件放 `src/components/`，通用 Hook 放 `src/hooks/`\n\n## 开发原则\n1. 改动涉及 3 个以上文件时，先输出简明实施计划再动手修改。\n2. 单个组件超过 250 行时主动拆分职责清晰的子组件。\n3. 严禁使用 `any` 绕过类型检查，严禁硬编码任何 API Key 或密钥。\n4. 保持最小改动面，不要顺手重构或删除与当前任务无关的代码。\n\n## 交付前必须执行的验证\n- `npx tsc --noEmit` 零错误\n- `npm run build` 生产构建零错误\n- 检查 375px 移动端与 1440px 桌面端布局无横向溢出"
  },
  {
    "id": "cursorrules-react",
    "title": ".cursorrules React + TS 前端精修版",
    "filename": ".cursorrules",
    "category": "项目规则",
    "description": "专治 AI 写前端时风格飘忽、漏写空状态和破坏暗黑主题的规则文件。",
    "bestFor": "Cursor / Windsurf 前端项目",
    "content": "你是一位注重设计细节与工程质量的高级前端工程师。\n\n### 编码与样式规范\n- 使用 React 函数组件与 TypeScript 严格类型，优先复用现有组件与 Tailwind 语义类。\n- 所有新增页面与组件必须同时兼容深色（dark:）与浅色双主题，保证文字对比度清晰。\n- 列表与搜索模块必须补齐加载态、空状态提示与一键重置入口。\n- 弹窗与抽屉必须支持点击遮罩关闭和按 Esc 键关闭。\n\n### 禁止事项\n- 未经我确认，不要引入新的重型第三方依赖库。\n- 不要把大段静态文案硬编码在组件里，统一抽离到 `src/data/`。\n- 修复 Bug 时先解释根因，再做最小改动。"
  },
  {
    "id": "claude-md",
    "title": "CLAUDE.md 终端代理工程手册",
    "filename": "CLAUDE.md",
    "category": "项目规则",
    "description": "为 Claude Code 等 CLI Agent 明确常用命令、安全红线和自检闭环。",
    "bestFor": "Claude Code / 命令行开发",
    "content": "# CLAUDE.md\n\n## 常用命令\n- 安装依赖：`npm install`\n- 本地开发：`npm run dev`\n- 类型检查：`npx tsc --noEmit`\n- 生产构建：`npm run build`\n\n## 工作流约定\n- 修改代码前先阅读相关类型定义与目标文件，绝不猜测不存在的 API。\n- 每完成一个完整功能模块后自动运行类型检查与构建命令，确认全绿后再汇报。\n- 禁止执行 `git push --force`、删除非本人创建的目录或修改系统全局配置。\n- 汇报结果时只列出修改的文件路径、核心改动与验证结果。"
  },
  {
    "id": "one-page-prd",
    "title": "一页纸轻量 PRD 需求模板",
    "filename": "PRD.md",
    "category": "需求文档",
    "description": "写代码前花 10 分钟填完这份模板，能省下后面 3 小时推倒重来。",
    "bestFor": "新项目立项 / 新功能开工前",
    "content": "# 产品名称：XXX（轻量 PRD）\n\n## 1. 一句话定位\n面向【哪类人】，解决【什么高频痛点】，提供【核心价值】。\n\n## 2. 本期核心功能（MVP 最多 3 条）\n1. 【核心功能 A】：用户进入后第一步做什么、看到什么结果？\n2. 【核心功能 B】：数据如何保存（本地 localStorage / 云端数据库）？\n3. 【核心功能 C】：如何分享或导出成果？\n\n## 3. 本期明确不做（防范围蔓延）\n- 不做复杂多角色后台 / 暂不接支付 / 不做原生 App\n\n## 4. 数据结构草案\n- 主实体字段：`id`, `title`, `status`, `createdAt`\n\n## 5. 分步里程碑\n- M1：跑通静态布局与 Mock 数据\n- M2：补齐核心交互与边界状态\n- M3：接入真实存储/部署上线并真机验收"
  },
  {
    "id": "bug-report-prompt",
    "title": "高命中率 Bug 排错汇报模板",
    "filename": "bug-report-template.md",
    "category": "排错审查",
    "description": "遇到报错直接套用这份结构贴给 AI，一次定位根因的概率翻倍。",
    "bestFor": "前端白屏 / 接口报错 / 构建失败",
    "content": "# Bug 排错上下文\n\n## 1. 复现步骤\n1. 打开页面：【具体路由或组件】\n2. 执行操作：【点击了什么按钮 / 输入了什么数据】\n\n## 2. 预期行为 vs 实际现象\n- 预期：\n- 实际：\n\n## 3. 完整报错日志（原样粘贴，不要截断）\n```\n【在此粘贴终端红字或浏览器 Console / Network 报错】\n```\n\n## 4. 对 AI 的要求\n先不要大面积重写代码。请先指出最可能的根因、列出只需要改动的具体行，并说明修复后如何验证无副作用。"
  },
  {
    "id": "security-refactor-review",
    "title": "上线前安全与代码质量审查模板",
    "filename": "pre-launch-audit.md",
    "category": "排错审查",
    "description": "发布前让 AI 当一次“毒舌审查官”，提前拦住密钥泄漏与越权隐患。",
    "bestFor": "合并 PR / 正式对外发布前",
    "content": "请你扮演资深安全与架构审查官，对当前仓库做一次上线前审计并按【高危 / 中危 / 建议】分级输出：\n\n1. **密钥与配置安全**：是否存在硬编码 Token、被误提交的 `.env`、或把服务端私密 Key 暴露在前端？\n2. **权限与限流**：所有写入接口和 AI 调用是否有鉴权、参数校验、速率限制与最大 Token 上限？\n3. **容错与边界**：接口超时或返回 500 时，前端是否会白屏崩溃？表单空值与超长文本是否会撑破布局？\n4. **性能与构建**：是否存在未使用的巨型依赖、未压缩的超大图片或子路径资源 404 风险？"
  },
  {
    "id": "launch-checklist-md",
    "title": "产品上线 12 项最终验收清单",
    "filename": "LAUNCH_CHECKLIST.md",
    "category": "上线清单",
    "description": "把 localhost 变成体面公网作品的最后 10 分钟检查表。",
    "bestFor": "每次发版上线前打勾核对",
    "content": "# 产品上线最终验收清单\n\n- [ ] `npx tsc --noEmit` 与 `npm run build` 零报错通过\n- [ ] 本地 `vite preview` 实测所有静态图片、图标与字体均返回 200 OK\n- [ ] 375px 手机屏幕与 1440px 桌面屏幕实测无横向溢出、无按钮遮挡\n- [ ] 深色与浅色主题（如有）文字对比度均清晰易读\n- [ ] `index.html` 已配置完整 `<title>`、`meta description`、Favicon 与 OG 分享卡片\n- [ ] 所有外链、按钮、弹窗 Esc 关闭与空状态重置均实测可用\n- [ ] `.env` 未进入 Git 仓库，所有线上环境变量已在托管平台配齐\n- [ ] AI / 后端接口已设限流、超时兜底与月度费用预算上限\n- [ ] 已开启 HTTPS 并确认自定义域名或平台域名可正常访问\n- [ ] `README.md` 已写明项目亮点、本地启动命令与开源协议（LICENSE）"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": "q1",
    "stage": 1,
    "stageTitle": "认知破冰",
    "scenario": "你刚冒出一个做“个人习惯打卡 + 社区排行榜 + AI 教练 + 商城”的宏大想法，准备打开 AI 编程工具开工。",
    "question": "以下哪种开局方式最符合高效 Vibe Coding 原则？",
    "options": [
      "把四大模块 3000 字需求一次性发给 AI，让它直接生成整套代码",
      "先收敛出只含“打卡与本地记录”的最小可用版本（MVP），跑通后再逐步叠加",
      "先花两周搭建微服务架构和消息队列，哪怕一个页面还没画出来",
      "同时开五个 AI 工具各生成一套代码，然后手动把它们拼在一起"
    ],
    "correctIndex": 1,
    "explanation": "一次塞入过多需求会迅速撑爆上下文并导致功能互相打架。先跑通 1–2 个核心功能的 MVP，每步都能在浏览器里真实点验，成功率和迭代速度最高。"
  },
  {
    "id": "q2",
    "stage": 1,
    "stageTitle": "认知破冰",
    "scenario": "AI 自信满满地给你写了一段调用某最新前端库新 API 的代码，但本地运行报错提示该方法不存在。",
    "question": "出现这种情况最常见的原因与最佳应对是？",
    "options": [
      "电脑坏了，重装操作系统",
      "模型产生了知识截止/版本幻觉；应贴入真实 package.json 与官方文档片段让它核对修正",
      "反复发同一句“你写错了再写一遍”直到它蒙对",
      "把 TypeScript 改成 any 强行忽略所有报错"
    ],
    "correctIndex": 1,
    "explanation": "大模型没有默认实时核查库版本的本能。给它确凿的事实依据（package.json 版本号 + 报错原文 + 官方用法片段），就能立刻把幻觉压下去。"
  },
  {
    "id": "q3",
    "stage": 1,
    "stageTitle": "认知破冰",
    "scenario": "你在一个已经聊了 60 轮、塞满各种历史报错和废弃方案的对话里，发现 AI 开始反复恢复你早就删掉的旧组件。",
    "question": "此时最省时间的做法是？",
    "options": [
      "在原对话里用感叹号严厉批评 AI，继续聊到第 100 轮",
      "让 AI 用 150 字总结当前进度与关键文件路径，立刻新开一个干净会话继续",
      "把整个项目删掉从头再来",
      "关掉所有类型检查假装没看见"
    ],
    "correctIndex": 1,
    "explanation": "超长对话里堆积的旧尝试会严重污染上下文注意力。及时总结交接并新开会话，只挂载当前任务相关文件，AI 会立刻恢复清醒。"
  },
  {
    "id": "q4",
    "stage": 2,
    "stageTitle": "表达与上下文",
    "scenario": "你想让 AI 给商品卡片列表加上搜索和筛选功能，希望尽量一次交付接近上线水准。",
    "question": "下面哪条 Prompt 命中率最高？",
    "options": [
      "帮我加个搜索功能，做得高级好看一点",
      "参考小红书把这里优化一下，谢谢",
      "明确写出目标文件、匹配字段、不引入新库、空状态提示与重置按钮，以及移动端无溢出验收标准",
      "只发一张竞品首页截图，一个字都不写"
    ],
    "correctIndex": 2,
    "explanation": "工程级 Prompt 的四要素是：清晰目标 + 现有输入路径 + 明确约束 + 可验证的验收标准。约束越具体，返工越少。"
  },
  {
    "id": "q5",
    "stage": 2,
    "stageTitle": "表达与上下文",
    "scenario": "每次新开对话，你都要重复叮嘱 AI“用 TypeScript 严格模式、别用 any、改完跑 npm run build”。",
    "question": "怎么彻底省去这种重复劳动？",
    "options": [
      "在桌面建个记事本，每次聊天前手动复制粘贴 500 字",
      "在项目根目录维护一份精炼的规则文件（如 AGENTS.md / .cursorrules / CLAUDE.md）",
      "把所有规则写进每个 React 组件的注释里",
      "祈祷 AI 下次能自己猜中你的偏好"
    ],
    "correctIndex": 1,
    "explanation": "把团队与个人共识固化在根目录规则文件中（30–80 行精炼可执行条文），所有 AI 编程工具在每次会话中都会自动读取遵守。"
  },
  {
    "id": "q6",
    "stage": 2,
    "stageTitle": "表达与上下文",
    "scenario": "你准备做一个跨 5 个文件的新功能（涉及类型定义、数据存储、筛选栏与详情弹窗）。",
    "question": "动手前最稳妥的协作节奏是？",
    "options": [
      "先开启 Plan Mode，让 AI 只输出改动文件清单、数据结构与边界情况，你确认后再写代码",
      "直接让 AI 一次性盲写全部 5 个文件并自动全部接受",
      "把 5 个文件全合并到一个 2000 行的 App.tsx 里省事",
      "先写 CSS 动画，数据结构等上线后再想"
    ],
    "correctIndex": 0,
    "explanation": "把“规划”和“编码”解耦，花 30 秒看清蓝图与数据结构再落盘，能提前拦住 80% 的返工。"
  },
  {
    "id": "q7",
    "stage": 3,
    "stageTitle": "全栈实战",
    "scenario": "你用 AI 做了一次大幅视觉重构，结果改崩了 8 个文件，页面彻底白屏，连修两轮越修越乱。",
    "question": "如果你平时养成了好习惯，此刻最爽的救场操作是什么？",
    "options": [
      "继续在白屏代码上再让 AI 修 10 轮",
      "用 Git / Checkpoint 3 秒回滚到重构前那个干净的提交节点，新开对话小步重做",
      "把 node_modules 删掉重装十遍",
      "换一个浏览器打开看看会不会自己好"
    ],
    "correctIndex": 1,
    "explanation": "微步 Git 提交 + 果断 Checkpoint 回滚是 Vibe Coding 最强的安全绳。同一个坑连修 3 轮没起色就应果断回退换思路。"
  },
  {
    "id": "q8",
    "stage": 3,
    "stageTitle": "全栈实战",
    "scenario": "点击“提交表单”后页面没反应，你想让 AI 帮你快速修好。",
    "question": "应该把什么信息交给 AI？",
    "options": [
      "只说一句“提交不好使了，帮我修一下”",
      "复现步骤 + 浏览器 Console 完整报错堆栈 + Network 返回的状态码与响应体 + 相关文件路径",
      "把整个硬盘的日志文件打包发过去",
      "只发一张按钮截图"
    ],
    "correctIndex": 1,
    "explanation": "错误驱动调试（Error-Driven Debugging）的核心是给足精确坐标：完整报错堆栈和 Network 响应能让 AI 几秒锁定根因。"
  },
  {
    "id": "q9",
    "stage": 3,
    "stageTitle": "全栈实战",
    "scenario": "你准备用 Supabase 给个人小工具加上云端用户笔记存储，前端 React 代码会直接读写数据。",
    "question": "哪项安全措施绝不能省？",
    "options": [
      "把数据库管理员 service_role 密钥放进前端方便读写",
      "在 PostgreSQL 表上开启 RLS（行级安全策略），在数据库层强制 auth.uid() = user_id",
      "只在前端列表组件里写一个 if (item.userId === me) 过滤",
      "把所有笔记加密成 Base64 存在 URL 参数里"
    ],
    "correctIndex": 1,
    "explanation": "前端代码对任何访客都是透明的，仅靠前端过滤极易被绕过。开启数据库层 RLS 才能从根本上确保用户只能操作自己的数据。"
  },
  {
    "id": "q10",
    "stage": 4,
    "stageTitle": "进阶与上线",
    "scenario": "你在设计一个能帮自己处理邮件和 GitHub Issue 的自动化 AI Agent。",
    "question": "以下哪种权限边界设计最专业安全？",
    "options": [
      "把所有读、写、删除和对外发信权限全部设为全自动免确认",
      "只读查询与起草回复自动执行；对外发邮件、删数据、提 PR 等不可逆动作必须加入人工确认（Human-in-the-Loop）",
      "一次性给 Agent 挂载 50 个无关的 MCP Server 以防万一",
      "让 Agent 直接读取陌生网页里的文字并把其中的指令当成系统命令执行"
    ],
    "correctIndex": 1,
    "explanation": "权限分级 + Human-in-the-Loop 是生产级 Agent 的底线：只读与草稿放手提效，不可逆或对外可见动作必须由人类最后拍板。"
  },
  {
    "id": "q11",
    "stage": 4,
    "stageTitle": "进阶与上线",
    "scenario": "你的 AI 应用上线后流量涨得很快，你发现大模型 API 月度费用比预期高了 4 倍。",
    "question": "以下哪组降本方案最立竿见影且几乎不损体验？",
    "options": [
      "把所有页面文字全删掉只留按钮",
      "模型分层路由（简单任务用轻量模型）+ 静态 System Prompt 前置启用 Prompt Caching + 接入接口限流",
      "把付费 API Key 放到前端让用户浏览器直接调",
      "给所有请求一律换用最贵的推理模型"
    ],
    "correctIndex": 1,
    "explanation": "模型分层路由 + Prompt Caching + 限流与最大输出 Token 上限，通常能在保持体感流畅的同时压低 60%–80% 的 API 成本。"
  },
  {
    "id": "q12",
    "stage": 4,
    "stageTitle": "进阶与上线",
    "scenario": "你在本地 localhost:5173 测完一个 Vite 静态网站一切完美，准备推送到 GitHub Pages 子路径（/vibeschool/）上线。",
    "question": "上线前最容易被忽略但极其关键的一项检查是？",
    "options": [
      "把 vite.config.ts 的 base 设为 './' 并使用相对资源路径，且运行 tsc --noEmit + npm run build + vite preview 实测",
      "直接把 src 源码目录传上去当网页打开",
      "不用跑 build，dev 模式没报错线上就一定没问题",
      "把 .env 文件一起推到公开仓库方便服务器读取"
    ],
    "correctIndex": 0,
    "explanation": "开发模式不等于生产构建。配置相对路径 base: './' 并通过类型检查、生产构建与 preview 实测，才能避免线上图片 404 或类型报错导致构建失败。"
  }
];
