import type {
  ErrorRescueItem,
  ModelFamily,
  ModelScenario,
  SetupStep,
} from '../types';

export const MODEL_FAMILIES: ModelFamily[] = [
  {
    "id": "reasoning",
    "name": "旗舰推理模型",
    "examples": "Claude Opus / OpenAI o3 / DeepSeek-R1",
    "badge": "架构与排错王牌",
    "contextWindow": "200K+",
    "costTier": "高",
    "speed": "中等（含思考）",
    "strengths": [
      "多步深度逻辑推演",
      "跨文件架构权衡",
      "疑难竞态与隐蔽 Bug 定位"
    ],
    "bestUse": "写 PRD 与技术方案、设计数据库与权限边界、修连改两轮都没解决的顽固 Bug。",
    "avoidWhen": "改个按钮颜色、补文案、做批量简单格式转换（杀鸡用牛刀，又慢又贵）。"
  },
  {
    "id": "coding",
    "name": "主力工程编码模型",
    "examples": "Claude Sonnet / GPT-5 / Gemini Pro",
    "badge": "日常主力 80% 场景",
    "contextWindow": "200K – 1M",
    "costTier": "中",
    "speed": "快",
    "strengths": [
      "代码一次通过率极高",
      "工具调用与多文件编辑稳健",
      "前后端全栈审美均衡"
    ],
    "bestUse": "日常功能开发、组件拆分、接口联调、写单元测试与常规重构。",
    "avoidWhen": "需要每秒处理上百条低价值分类的高频线上接口。"
  },
  {
    "id": "fast",
    "name": "高性价比快速模型",
    "examples": "GPT-mini / Gemini Flash / DeepSeek-V3",
    "badge": "极速省钱首选",
    "contextWindow": "128K – 1M",
    "costTier": "低",
    "speed": "极快",
    "strengths": [
      "首字延迟极低（秒出）",
      "百万 Token 价格低至主流档 1/10",
      "适合高并发线上业务"
    ],
    "bestUse": "产品上线后的高频用户接口、摘要提取、标签分类、简单文案润色与 Tab 补全。",
    "avoidWhen": "一次改动十几个核心文件或从零设计复杂状态机。"
  },
  {
    "id": "long-context",
    "name": "超长上下文与多模态模型",
    "examples": "Gemini Pro (1M+) / 视觉多模态旗舰",
    "badge": "读长文档与看图利器",
    "contextWindow": "1M – 2M",
    "costTier": "中",
    "speed": "快",
    "strengths": [
      "直接吞下整份开源库文档或长视频",
      "看设计稿截图还原前端页面极准",
      "跨多份 PDF 对比总结"
    ],
    "bestUse": "把整套 API 文档/竞品录屏/UI 设计稿丢进去做精准还原与全局信息抽取。",
    "avoidWhen": "把超长上下文当垃圾桶每轮重复发，导致输入账单暴涨。"
  },
  {
    "id": "local-open",
    "name": "开源与本地部署模型",
    "examples": "Qwen Coder / Llama / DeepSeek 开源权重",
    "badge": "隐私可控与离线",
    "contextWindow": "32K – 128K",
    "costTier": "本地免费",
    "speed": "快",
    "strengths": [
      "数据 100% 不出内网或本机",
      "无按量 API 账单焦虑",
      "可针对垂类做私有微调"
    ],
    "bestUse": "企业涉密内网代码辅助、离线环境开发、隐私敏感文档处理。",
    "avoidWhen": "本机显存不足却硬跑超大参数模型，或需要最前沿复杂 Agent 规划能力。"
  }
];

export const MODEL_SCENARIOS: ModelScenario[] = [
  {
    "id": "arch",
    "label": "复杂架构设计与疑难排错",
    "description": "敲定数据库 Schema、鉴权方案，或者遇到连修两轮都没搞定的诡异 Bug。",
    "primaryId": "reasoning",
    "secondaryId": "coding",
    "workflowTip": "先用旗舰推理模型开启 Plan Mode 输出完整根因与方案，确认后再切回主力编码模型落地写代码。"
  },
  {
    "id": "daily-code",
    "label": "日常全栈功能迭代（80% 时间）",
    "description": "写 React 页面、接 REST/Supabase 接口、多文件联动改需求。",
    "primaryId": "coding",
    "secondaryId": "fast",
    "workflowTip": "主力编码模型负责多文件 Composer 实现，局部小改文案和样式可随时切快速模型提速。"
  },
  {
    "id": "ui-proto",
    "label": "对照设计稿还原高颜值前端",
    "description": "手里有截图、草图或参考界面，想快速做出高质感响应式网页。",
    "primaryId": "coding",
    "secondaryId": "long-context",
    "workflowTip": "把截图直接贴给多模态能力强的主力模型，先定配色与布局骨架，再逐区块精修细节。"
  },
  {
    "id": "long-doc",
    "label": "吃透庞大代码库或百页文档",
    "description": "刚接手陌生开源项目，或要对照几十页接口文档做集成。",
    "primaryId": "long-context",
    "secondaryId": "reasoning",
    "workflowTip": "先用超长上下文模型提炼出一份 2 页纸核心地图（SPEC.md），后续编码只挂载地图与相关文件。"
  },
  {
    "id": "prod-api",
    "label": "产品上线后的高频 AI 接口",
    "description": "每天要处理上万次用户请求，对响应速度和月度 API 账单非常敏感。",
    "primaryId": "fast",
    "secondaryId": "coding",
    "workflowTip": "80% 简单请求走快速低价模型 + Prompt Caching，仅对付费高价值复杂任务路由到旗舰模型。"
  }
];

export const SETUP_STEPS: SetupStep[] = [
  {
    "id": "node",
    "step": 1,
    "title": "安装 Node.js（LTS 长期支持版）",
    "why": "现代前端框架（Vite / React / Next.js）和绝大多数 AI CLI 工具都依赖 Node.js 与 npm 运行。",
    "macCommand": "brew install node@22 && node -v && npm -v",
    "winCommand": "winget install OpenJS.NodeJS.LTS\n# 安装完重开终端后验证：\nnode -v && npm -v",
    "verifyHint": "终端正常打印出 v20.x 或 v22.x 以上的版本号即表示成功。"
  },
  {
    "id": "git",
    "step": 2,
    "title": "安装 Git 并配置提交者身份",
    "why": "Git 是 Vibe Coding 的安全绳——每跑通一个功能立刻存档，AI 改乱随时一键回滚。",
    "macCommand": "git --version\ngit config --global user.name \"你的名字\"\ngit config --global user.email \"你的GitHub邮箱\"",
    "winCommand": "winget install Git.Git\n# 重开终端后配置：\ngit config --global user.name \"你的名字\"\ngit config --global user.email \"你的GitHub邮箱\"",
    "verifyHint": "运行 git config --global --list 能看到你设置的 name 和 email。"
  },
  {
    "id": "ide",
    "step": 3,
    "title": "安装主力 AI 编程工具（二选一或搭配）",
    "why": "图形界面首选 Cursor / Windsurf，喜欢终端深度自动化可搭配 Claude Code。",
    "macCommand": "# 1. 前往 cursor.com 下载安装 AI IDE\n# 2. 可选安装终端 Agent：\nnpm install -g @anthropic-ai/claude-code",
    "winCommand": "# 1. 前往 cursor.com 下载 Windows 安装包\n# 2. 可选在 PowerShell 安装终端 Agent：\nnpm install -g @anthropic-ai/claude-code",
    "verifyHint": "打开任意项目文件夹，能正常唤起侧边栏对话或终端命令。"
  },
  {
    "id": "env",
    "step": 4,
    "title": "建好第一个本地项目与 .env 安全规范",
    "why": "第一天就养成“密钥放 .env.local、绝不提交进 Git”的铁律，永绝账单被刷风险。",
    "macCommand": "npm create vite@latest my-first-app -- --template react-ts\ncd my-first-app && npm install\necho \".env.local\" >> .gitignore\nnpm run dev",
    "winCommand": "npm create vite@latest my-first-app -- --template react-ts\ncd my-first-app; npm install\nAdd-Content .gitignore \".env.local\"\nnpm run dev",
    "verifyHint": "浏览器打开终端给出的 http://localhost:5173 能看到实时页面。"
  },
  {
    "id": "deploy",
    "step": 5,
    "title": "推送 GitHub 并拿到第一个公网链接",
    "why": "只有发给朋友点得开的网址才算真正上线。用 GitHub CLI 两行命令就能创建并推送仓库。",
    "macCommand": "brew install gh && gh auth login\ngit init -b main && git add -A && git commit -m \"init\"\ngh repo create my-first-app --public --source=. --push",
    "winCommand": "winget install GitHub.cli\ngh auth login\ngit init -b main; git add -A; git commit -m \"init\"\ngh repo create my-first-app --public --source=. --push",
    "verifyHint": "打开返回的 GitHub 仓库链接，导入 Vercel 或开启 GitHub Pages 即可公网访问。"
  }
];

export const ERROR_RESCUES: ErrorRescueItem[] = [
  {
    "id": "cmd-not-found",
    "code": "command not found: node / npm / git",
    "title": "终端找不到命令",
    "category": "环境安装",
    "symptom": "明明刚点完安装包，在终端里敲 node -v 却提示 command not found 或“不是内部或外部命令”。",
    "cause": "刚安装完程序时当前终端窗口还没加载新的 PATH 环境变量，或安装时未勾选加入 PATH。",
    "fixCommand": "# 1. 先彻底关闭并重新打开终端窗口\n# 2. 检查路径：\nwhich node   # macOS/Linux\nwhere node   # Windows",
    "aiPrompt": "我在【macOS/Windows】安装完 Node.js 后终端提示 command not found。我当前的 shell 是【zsh/PowerShell】，请给我一步步检查和修复 PATH 环境变量的命令。"
  },
  {
    "id": "eacces",
    "code": "EACCES: permission denied",
    "title": "权限不足拒绝写入",
    "category": "环境安装",
    "symptom": "执行 npm install -g 时爆出一大片红色 EACCES 权限错误。",
    "cause": "试图向系统受保护的全局目录写入文件。不要习惯性到处加 sudo，容易把目录权限搞乱。",
    "fixCommand": "# 推荐改用用户级目录或 nvm 管理 Node：\nmkdir -p ~/.npm-global\nnpm config set prefix '~/.npm-global'",
    "aiPrompt": "运行 npm 全局安装时报错 EACCES: permission denied，请帮我安全配置用户级 npm 全局目录，不要让我用 sudo 硬装。"
  },
  {
    "id": "eresolve",
    "code": "npm ERR! code ERESOLVE",
    "title": "依赖版本冲突装不上包",
    "category": "依赖报错",
    "symptom": "安装新插件时提示 Could not resolve dependency / peerDependency 冲突。",
    "cause": "某个旧插件声明的 React 或 Vite 兼容版本范围比你当前安装的版本略低。",
    "fixCommand": "# 优先确认该库是否有新版；确认兼容后可临时使用：\nnpm install --legacy-peer-deps",
    "aiPrompt": "我在安装依赖时遇到 ERESOLVE 版本冲突，以下是 package.json 和完整报错。请帮我判断应该换用哪个兼容版本，而不是盲目强制覆盖。"
  },
  {
    "id": "port-in-use",
    "code": "EADDRINUSE: address already in use :5173",
    "title": "本地端口被占用",
    "category": "依赖报错",
    "symptom": "启动本地开发服务失败，提示 5173 或 3000 端口已经被别的进程占着。",
    "cause": "上次开的终端服务没有 Ctrl+C 停掉，仍在后台运行。",
    "fixCommand": "# 方式1：换个端口启动\nnpm run dev -- --port 5174\n# 方式2（macOS/Linux 查找并结束占用进程）：\nlsof -i :5173",
    "aiPrompt": "本地启动开发服务器提示端口 5173 被占用（EADDRINUSE），请告诉我在【macOS/Windows】下如何安全查出并停掉残留进程。"
  },
  {
    "id": "git-conflict",
    "code": "CONFLICT (content): Merge conflict",
    "title": "Git 合并冲突满屏 <<< === >>>",
    "category": "Git 冲突",
    "symptom": "git pull 或合并分支后文件里出现 <<<<<<< HEAD 标记，代码直接编译报错。",
    "cause": "同一个文件的同一区域在两处都被修改了，Git 不敢替你决定保留哪一边。",
    "fixCommand": "# 查看冲突文件列表：\ngit status\n# 若想放弃本次合并回到合并前：\ngit merge --abort",
    "aiPrompt": "以下文件出现了 Git Merge Conflict，请先向我解释 HEAD 和传入分支各自改了什么，再帮我保留两边都需要的逻辑并清理掉冲突标记。"
  },
  {
    "id": "cors-err",
    "code": "Blocked by CORS policy",
    "title": "浏览器拦截跨域请求",
    "category": "部署上线",
    "symptom": "用 curl 测试接口正常，一到浏览器 fetch 就报红色 CORS 跨域错误。",
    "cause": "浏览器的同源安全策略阻止前端直接读取未配置放行响应头的第三方域名接口。",
    "fixCommand": "# 正确解法在服务端（或 Vite 开发代理 / Vercel Serverless 转发）\n# 前端加 mode: 'no-cors' 无法拿到响应体，切勿乱加",
    "aiPrompt": "我的前端在调用外部 API 时遇到 Blocked by CORS policy。请帮我用服务端代理路由（或开发期 Vite proxy）优雅转发这个请求，避免暴露密钥与跨域报错。"
  },
  {
    "id": "spa-404",
    "code": "上线后白屏 / 图片 404 / 刷新子路由 404",
    "title": "本地正常，一部署就白屏或 404",
    "category": "部署上线",
    "symptom": "localhost 跑得好好的，推到 GitHub Pages 或 Vercel 后静态图片裂开，或者刷新页面直接 404。",
    "cause": "静态资源写了绝对根路径 /logo.jpg（在子路径 /repo/ 下失效），或未配置 SPA 回退到 index.html。",
    "fixCommand": "# 1. vite.config.ts 中设置 base: './'\n# 2. 图片引用改为 ./logo.jpg\n# 3. Vercel 添加 vercel.json rewrites 指向 /index.html",
    "aiPrompt": "我的 Vite React 应用部署后出现静态资源 404 / 刷新页面 404，请帮我检查 vite.config.ts 的 base 配置、所有图片路径与 SPA 路由回退配置。"
  },
  {
    "id": "leaked-key",
    "code": "不小心把 .env 或 API Key 推上了公开 GitHub",
    "title": "密钥误提交急救",
    "category": "Git 冲突",
    "symptom": "收到 GitHub Secret Scanning 邮件告警，或发现刚 push 的代码里带着真实密钥。",
    "cause": "没有先把 .env 加入 .gitignore，或者在组件里硬编码了测试 Key。",
    "fixCommand": "# 第一秒：立刻去服务商后台吊销(Revoke)旧 Key 并重新生成！\n# 第二步：把 .env 加入 .gitignore 并从跟踪移除：\ngit rm --cached .env",
    "aiPrompt": "我不小心把一个测试 API Key 提交到了 Git 仓库。我已经去平台吊销了旧 Key，请帮我把代码改为安全读取环境变量、补全 .gitignore 与 .env.example。"
  }
];
