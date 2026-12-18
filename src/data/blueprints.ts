import type { ProjectBlueprint } from '../types';

export const PROJECT_BLUEPRINTS: ProjectBlueprint[] = [
  {
    "id": "landing-page",
    "title": "高转化产品落地页",
    "subtitle": "适合独立开发者发布新产品、收集早期预约或展示个人作品集",
    "eta": "约 2 小时上线",
    "difficulty": "入门",
    "stack": [
      "Vite",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel"
    ],
    "positioning": "用极简静态架构做出媲美一线 SaaS 官网的首屏冲击力、清晰价值主张、定价切换与预约表单，零后端运维负担，打开速度极快。",
    "directoryTree": "my-landing/\n├── public/\n│   └── og-cover.png         # 社交分享封面图\n├── src/\n│   ├── data/landing.ts      # 所有文案、亮点、FAQ 与定价数据\n│   ├── components/\n│   │   ├── Navbar.tsx       # 吸顶导航 + 行动按钮\n│   │   ├── Hero.tsx         # 首屏主标题 + 产品视觉预览\n│   │   ├── Features.tsx     # 3-6 项核心卖点 Bento 网格\n│   │   ├── Pricing.tsx      # 月付/年付切换与推荐卡片\n│   │   ├── FAQ.tsx          # 折叠问答消除顾虑\n│   │   └── Footer.tsx       # 版权与社媒入口\n│   ├── App.tsx\n│   └── index.css\n├── index.html               # SEO 与 Open Graph 标签\n└── vercel.json              # SPA 路由回退配置",
    "prdTemplate": "# 轻量 PRD：高转化产品落地页\n## 1. 目标用户与核心转化\n- 访客在 5 秒内看懂产品解决什么痛点；\n- 主转化动作：点击「免费开始」或提交邮箱加入候补名单。\n## 2. 页面区块（自上而下）\n1. 吸顶导航（Logo + 3 个锚点 + 主 CTA）\n2. Hero 首屏（一句话价值主张 + 副标题 + 双按钮 + 产品交互截图）\n3. 痛点对比与核心功能 Bento 卡片\n4. 定价方案（支持月付/年付 8 折切换）\n5. 常见问题 FAQ 手风琴 + 底部再次转化区\n## 3. 本期不做\n- 不自建登录系统，预约表单先对接现成表单服务或本地提示演示。",
    "stagePrompts": [
      {
        "step": 1,
        "title": "初始化脚手架与数据层",
        "goal": "先定好文案数据结构与配色主题，避免写死在 JSX 里",
        "prompt": "请基于 Vite + React + TypeScript + Tailwind CSS 创建 src/data/landing.ts，统一存放产品名称、Hero 卖点、6 个功能卡片、月付/年付定价方案与 5 条 FAQ。文案简洁有说服力，避免空洞套话。"
      },
      {
        "step": 2,
        "title": "拆分并搭建核心页面区块",
        "goal": "一次跑通桌面端与移动端完整静态布局",
        "prompt": "请读取 src/data/landing.ts，按组件拆分实现 Navbar、Hero、Features、Pricing（带月付/年付切换）和 FAQ（可折叠）五个组件。采用深色现代科技风格，确保 375px 手机屏幕无横向溢出。"
      },
      {
        "step": 3,
        "title": "加入克制的动效与交互反馈",
        "goal": "用 Framer Motion 提升质感而不拖慢性能",
        "prompt": "请用 Framer Motion 为 Hero 增加错落入场动效、为 Pricing 切换加平滑滑动药丸、为功能卡片加轻量 hover 上浮效果，并为预约邮箱表单加上格式校验与提交成功提示。"
      },
      {
        "step": 4,
        "title": "SEO 体检与上线打包",
        "goal": "补齐社交分享卡片并通过零报错构建",
        "prompt": "请补齐 index.html 的 title、description、Favicon 和 Open Graph 分享标签，检查 vite.config.ts 的相对路径配置，并执行 npx tsc --noEmit && npm run build 验证零报错。"
      }
    ],
    "launchChecklist": [
      "首屏 H1 标题在手机与电脑上都能一眼看完且不被遮挡",
      "所有 CTA 按钮点击都有明确去向或反馈提示，无死链",
      "index.html 已配置 Favicon 与 OG 社交分享标题/封面",
      "npx tsc --noEmit 与 npm run build 零报错通过",
      "已在手机真实浏览器打开公网链接实测滚动与表单"
    ]
  },
  {
    "id": "fullstack-saas",
    "title": "带数据库的全栈 SaaS 小工具",
    "subtitle": "包含账号登录、云端数据持久化与权限隔离，真正可收费的微型产品",
    "eta": "约 1 天上线",
    "difficulty": "进阶",
    "stack": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "RLS"
    ],
    "positioning": "用 Supabase 免去自建后端服务器的繁琐，快速打通 OAuth 登录、PostgreSQL 数据表与行级安全（RLS），把本地工具升级为多端同步的真实 SaaS。",
    "directoryTree": "micro-saas/\n├── src/\n│   ├── lib/supabase.ts      # Supabase 客户端初始化（读环境变量）\n│   ├── hooks/useAuth.ts     # 登录态监听与退出封装\n│   ├── services/items.ts    # 增删改查数据访问层（统一错误处理）\n│   ├── components/\n│   │   ├── AuthGate.tsx     # 登录/注册引导界面\n│   │   ├── Dashboard.tsx    # 主工作台与筛选统计\n│   │   └── ItemEditor.tsx   # 新增/编辑弹窗表单\n│   └── types/database.ts    # 数据表强类型定义\n├── supabase/schema.sql      # 建表 SQL 与 RLS 安全策略\n├── .env.example             # 环境变量说明模板（不含真实密钥）\n└── .gitignore               # 严防 .env.local 入库",
    "prdTemplate": "# 轻量 PRD：个人云端记录与效率 SaaS\n## 1. 核心闭环\n- 用户通过邮箱验证码或 GitHub 一键登录；\n- 登录后可创建、编辑、按标签筛选、归档自己的记录，刷新与换设备自动同步。\n## 2. 数据与安全边界\n- 数据表 records 字段：id, user_id, title, content, status, created_at, updated_at；\n- 必须开启 PostgreSQL RLS：任意用户仅可读写 auth.uid() = user_id 的数据。\n## 3. 本期不做\n- 暂不做团队多人协作与复杂计费订阅，先跑通单人付费级核心体验。",
    "stagePrompts": [
      {
        "step": 1,
        "title": "设计 SQL 表结构与 RLS 策略",
        "goal": "先在数据库层面把字段和安全铁律定死",
        "prompt": "请帮我编写 supabase/schema.sql：创建 records 表（含 UUID 主键、关联 auth.users 的 user_id、title、content、status、时间戳与索引），开启 RLS 并补齐 SELECT/INSERT/UPDATE/DELETE 四条行级权限策略。"
      },
      {
        "step": 2,
        "title": "封装鉴权与数据服务层",
        "goal": "把 Supabase 调用与 UI 解耦，统一处理加载态和错误",
        "prompt": "请创建 src/lib/supabase.ts（读取 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY）、.env.example、src/hooks/useAuth.ts 和 src/services/items.ts，所有查询返回统一的 { data, error } 结构。"
      },
      {
        "step": 3,
        "title": "搭建登录门禁与主工作台",
        "goal": "实现完整的增删改查、乐观更新与空状态体验",
        "prompt": "请基于已封装的服务层实现 AuthGate 与 Dashboard 组件：支持登录态切换、新建/编辑/删除记录、按状态筛选，并补齐加载骨架屏、空状态引导和操作失败 Toast 提示。"
      },
      {
        "step": 4,
        "title": "安全复核与生产环境变量配置",
        "goal": "确保零密钥泄漏、零越权漏洞后再上线",
        "prompt": "请审计当前仓库：确认 .env.local 已被 .gitignore 忽略、代码中没有任何 service_role 密钥，并列出在 Vercel 部署时需要配置的环境变量清单与 Supabase 回调白名单 URL。"
      }
    ],
    "launchChecklist": [
      "所有业务表均已开启 RLS，并用两个测试账号验证无法互看数据",
      "前端仅使用 anon public key，绝未引入 service_role 私密密钥",
      "OAuth / 邮箱登录回调域名已在 Supabase 后台添加线上地址",
      "网络断开或接口报错时界面有清晰提示且不丢失用户输入",
      "生产环境构建通过，线上完成一次完整注册→新增→刷新验证"
    ]
  },
  {
    "id": "ai-rag-kb",
    "title": "个人 AI 知识库问答助手",
    "subtitle": "上传自己的笔记与文档，让 AI 基于原文回答并精准标注出处",
    "eta": "约 2 天上线",
    "difficulty": "架构",
    "stack": [
      "Next.js / API Route",
      "TypeScript",
      "pgvector",
      "Embedding",
      "SSE 流式输出"
    ],
    "positioning": "完整跑通文档解析 → 智能切片（Chunking）→ 向量入库 → Top-K 语义召回 → 流式问答与引用溯源的现代 RAG 架构，大幅压低大模型幻觉。",
    "directoryTree": "ai-knowledge-base/\n├── app/\n│   ├── api/\n│   │   ├── ingest/route.ts  # 文档切片与向量入库接口（服务端）\n│   │   └── chat/route.ts    # 检索召回 + 流式生成接口（含限流）\n│   └── page.tsx             # 文档管理 + 对话双栏工作台\n├── lib/\n│   ├── chunker.ts           # 按标题与段落切片（保留 Overlap）\n│   ├── embeddings.ts        # 向量生成封装\n│   └── retriever.ts         # 相似度检索与阈值过滤\n├── sql/pgvector.sql         # 向量表与 match_documents RPC 函数\n└── .env.example             # LLM_API_KEY（仅服务端读取）",
    "prdTemplate": "# 轻量 PRD：个人 AI 知识库问答助手\n## 1. 核心流程\n- 上传 Markdown / TXT 笔记，后台自动切分段落并存入向量库；\n- 用户提问时召回最相关的 4 段原文，以流式打字机效果作答，并在答案下方列出引用段落来源。\n## 2. 质量与成本护栏\n- 相似度低于阈值时明确回复“知识库中未找到相关记录”，禁止编造；\n- API Key 严格放在服务端 Route Handler，并限制单用户每分钟最多 10 次提问。",
    "stagePrompts": [
      {
        "step": 1,
        "title": "实现语义友好的文档切片器",
        "goal": "切片质量决定 RAG 召回上限",
        "prompt": "请编写 lib/chunker.ts：接收 Markdown 文本与文档名，优先按二级/三级标题拆分，超长段落按 500 字符切分并保留 60 字符上下文重叠，输出带标题路径和序号的 Chunk 数组，并附带 3 个边界测试。"
      },
      {
        "step": 2,
        "title": "编写 pgvector 建表与相似度检索函数",
        "goal": "打通向量存储与高效 Top-K 召回",
        "prompt": "请编写 sql/pgvector.sql：启用 vector 扩展，创建 doc_chunks 表（存文档名、正文、embedding 向量与元数据），并写一个带相似度阈值过滤的 match_documents PostgreSQL 函数。"
      },
      {
        "step": 3,
        "title": "实现服务端流式问答与防幻觉提示词",
        "goal": "密钥不碰前端，回答强制引用原文",
        "prompt": "请实现 app/api/chat/route.ts：对用户问题生成 Embedding，召回 Top-4 原文片段，拼装带“仅依据给定资料作答、找不到明确拒答并标注 [来源1]”约束的 System Prompt，通过 SSE 流式返回内容与来源列表。"
      },
      {
        "step": 4,
        "title": "打造双栏对话界面与来源展开卡片",
        "goal": "让用户一眼核对 AI 回答的原文依据",
        "prompt": "请搭建前端双栏工作台：左侧管理已入库文档列表与上传入口，右侧实现流式逐字渲染对话、停止生成按钮以及可点击展开查看原文出处的引用徽章。"
      }
    ],
    "launchChecklist": [
      "已用知识库中完全不存在的问题测试，确认模型会诚实拒答不瞎编",
      "LLM_API_KEY 仅存于服务端环境变量，浏览器 Network 不可见",
      "已配置单次最大输出 Token 上限与接口速率限制（Rate Limit）",
      "上传大文档与超长提问时均有超时兜底与友好中文提示",
      "引用来源卡片能准确展开对应原始段落供用户核验"
    ]
  },
  {
    "id": "chrome-extension",
    "title": "Chrome 效率浏览器插件",
    "subtitle": "Manifest V3 侧边栏插件，支持网页划词总结与一键收藏灵感",
    "eta": "约半天上线",
    "difficulty": "进阶",
    "stack": [
      "Vite",
      "React",
      "TypeScript",
      "Manifest V3",
      "Chrome Side Panel API"
    ],
    "positioning": "浏览器插件是最容易切入真实高频工作流的产品形态。通过 Manifest V3 的 Side Panel 与 Content Script，几小时就能做出顺手的网页辅助工具。",
    "directoryTree": "vibe-chrome-ext/\n├── public/\n│   ├── manifest.json        # Manifest V3 权限与入口声明\n│   └── icon-128.png         # 插件图标\n├── src/\n│   ├── sidepanel/           # 侧边栏 React 主界面\n│   │   ├── App.tsx\n│   │   └── main.tsx\n│   ├── content/extract.ts   # 读取当前网页标题与选中正文\n│   └── background/sw.ts     # Service Worker 处理右键菜单与通信\n└── vite.config.ts           # 多入口打包配置",
    "prdTemplate": "# 轻量 PRD：网页灵感与要点提炼插件\n## 1. 核心体验\n- 点击插件图标打开浏览器右侧 Side Panel，自动读取当前标签页标题、URL 与选中文字；\n- 支持一键生成结构化要点或保存到本地收藏夹（chrome.storage.local），可导出 Markdown。\n## 2. 权限最小化原则\n- 仅申请 activeTab、sidePanel、storage 三个最小必要权限，不索取全网后台窥探权限，便于过审。",
    "stagePrompts": [
      {
        "step": 1,
        "title": "配置 Manifest V3 与最小权限",
        "goal": "一次配对打包结构，避免加载插件时报错",
        "prompt": "请生成符合 Chrome Manifest V3 规范的 public/manifest.json（启用 side_panel、activeTab、storage 权限）以及支持 sidepanel、background 和 content script 的 vite.config.ts 多入口配置。"
      },
      {
        "step": 2,
        "title": "实现网页正文提取与消息通信",
        "goal": "安全获取当前页面的标题、网址和划选文本",
        "prompt": "请编写 src/content/extract.ts 与 src/background/sw.ts：当用户点击侧边栏“抓取当前页”时，通过 chrome.tabs.sendMessage 提取页面标题、URL 与选中内容（未选中时提取正文前 3000 字），并处理不支持注入的 chrome:// 系统页面异常。"
      },
      {
        "step": 3,
        "title": "搭建紧凑优雅的 Side Panel 界面",
        "goal": "适配 360px 窄侧边栏宽度，操作一步直达",
        "prompt": "请实现 src/sidepanel/App.tsx：在 360px 窄宽度下提供“抓取当前页 → 编辑标签/笔记 → 保存到 chrome.storage.local → 一键复制/导出 Markdown”的完整闭环，支持暗黑模式。"
      },
      {
        "step": 4,
        "title": "本地加载实测与商店上架准备",
        "goal": "在 chrome://extensions 真机验证并打包 zip",
        "prompt": "请运行 npm run build 检查 dist/manifest.json 与脚本路径是否正确，并给我一份在 Chrome 开发者模式加载测试、以及准备 Chrome Web Store 隐私声明与截图的检查清单。"
      }
    ],
    "launchChecklist": [
      "manifest.json 仅申请最小必要权限，无多余 <all_urls> 声明",
      "在 chrome://extensions 开启开发者模式加载 dist/ 零报错",
      "在普通网页与 chrome:// 系统页分别点击按钮，均有正常反馈不崩溃",
      "侧边栏在 340px–420px 窄屏下按钮不重叠、文字不截断",
      "已准备 128×128 图标与清晰的插件隐私说明"
    ]
  }
];
