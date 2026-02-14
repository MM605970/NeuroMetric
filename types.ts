export enum Dimension {
  AttentionalControl = '注意力控制',
  WorkingMemory = '工作记忆',
  CognitiveFlexibility = '认知灵活性',
  InhibitoryControl = '冲动抑制',
  EmotionalRegulation = '情绪调节',
  DecisionMaking = '决策能力',
  PlanningOrganization = '计划与组织',
  SocialCognition = '社会认知'
}

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
}

export interface AssessmentResult {
  dimensionResults: Record<Dimension, number>; // 0-100 score
  rawScores: Record<Dimension, number>;
  totalScore: number;
}

export type AnswersMap = Record<number, number>; // questionId -> score (1-5)

export interface AIAnalysisResponse {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}