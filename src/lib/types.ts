// Core data models for TechScroll AI

export type ReelCategory =
  | 'Programming Meme'
  | 'Career'
  | 'Hardware'
  | 'AI / Career'
  | 'DSA'
  | 'Cloud'
  | 'AI';

export type Intent = 'entertainment' | 'education' | 'career' | 'comparison';

export type InterestClusterId =
  | 'software-engineering'
  | 'artificial-intelligence'
  | 'developer-career'
  | 'dsa'
  | 'hardware'
  | 'cybersecurity'
  | 'cloud';

export interface InterestCluster {
  id: InterestClusterId;
  label: string;
  weight: number; // 0-100
  confidence: 'Low' | 'Medium' | 'High';
}

export interface Reel {
  id: string;
  title: string;
  category: ReelCategory;
  topic: string;
  intent: Intent;
  technicalDepth: number; // 0-100
  careerRelevance: number; // 0-100
  educationalValue: number; // 0-100
  entertainmentValue: number; // 0-100
  hypeScore: number; // 0-100, higher = more hype
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  relatedTopics: string[];
  // Semantic signal contributions per cluster (0-1)
  signals: Partial<Record<InterestClusterId, number>>;
  // Visual gradient for thumbnail
  gradient: string;
  emoji: string;
  // Initial watch progress for seeded state
  initialWatch?: number;
  hypeScoreVisible?: boolean;
}

export type InteractionType = 'watch' | 'like' | 'save' | 'not-interested';

export interface UserInteraction {
  reelId: string;
  type: InteractionType;
  progress: number; // 0-100
  timestamp: number;
}

export interface RecommendationReason {
  label: string;
  value: number; // percentage contribution
  detail: string;
}

export interface Recommendation {
  reel: Reel;
  match: number; // 0-100
  confidence: 'Low' | 'Medium' | 'High';
  reasons: RecommendationReason[];
  hypePenalty: number;
  explanation: string;
}

export interface AnalyticsEvent {
  id: string;
  timestamp: number;
  message: string;
  kind: 'analyze' | 'detect' | 'reject' | 'infer' | 'recommend' | 'feedback' | 'guard';
}

export interface ScoreBreakdown {
  similarity: number;
  behavior: number;
  educationalValue: number;
  careerRelevance: number;
  novelty: number;
  hypePenalty: number;
  final: number;
}
