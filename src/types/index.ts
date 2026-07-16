export type SubscriptionTier = "free" | "pro" | "enterprise";

export type InterviewDifficulty = "easy" | "medium" | "hard";

export type InterviewStatus =
  | "draft"
  | "generating"
  | "ready"
  | "in_progress"
  | "completed"
  | "failed";

export type AIProvider = "openai" | "anthropic" | "google";

export interface InterviewQuestion {
  question: string;
  difficulty: string;
  category: string;
  expectedAnswer?: string;
  hints: string[];
  evaluationRubric?: string;
  timeLimit: number;
  followUp?: string;
}

export interface GeneratedInterview {
  questions: InterviewQuestion[];
  difficulty: InterviewDifficulty;
  evaluationCriteria: string[];
}

export interface FeedbackScores {
  overallScore: number;
  communication: number;
  confidence: number;
  technicalKnowledge: number;
  problemSolving: number;
  behavior: number;
}

export interface QuestionFeedback {
  questionId: string;
  score: number;
  feedback: string;
  suggestions: string[];
}

export interface InterviewFeedback extends FeedbackScores {
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  questionFeedback: QuestionFeedback[];
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: string;
}

export interface PricingPlan {
  id: SubscriptionTier;
  name: string;
  description: string;
  price: number;
  interval: "month" | "year";
  features: string[];
  interviewLimit: number;
  highlighted?: boolean;
}
