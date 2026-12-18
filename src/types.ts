export type DifficultyLevel = '入门' | '进阶' | '架构';

export type ConceptCategoryId =
  | 'llm-fundamentals'
  | 'prompt-context'
  | 'vibe-workflow'
  | 'ai-ide-tools'
  | 'fullstack-deploy'
  | 'agent-mcp'
  | 'security-ops';

export interface ConceptCategory {
  id: ConceptCategoryId;
  name: string;
  shortName: string;
  description: string;
  accent: string;
}

export interface Concept {
  id: string;
  term: string;
  title: string;
  category: ConceptCategoryId;
  level: DifficultyLevel;
  oneLiner: string;
  deepDive: string;
  vibeTip: string;
  examplePrompt: string;
  relatedIds: string[];
}

export interface Lesson {
  id: number;
  stage: number;
  stageTitle: string;
  title: string;
  subtitle: string;
  duration: string;
  goals: string[];
  mindset: string;
  promptTemplate: string;
  commonMistake: string;
  microTask: string;
}

export interface Pitfall {
  id: string;
  title: string;
  symptom: string;
  fix: string;
  tag: string;
}

export interface GoldenPrompt {
  id: string;
  title: string;
  scenario: string;
  prompt: string;
}

export interface AiTool {
  id: string;
  name: string;
  category: 'AI IDE' | 'CLI Agent' | '云端原型' | '插件辅助';
  tagline: string;
  bestFor: string[];
  pricing: string;
  budgetTier: 'free' | 'standard' | 'pro';
  skillFit: ('zero' | 'builder' | 'engineer')[];
  goalFit: ('prototype' | 'fullstack' | 'automation')[];
  strengths: string[];
  watchOut: string;
}

export interface BlueprintStagePrompt {
  step: number;
  title: string;
  goal: string;
  prompt: string;
}

export interface ProjectBlueprint {
  id: string;
  title: string;
  subtitle: string;
  eta: string;
  difficulty: DifficultyLevel;
  stack: string[];
  positioning: string;
  directoryTree: string;
  prdTemplate: string;
  stagePrompts: BlueprintStagePrompt[];
  launchChecklist: string[];
}

export type ModelArchetypeId =
  | 'reasoning'
  | 'coding'
  | 'fast'
  | 'long-context'
  | 'local-open';

export interface ModelFamily {
  id: ModelArchetypeId;
  name: string;
  examples: string;
  badge: string;
  contextWindow: string;
  costTier: '低' | '中' | '高' | '本地免费';
  speed: '极快' | '快' | '中等（含思考）';
  strengths: string[];
  bestUse: string;
  avoidWhen: string;
}

export interface ModelScenario {
  id: string;
  label: string;
  description: string;
  primaryId: ModelArchetypeId;
  secondaryId: ModelArchetypeId;
  workflowTip: string;
}

export interface SetupStep {
  id: string;
  step: number;
  title: string;
  why: string;
  macCommand: string;
  winCommand: string;
  verifyHint: string;
}

export type ErrorCategory = '环境安装' | '依赖报错' | 'Git 冲突' | '部署上线';

export interface ErrorRescueItem {
  id: string;
  code: string;
  title: string;
  category: ErrorCategory;
  symptom: string;
  cause: string;
  fixCommand: string;
  aiPrompt: string;
}

export type TemplateCategory = '项目规则' | '需求文档' | '排错审查' | '上线清单';

export interface StarterTemplate {
  id: string;
  title: string;
  filename: string;
  category: TemplateCategory;
  description: string;
  bestFor: string;
  content: string;
}

export interface QuizQuestion {
  id: string;
  stage: number;
  stageTitle: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
