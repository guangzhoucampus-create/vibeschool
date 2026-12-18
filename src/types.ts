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
