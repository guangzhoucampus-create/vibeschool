import type { Concept, ConceptCategory } from '../types';
import { CONCEPTS_PART_1 } from './conceptsPart1';
import { CONCEPTS_PART_2 } from './conceptsPart2';

export const CONCEPT_CATEGORIES: ConceptCategory[] = [
  {
    "id": "llm-fundamentals",
    "name": "大模型底层原理",
    "shortName": "底层原理",
    "description": "搞懂 Token、上下文窗口、温度与幻觉，建立对大模型最准确的直觉。",
    "accent": "from-cyan-500 to-sky-500"
  },
  {
    "id": "prompt-context",
    "name": "Prompt 与上下文工程",
    "shortName": "上下文工程",
    "description": "从单句提问进阶到系统化的规则文件、SPEC 规格与 RAG 检索增强。",
    "accent": "from-sky-500 to-blue-500"
  },
  {
    "id": "vibe-workflow",
    "name": "Vibe Coding 核心工作流",
    "shortName": "核心工作流",
    "description": "拆解需求、微步提交、Diff 审查、回滚与排错闭环的日常工程节奏。",
    "accent": "from-blue-500 to-indigo-500"
  },
  {
    "id": "ai-ide-tools",
    "name": "AI 编程工具与 IDE 生态",
    "shortName": "工具与 IDE",
    "description": "摸清 AI IDE、CLI Agent、云端原型与模型路由各自的最佳发力场景。",
    "accent": "from-indigo-500 to-violet-500"
  },
  {
    "id": "fullstack-deploy",
    "name": "全栈架构与数据库部署",
    "shortName": "全栈部署",
    "description": "打通前后端接口、PostgreSQL/Supabase、鉴权与自动化上线流水线。",
    "accent": "from-violet-500 to-purple-500"
  },
  {
    "id": "agent-mcp",
    "name": "Agent、MCP 与自动化生态",
    "shortName": "Agent & MCP",
    "description": "理解工具调用、MCP 标准、Skill 技能封装、多智能体与人机确认边界。",
    "accent": "from-purple-500 to-fuchsia-500"
  },
  {
    "id": "security-ops",
    "name": "安全、成本与上线运营",
    "shortName": "安全与运营",
    "description": "防密钥泄漏、限流省钱、行级权限、SEO 分享卡片与线上优雅容错。",
    "accent": "from-fuchsia-500 to-pink-500"
  }
];

export const CONCEPTS: Concept[] = [...CONCEPTS_PART_1, ...CONCEPTS_PART_2];
