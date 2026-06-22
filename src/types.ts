export interface FunnelProject {
  id: string;
  name: string;
  url: string;
  industry: string;
  automations: string[];
  description: string;
  features: string[];
}

export interface PipelineNode {
  id: string;
  label: string;
  type: 'trigger' | 'action' | 'condition' | 'delay' | 'split';
  details?: string;
  template?: {
    subject?: string;
    body: string;
  };
  tags?: string[];
  duration?: string;
  subNodes?: PipelineNode[];
}

export interface AutomationProject {
  id: string;
  name: string;
  category: 'GoHighLevel' | 'n8n' | 'API Integration Systems' | 'Other';
  campaignName: string;
  platforms: string[];
  description: string;
  brief: string;
  storage?: string;
  limits?: string[];
  flowchart: PipelineNode[];
  rateLimitsInfo?: string;
  tags?: string[];
}

export interface VoiceAgentProject {
  id: string;
  name: string;
  role: string;
  businessName: string;
  location: string;
  systemPrompt: string;
  knowledgeBase: string;
  dialogExample: {
    user: string;
    agent: string;
  }[];
}

export interface APIIntegrationProject {
  id: string;
  name: string;
  source: string;
  target: string;
  tool: string;
  description: string;
  syncDirection: string;
  fields: {
    sourceField: string;
    targetField: string;
    required: boolean;
    syncNotes?: string;
  }[];
  architectureNotes?: string[];
  setupSteps?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  timeline: string;
  location: string;
  points: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}
