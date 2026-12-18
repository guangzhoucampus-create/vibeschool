import type { Concept } from '../types';

export const CONCEPTS_PART_2: Concept[] = [
  {
    "id": "spa-ssr",
    "term": "SPA 与 SSR",
    "title": "单页应用与服务端渲染",
    "category": "fullstack-deploy",
    "level": "入门",
    "oneLiner": "SPA 在浏览器里组装界面（交互丝滑、托管免费），SSR 在服务器拼好 HTML 再发给用户（SEO 更强）。",
    "deepDive": "Vite + React 构建出的静态单页应用（SPA）只需托管 HTML/JS/CSS，零服务器运维成本，非常适合工具类应用、互动站点与后台面板；Next.js / Astro 等支持 SSR 或静态预渲染（SSG）的框架则更适合内容博客、电商详情页等高度依赖搜索引擎抓取的站点。",
    "vibeTip": "个人小工具、互动学习站和 Dashboard 首选轻量 SPA，等真有大规模动态 SEO 需求时再考虑上 SSR。",
    "examplePrompt": "我准备做一个面向工具用户的交互式仪表盘，请帮我分析用 Vite React SPA 和 Next.js SSR 各自的开发与部署成本。",
    "relatedIds": [
      "vercel-cf-pages",
      "seo-og-meta",
      "cdn-edge"
    ]
  },
  {
    "id": "restful-api",
    "term": "RESTful API",
    "title": "REST 风格接口",
    "category": "fullstack-deploy",
    "level": "入门",
    "oneLiner": "前后端之间最通用的“点菜协议”：用 URL 表示资源，用 GET/POST/PUT/DELETE 表示查增改删。",
    "deepDive": "前端浏览器不直接连数据库，而是通过 HTTP 请求向后端 API 要数据或提交表单。规范的 REST 接口会返回清晰的状态码（200 成功、400 参数错、401 未登录、404 找不到、500 服务异常）和统一结构的 JSON 数据。",
    "vibeTip": "在写接口之前，先和 AI 约定好统一的返回信封格式（如 { data, error }），前端错误处理会省心一半。",
    "examplePrompt": "请为“学习笔记”模块设计一套 RESTful API 契约（含路径、请求体、响应示例与常见错误码）。",
    "relatedIds": [
      "webhook",
      "cors",
      "structured-output"
    ]
  },
  {
    "id": "webhook",
    "term": "Webhook",
    "title": "网络钩子（事件回调）",
    "category": "fullstack-deploy",
    "level": "进阶",
    "oneLiner": "不用你每隔一秒去追问“好了没”，而是等外部系统发生事件（如支付成功）时主动 POST 通知你。",
    "deepDive": "Webhook 是反向 API：你在 Stripe、GitHub 或飞书后台填上自己的服务端回调地址，当有新订单、新 PR 或新消息时，对方立刻把事件 JSON 推过来。生产环境中务必校验请求签名（Signature）并做好幂等处理，防止伪造请求或重复发货。",
    "vibeTip": "凡是涉及支付回调的 Webhook，一定要验签 + 用订单号做防重入判断，不能直接信任请求体里的明文字段。",
    "examplePrompt": "请帮我写一个接收支付 Webhook 的服务端路由：先校验 HMAC 签名，再基于 event_id 做幂等去重并更新订单状态。",
    "relatedIds": [
      "restful-api",
      "cron-routine",
      "api-key-security"
    ]
  },
  {
    "id": "postgres-supabase",
    "term": "PostgreSQL / Supabase",
    "title": "关系型数据库与 Supabase",
    "category": "fullstack-deploy",
    "level": "入门",
    "oneLiner": "PostgreSQL 是久经考验的全能数据库，Supabase 则在它之上打包了鉴权、存储与即时 API。",
    "deepDive": "绝大多数 AI 应用的数据（用户、订单、对话记录、甚至 pgvector 向量）都能稳稳装进一套 PostgreSQL 里。Supabase 提供了友好的网页控制台、免费起步额度、现成的登录系统与行级权限（RLS），是独立开发者最省心的后端底座之一。",
    "vibeTip": "早期别盲目同时引入三四种数据库，一套 PostgreSQL（或 Supabase）足以陪你从 0 做到几十万用户。",
    "examplePrompt": "请帮我设计 Supabase 的 SQL 建表语句：包含 profiles 和 learning_progress 两张表，并补充更新时间触发器。",
    "relatedIds": [
      "orm",
      "rls",
      "embedding"
    ]
  },
  {
    "id": "orm",
    "term": "ORM",
    "title": "对象关系映射（ORM）",
    "category": "fullstack-deploy",
    "level": "进阶",
    "oneLiner": "让你用熟悉的 TypeScript 代码（如 Prisma、Drizzle）安全读写数据库，自带类型提示与防 SQL 注入。",
    "deepDive": "手拼 SQL 字符串不仅容易写错字段名，还容易引入 SQL 注入漏洞。现代 TypeScript ORM（如 Drizzle、Prisma）能把表结构同步为强类型定义，AI 写查询代码时可以立刻享受自动补全和编译期检查，还能通过 Migration 管理表结构演进。",
    "vibeTip": "用 Drizzle 或 Prisma 定义好 Schema 后，记得把 Schema 文件放进 AI 上下文，它写出的后端查询几乎零出错。",
    "examplePrompt": "请使用 Drizzle ORM 定义 users 和 projects 两张表的关联 Schema，并写一个分页查询某用户项目的函数。",
    "relatedIds": [
      "postgres-supabase",
      "restful-api",
      "rls"
    ]
  },
  {
    "id": "auth-oauth",
    "term": "Authentication / OAuth",
    "title": "身份认证与第三方登录",
    "category": "fullstack-deploy",
    "level": "进阶",
    "oneLiner": "确认“你是谁”（登录）与“你能做什么”（权限），OAuth 允许用户直接用 GitHub/Google 一键登录。",
    "deepDive": "自己从零写密码加密、找回密码、防暴力破解与 Session 刷新既繁琐又容易出安全漏洞。现代应用普遍采用成熟托管鉴权（Supabase Auth、Clerk、Better Auth），支持邮箱验证码与 OAuth 社交登录，几十分钟就能安全上线。",
    "vibeTip": "分清 Authentication（确认身份）和 Authorization（校验是否有权操作这条数据），登录了不代表能改别人的记录。",
    "examplePrompt": "请帮我在现有 React 应用中接入 GitHub OAuth 登录，并在未登录时优雅引导至登录弹窗而不丢失当前浏览位置。",
    "relatedIds": [
      "rls",
      "env-vars",
      "api-key-security"
    ]
  },
  {
    "id": "env-vars",
    "term": "Environment Variables",
    "title": "环境变量",
    "category": "fullstack-deploy",
    "level": "入门",
    "oneLiner": "把密钥、数据库地址和不同环境（开发/生产）的开关抽离到代码之外的配置键值对。",
    "deepDive": "本地开发通常放在 .env.local 文件中（且被 .gitignore 忽略），上线时在 Vercel / GitHub Secrets 后台单独配置。前端框架（如 Vite）只会把带特定前缀（VITE_）的变量打包进浏览器，不带前缀的私密变量绝不应暴露给前端。",
    "vibeTip": "永远在仓库里维护一份不含真实密钥的 .env.example，写清每个变量的含义，换电脑或协作时一目了然。",
    "examplePrompt": "请检查当前项目所有环境变量引用，生成一份 .env.example，并确认没有任何服务端私密 Key 带上了 VITE_ 前缀。",
    "relatedIds": [
      "api-key-security",
      "ci-cd",
      "vercel-cf-pages"
    ]
  },
  {
    "id": "ci-cd",
    "term": "CI/CD",
    "title": "持续集成与自动部署",
    "category": "fullstack-deploy",
    "level": "进阶",
    "oneLiner": "每次把代码 push 到 GitHub，自动触发类型检查、构建打包并部署到线上，告别手动传文件。",
    "deepDive": "CI（持续集成）负责在代码合并前自动跑 tsc、lint、单元测试和 build，第一时间拦住坏代码；CD（持续部署）负责把构建产物自动发布到 GitHub Pages、Vercel 或服务器。配置好 GitHub Actions 工作流后，发布新版本只需要一次 git push。",
    "vibeTip": "哪怕是一个人的小项目，第一天就配好自动构建部署工作流，你会更愿意高频迭代产品。",
    "examplePrompt": "请帮我写一个 GitHub Actions 工作流：推送到 main 分支时自动执行 npm ci、类型检查、npm run build 并发布到 GitHub Pages。",
    "relatedIds": [
      "vercel-cf-pages",
      "micro-commits",
      "test-driven-vibe"
    ]
  },
  {
    "id": "vercel-cf-pages",
    "term": "Vercel / Cloudflare Pages",
    "title": "现代前端与边缘托管平台",
    "category": "fullstack-deploy",
    "level": "入门",
    "oneLiner": "绑定 GitHub 仓库即可享受免费 HTTPS、全球加速与 PR 预览链接的零运维部署平台。",
    "deepDive": "相比自己买 Linux 服务器配 Nginx 和 SSL 证书，Vercel、Cloudflare Pages 和 GitHub Pages 能让你在 2 分钟内把静态或全栈 Web 应用推向公网。每次提 PR 还会自动生成独立预览网址，方便在手机上实测确认后再合并上线。",
    "vibeTip": "静态站配置好相对路径 base: './' 和 SPA 路由回退（vercel.json），就能在 Vercel、Cloudflare 和 GitHub Pages 之间随时无缝切换。",
    "examplePrompt": "请检查 vite.config.ts 和 vercel.json，确保打包产物既能在 Vercel 根域名运行，也能在 GitHub Pages 子路径正常加载图片。",
    "relatedIds": [
      "ci-cd",
      "cdn-edge",
      "dns-domain"
    ]
  },
  {
    "id": "cdn-edge",
    "term": "CDN 与 Edge",
    "title": "内容分发网络与边缘节点",
    "category": "fullstack-deploy",
    "level": "进阶",
    "oneLiner": "把网页静态资源缓存到离用户最近的全球机房节点，让北京和纽约的访客都能秒开页面。",
    "deepDive": "如果所有请求都要跨越大洋回源到一台单一服务器，页面打开会明显卡顿。CDN 会把 JS、CSS、图片就近缓存到全球边缘节点；Edge Functions 则更进一步，允许轻量接口逻辑直接在离用户最近的边缘节点运行，降低延迟。",
    "vibeTip": "Vite 打包默认会给 JS/CSS 文件名加上内容哈希，非常适合配合 CDN 长期缓存；只有 index.html 保持短缓存以便秒级生效新版。",
    "examplePrompt": "请帮我优化这个静态站的首屏加载速度：压缩大体积图片、配置合理的资源缓存策略，并检查打包产物是否有冗余大包。",
    "relatedIds": [
      "vercel-cf-pages",
      "spa-ssr",
      "dns-domain"
    ]
  },
  {
    "id": "dns-domain",
    "term": "DNS 与自定义域名",
    "title": "域名解析与品牌网址",
    "category": "fullstack-deploy",
    "level": "入门",
    "oneLiner": "互联网的“电话簿”，负责把好记的品牌域名（如 vibeschool.dev）指向托管平台的真实地址。",
    "deepDive": "买好域名后，在域名服务商或 Cloudflare 后台添加 A 记录或 CNAME 记录，就能把默认的长串平台链接变成专业自定义域名。现代托管平台会自动为你的域名签发并续期免费 HTTPS（SSL/TLS）证书。",
    "vibeTip": "解析记录生效通常需要几分钟到几小时，优先使用 Cloudflare 托管 DNS，解析速度极快且自带基础防刷保护。",
    "examplePrompt": "我想把自定义域名绑定到 GitHub Pages / Vercel，请列出需要添加的 CNAME / A 记录以及 HTTPS 开启检查步骤。",
    "relatedIds": [
      "vercel-cf-pages",
      "cdn-edge",
      "seo-og-meta"
    ]
  },
  {
    "id": "ai-agent",
    "term": "AI Agent",
    "title": "智能体（AI Agent）",
    "category": "agent-mcp",
    "level": "入门",
    "oneLiner": "不只是“你问一句它答一句”，而是能围绕目标自主拆解步骤、调用工具、观察结果并循环推进的 AI 系统。",
    "deepDive": "标准 Agent 核心由四部分组成：负责规划推理的大模型大脑、连接外部世界的工具集（Tools）、短期上下文与长期记忆（Memory），以及执行反馈循环（Plan → Act → Observe → Reflect）。它把 AI 从知识顾问变成了真正能干活的数字队友。",
    "vibeTip": "做 Agent 切忌一步到位做“全能超级管家”，先聚焦一个输入明确、验收清晰的垂直闭环（如周报汇总或 PR 审查）。",
    "examplePrompt": "请帮我设计一个“每日竞品动态巡检 Agent”的最小循环：抓取指定 RSS → 去重筛选 → 生成 3 条重点摘要。",
    "relatedIds": [
      "tool-calling",
      "mcp-protocol",
      "human-in-the-loop"
    ]
  },
  {
    "id": "tool-calling",
    "term": "Tool Calling",
    "title": "工具调用（Function Calling）",
    "category": "agent-mcp",
    "level": "进阶",
    "oneLiner": "让大模型输出结构化的函数名和参数，由程序真正执行查天气、查数据库或发请求，再把结果喂回模型。",
    "deepDive": "模型本身不会直接联网或操作数据库。开发者把可用工具的名称、用途说明和 JSON 参数规范告诉模型；当模型判断需要外部信息时，它会返回一个标准工具调用指令，宿主程序执行完毕后将真实结果作为下一条消息传回，模型据此继续作答。",
    "vibeTip": "工具描述（description）和参数注释写得越清晰，模型选错工具、传错参数的概率就越低。",
    "examplePrompt": "请为“查询订单物流”编写一个标准的 Tool Calling Schema 定义，包含清晰的字段说明、枚举值和必填项校验。",
    "relatedIds": [
      "ai-agent",
      "mcp-protocol",
      "structured-output"
    ]
  },
  {
    "id": "mcp-protocol",
    "term": "MCP 协议",
    "title": "模型上下文协议（MCP）",
    "category": "agent-mcp",
    "level": "进阶",
    "oneLiner": "AI 世界的“USB-C 接口标准”，让任意模型客户端都能用统一协议即插即用各类外部工具与数据源。",
    "deepDive": "在 MCP（Model Context Protocol）出现前，每个 AI 应用都要为 GitHub、Slack、数据库、浏览器各写一遍私有对接代码。有了 MCP 后，工具方只需暴露一个标准 MCP Server（提供 Tools、Resources、Prompts），任何支持 MCP 的 IDE 或 Agent 都能立刻接入复用。",
    "vibeTip": "挂载 MCP 时遵循“按需精简”原则：只启用当前任务真正用到的 Server，避免几十个无关工具撑爆上下文并干扰选择。",
    "examplePrompt": "请帮我设计一个只读型 MCP Server：暴露 search_docs 和 get_doc_by_id 两个工具，方便 Cursor 和 Claude Code 查询团队文档。",
    "relatedIds": [
      "tool-calling",
      "ai-agent",
      "skill-packaging"
    ]
  },
  {
    "id": "skill-packaging",
    "term": "Skill 技能封装",
    "title": "可复用技能包（Skill）",
    "category": "agent-mcp",
    "level": "进阶",
    "oneLiner": "把一套反复用到的多步骤专家流程、检查清单与脚手架打包成按需加载的技能文档，让 AI 秒变该领域熟手。",
    "deepDive": "相比把所有场景指南全塞进常驻系统提示词，Skill 采用“先看目录简介、命中任务再按需全文加载”的机制。它既能沉淀团队的最佳实践（如发版检查、数据清洗、视觉规范），又不会在平时闲聊时白白浪费上下文 Token。",
    "vibeTip": "当你发现自己第三次向 AI 重复同一套 5 步工作流时，就该把它提炼成一个清晰的 Skill。",
    "examplePrompt": "请把我们刚才跑通的“前端上线前 6 项检查流程”整理成一个结构清晰的 SKILL.md，包含触发场景、执行步骤与输出格式。",
    "relatedIds": [
      "mcp-protocol",
      "rules-cursorrules",
      "context-engineering"
    ]
  },
  {
    "id": "multi-agent",
    "term": "Multi-Agent 协作",
    "title": "多智能体协同",
    "category": "agent-mcp",
    "level": "架构",
    "oneLiner": "把复杂大任务拆给多个职责单一的专职 Agent 分工合作（如调研员、编码员、审查员），避免单个模型顾此失彼。",
    "deepDive": "当单一 Agent 同时承担深度调研、大规模写码和严格审查时，往往容易陷入思维惯性、上下文过载。通过主控编排器分配给不同角色（各自只带相关上下文与最小权限工具），最终汇总验收，能显著提升复杂任务的产出质量。",
    "vibeTip": "先验证单 Agent 确实遇到上下文瓶颈或职责冲突再拆 Multi-Agent，不要为了炫技把简单任务拆成五个互相传话的机器人。",
    "examplePrompt": "请帮我设计一个两阶段协作流程：编码 Agent 负责按 SPEC 实现功能，独立审查 Agent 只读 Diff 并列出潜在 Bug 与边界遗漏。",
    "relatedIds": [
      "subagent",
      "ai-agent",
      "background-agent"
    ]
  },
  {
    "id": "subagent",
    "term": "Subagent",
    "title": "子代理派发",
    "category": "agent-mcp",
    "level": "架构",
    "oneLiner": "主对话把某个耗时、上下文繁杂的子任务外包给拥有独立干净窗口的子代理，干完只带回精炼结论。",
    "deepDive": "例如主对话正在讨论产品方案，需要同时去翻 30 个源码文件查某个历史实现。派一个 Subagent 在独立上下文里翻完代码并只返回 200 字精炼结论，既能并发提速，又能保护主对话窗口不被海量中间日志污染。",
    "vibeTip": "把“广泛代码探索、批量文件处理、独立测试验证”交给 Subagent，把“最终决策与与你沟通”留在主线程。",
    "examplePrompt": "请把全仓库的接口鉴权排查拆成一个独立子任务执行，完成后只向我汇报存在风险的接口列表与修复建议。",
    "relatedIds": [
      "multi-agent",
      "context-window",
      "background-agent"
    ]
  },
  {
    "id": "human-in-the-loop",
    "term": "Human-in-the-Loop",
    "title": "人机协同确认机制",
    "category": "agent-mcp",
    "level": "入门",
    "oneLiner": "在不可逆或对外可见的关键节点（发消息、删数据、付款、改生产库）暂停执行，等人类拍板后再继续。",
    "deepDive": "完全放飞的自动化在现实业务里风险极高，而事事手动又失去了 AI 的效率。最佳实践是把动作分级：只读查询与草稿准备自动跑，高影响写操作弹出清晰预览卡片让人类一键批准或驳回，兼顾速度与安全。",
    "vibeTip": "设计审批节点时，务必向用户展示“即将发给谁、具体改了什么、能否撤销”，不要只弹一个模糊的“是否继续”。",
    "examplePrompt": "请为这个客服自动回复工作流设计草稿确认机制：AI 自动查订单并生成回复草稿，等待人工点击确认后再调用发送接口。",
    "relatedIds": [
      "ai-agent",
      "prompt-injection",
      "terminal-agent"
    ]
  },
  {
    "id": "cron-routine",
    "term": "Cron / Routine",
    "title": "定时与事件触发例程",
    "category": "agent-mcp",
    "level": "进阶",
    "oneLiner": "让 Agent 按固定时间表（如每天早 9 点）或外部事件自动唤醒干活，无需你每天手动提醒。",
    "deepDive": "把跑顺的 Agent 流程接上定时调度（Cron）或 Webhook 事件触发，就能变成持续运转的数字员工——例如每天早上汇总昨日核心数据、每周五整理本周 Git 提交生成周报、监控某页面价格变动后发通知。",
    "vibeTip": "先手动跑通并打磨稳定 3 次以上，再把它设成定时 Routine；并给例程加上“无新变化则静默不打扰”的规则。",
    "examplePrompt": "请帮我写一个每周五 18:00 触发的自动化摘要任务：汇总本周新增 PR 与已关闭 Issue，无更新时跳过发送。",
    "relatedIds": [
      "webhook",
      "ai-agent",
      "sandbox"
    ]
  },
  {
    "id": "browser-use",
    "term": "Browser Use",
    "title": "浏览器自主操作",
    "category": "agent-mcp",
    "level": "进阶",
    "oneLiner": "当目标网站没有开放 API 或 MCP 时，让 Agent 像人类一样在真实浏览器里看页面、点按钮、填表单。",
    "deepDive": "通过 Playwright / CDP 结合多模态视觉与页面 DOM 树，Agent 能够导航网页、滚动抓取动态渲染内容、完成端到端交互测试或操作无接口的传统后台系统。相比 API 调用，浏览器操作更慢也更易受页面改版影响，适合作为兜底或 UI 测试手段。",
    "vibeTip": "有官方 API/MCP 时永远优先用接口（快且稳）；没有接口或需要做真实视觉验收时，再上 Browser Use。",
    "examplePrompt": "请用 Playwright 写一个最小自动化验收脚本：打开本地预览页，测试搜索框过滤、打开详情弹窗与切换暗黑主题。",
    "relatedIds": [
      "browser-preview",
      "sandbox",
      "multimodal"
    ]
  },
  {
    "id": "sandbox",
    "term": "Sandbox 沙箱",
    "title": "安全隔离沙箱",
    "category": "agent-mcp",
    "level": "架构",
    "oneLiner": "为 AI 提供的一间“防爆实验室”：代码运行、装包和文件读写都被关在隔离容器里，绝不伤及宿主机。",
    "deepDive": "当你允许 AI 执行未知代码、跑自动化脚本或处理不受信任的数据时，沙箱（Docker 容器、MicroVM、WebContainers）通过限制文件系统、网络访问和 CPU/内存配额，把潜在误删、死循环或恶意代码的爆炸半径锁死在可控边界内。",
    "vibeTip": "让 AI 批量处理不熟悉的开源仓库或执行复杂数据脚本时，优先放在容器或云端沙箱里跑。",
    "examplePrompt": "请为这个需要执行用户自定义脚本的后端模块列出沙箱隔离清单：限制执行超时、内存上限、禁外网与只读挂载目录。",
    "relatedIds": [
      "terminal-agent",
      "background-agent",
      "api-key-security"
    ]
  },
  {
    "id": "api-key-security",
    "term": "API Key 防泄漏",
    "title": "密钥隔离与防泄漏",
    "category": "security-ops",
    "level": "入门",
    "oneLiner": "绝不把付费 API Key 和数据库密码写进前端代码或提交到 Git 历史，所有密钥走服务端环境变量。",
    "deepDive": "公开仓库每天都有自动化机器人秒级扫描泄漏的 OpenAI / AWS / Stripe 密钥，一旦提交哪怕 10 秒后删除，Git 历史记录里依然留存，必须立即作废轮换。正确做法是通过后端代理转发敏感调用，并在本地启用 .gitignore 严防 .env 入库。",
    "vibeTip": "如果不慎把密钥推上了 GitHub，别只做新 commit 删除——第一时间去服务商后台吊销旧 Key 并重新生成！",
    "examplePrompt": "请帮我检查当前仓库里是否存在疑似硬编码密钥或 token，并写一个轻量后端代理接口把前端直接调用大模型改成服务端转发。",
    "relatedIds": [
      "env-vars",
      "rate-limiting",
      "rls"
    ]
  },
  {
    "id": "rate-limiting",
    "term": "Rate Limiting",
    "title": "接口速率限制",
    "category": "security-ops",
    "level": "进阶",
    "oneLiner": "给每个 IP 或用户设好每分钟/每天的请求上限，防止恶意脚本刷爆服务器和 AI 账单。",
    "deepDive": "大模型 API 按次/按 Token 真金白银计费。如果一个公开接口没有任何频率限制，哪怕被普通爬虫误扫几千次，一夜之间就能产生高额账单。通过滑动窗口或令牌桶限流（如 Upstash Redis / Cloudflare WAF），超出阈值直接返回 429 友好提示。",
    "vibeTip": "AI 接口上线标配三件套：限流（Rate Limit）+ 单次最大输出 Token 上限 + 服务商后台设置月度硬预算封顶。",
    "examplePrompt": "请为 /api/chat 接口增加基于 IP 与用户 ID 的双层限流（每分钟最多 10 次、每日 100 次），超限时返回清晰中文提示。",
    "relatedIds": [
      "token-pricing",
      "api-key-security",
      "graceful-degradation"
    ]
  },
  {
    "id": "token-pricing",
    "term": "Token 计费模型",
    "title": "Token 成本与预算估算",
    "category": "security-ops",
    "level": "入门",
    "oneLiner": "按每百万输入/输出 Token 分开计价，上线前算清“单用户日均成本”，避免越火越亏钱。",
    "deepDive": "大模型 API 通常区分 Input Token（较便宜）、Cached Input（极便宜）和 Output Token（通常贵 3~5 倍）。多轮对话会反复把历史消息作为输入重新发送，如果不做历史裁剪或缓存，第 20 轮对话的输入 Token 可能是第 1 轮的十几倍。",
    "vibeTip": "上线前拿真实场景算一笔账：平均每次请求消耗多少输入/输出 Token × 预期日活，立刻就能看清定价与免费额度该怎么划。",
    "examplePrompt": "假设我的产品每次对话平均输入 2000 Token、输出 500 Token，日均 5000 次请求，请帮我估算不同档位模型的月度成本并给降本建议。",
    "relatedIds": [
      "token",
      "prompt-caching",
      "model-routing"
    ]
  },
  {
    "id": "prompt-caching",
    "term": "Prompt Caching",
    "title": "提示词缓存",
    "category": "security-ops",
    "level": "进阶",
    "oneLiner": "把固定不变的长系统指令或参考文档缓存起来复用，命中缓存时输入费用最高可省 75%~90%，速度也更快。",
    "deepDive": "只要每次请求的开头前缀（如长篇 System Prompt、工具定义列表、固定背景文档）保持字节级一致，模型服务商就能复用已算好的 KV Cache，免去重复预填充计算。设计 Prompt 时务必把“静态不变内容放前面，动态用户输入放最后”。",
    "vibeTip": "别把当前时间戳（精确到秒）塞在 System Prompt 最开头，否则每次请求前缀都在变，缓存命中率直接归零！",
    "examplePrompt": "请帮我重构这套 API 请求的消息组装顺序：把稳定的系统规则与参考文档前置以最大化 Prompt Caching 命中率。",
    "relatedIds": [
      "token-pricing",
      "system-prompt",
      "inference-latency"
    ]
  },
  {
    "id": "rls",
    "term": "Row Level Security",
    "title": "行级安全策略（RLS）",
    "category": "security-ops",
    "level": "架构",
    "oneLiner": "直接在数据库层面写死“每个用户只能读写自己那几行数据”的铁律，防止前端绕过越权查别人隐私。",
    "deepDive": "使用 Supabase 等支持前端直连的后端服务时，如果只靠前端代码里加一个 `where user_id = me`，懂点浏览器调试的人一改请求就能把全表数据拖走。开启 PostgreSQL RLS 并在数据库层面校验 `auth.uid() = user_id`，才能真正守住数据隔离底线。",
    "vibeTip": "在 Supabase 每新建一张业务表，第一件事就是打开 RLS 并配好 SELECT/INSERT/UPDATE/DELETE 策略，绝不留裸奔表上线。",
    "examplePrompt": "请为 Supabase 的 user_notes 表编写完整的 RLS 策略 SQL，确保登录用户只能查看、新增、修改和删除自己创建的笔记。",
    "relatedIds": [
      "postgres-supabase",
      "auth-oauth",
      "api-key-security"
    ]
  },
  {
    "id": "cors",
    "term": "CORS",
    "title": "跨域资源共享",
    "category": "security-ops",
    "level": "进阶",
    "oneLiner": "浏览器的安全守门员机制：默认阻止 A 域名网页擅自读取 B 域名接口的数据，除非服务端显式放行。",
    "deepDive": "本地开发在 localhost:5173 调远程接口时，控制台爆红的 CORS Error 是新手最常撞见的墙之一。解决它需要在后端响应头配置允许的来源域名（Access-Control-Allow-Origin），或通过同源后端代理转发，注意生产环境不要对带 Cookie 的敏感接口随意写通配符 *。",
    "vibeTip": "遇到 CORS 报错时，检查的是“被调用的后端响应头”，前端 fetch 代码里乱加 mode: 'no-cors' 只会让你拿到读不出来的空响应。",
    "examplePrompt": "我的前端部署在 https://app.example.com，调用自建 API 时遇到 CORS 预检失败，请帮我写出安全的服务端 CORS 配置。",
    "relatedIds": [
      "restful-api",
      "env-vars",
      "auth-oauth"
    ]
  },
  {
    "id": "seo-og-meta",
    "term": "SEO 与 OG Meta",
    "title": "搜索引擎优化与社交分享卡片",
    "category": "security-ops",
    "level": "入门",
    "oneLiner": "配置好标题、描述、Favicon 和 Open Graph 封面图，让网站既容易被搜到，发到微信/X 时也带精致图文卡片。",
    "deepDive": "很多好作品上线后往群里一发，只显示一个光秃秃的链接和默认白图标，白白损失了大半点击率。在 index.html 里配齐 `<title>`、`meta description`、`og:title`、`og:description`、`og:image` 和语义化标题层级（H1/H2），花 5 分钟就能让专业度翻倍。",
    "vibeTip": "上线后把网址丢进社交卡片预览工具测试一遍，确认封面图路径可公网访问且比例不被裁歪。",
    "examplePrompt": "请帮我补齐 index.html 的完整 SEO 标签、Open Graph 社交分享卡片与 Twitter Card 配置，并检查 H1 语义层级。",
    "relatedIds": [
      "spa-ssr",
      "dns-domain",
      "analytics"
    ]
  },
  {
    "id": "analytics",
    "term": "Analytics 埋点",
    "title": "访问统计与行为埋点",
    "category": "security-ops",
    "level": "入门",
    "oneLiner": "轻量统计每天有多少人访问、停在哪个模块、点了哪些核心按钮，用真实数据而不是直觉指导迭代。",
    "deepDive": "产品上线后最怕“两眼一抹黑”。接入隐私友好的轻量统计（如 Plausible、Umami、Cloudflare Web Analytics 或 Vercel Analytics），只追踪关键漏斗事件（如打开课程、试用实验室、点击复制），就能立刻看出用户最喜欢哪一块、在哪里流失。",
    "vibeTip": "早期别埋几十个复杂事件，盯住 3 个核心动作（访问量、核心功能使用率、次日回访）就足够做决策。",
    "examplePrompt": "请帮我封装一个极简的埋点工具函数 trackEvent，在开发环境仅打印日志，生产环境上报核心交互事件且不阻塞主线程。",
    "relatedIds": [
      "seo-og-meta",
      "vercel-cf-pages",
      "graceful-degradation"
    ]
  },
  {
    "id": "graceful-degradation",
    "term": "Graceful Degradation",
    "title": "优雅降级与容错兜底",
    "category": "security-ops",
    "level": "进阶",
    "oneLiner": "当网络波动、大模型超时或额度用尽时，页面绝不白屏崩溃，而是给出清晰提示、重试入口或离线兜底。",
    "deepDive": "外部 AI 接口总会有抖动、限流或超时的时候。完善的工程习惯包括：设置合理请求超时、用 React ErrorBoundary 防止局部异常拖垮整页、在接口失败时保留用户已输入的表单草稿，并提供“重试”或切换备用模型的退路。",
    "vibeTip": "把网线拔掉或在 DevTools 里模拟 500 错误测一遍你的核心页面，看看用户会不会对着空白屏幕发呆。",
    "examplePrompt": "请为这个 AI 生成组件补充完整容错：15 秒超时中断、友好中文错误提示、保留用户输入内容并支持一键重试。",
    "relatedIds": [
      "rate-limiting",
      "inference-latency",
      "error-driven-debugging"
    ]
  },
  {
    "id": "open-source-license",
    "term": "Open Source License",
    "title": "开源协议选择",
    "category": "security-ops",
    "level": "入门",
    "oneLiner": "开源仓库的“使用说明书”，明确别人能否商用、修改以及是否需要保留你的版权署名（如 MIT / Apache 2.0）。",
    "deepDive": "公开在 GitHub 上但没放 LICENSE 文件的仓库，法律上默认是“保留所有权利”，别人其实不敢放心使用。希望被广泛采用和贡献的项目通常选 MIT（极简宽松）或 Apache 2.0（含专利授权）；希望衍生修改也保持开源的则常用 GPL。",
    "vibeTip": "个人开源工具与学习模板直接选 MIT License 最省心，在仓库根目录放一个 LICENSE 文件即可。",
    "examplePrompt": "请帮我为这个公开学习项目生成一份标准 MIT License 文件，并在 README 底部补上协议说明。",
    "relatedIds": [
      "ci-cd",
      "seo-og-meta",
      "api-key-security"
    ]
  }
];
