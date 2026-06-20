export type ActionCategory = 'wellness' | 'productivity' | 'social' | 'learning' | 'creative';

type Difficulty = 'easy' | 'medium' | 'hard';

type Status = 'available' | 'completed' | 'locked';

export interface ActionItem {
  id: string;
  title: string;
  category: ActionCategory;
  description: string;
  reward: number;
  difficulty: Difficulty;
  duration: string;
  status: Status;
  progress: number;
  tags: string[];
  details: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  unlocked: boolean;
}

export interface CompletionRecord {
  actionId: string;
  title: string;
  reward: number;
  date: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  level: number;
  points: number;
  streak: number;
  nextLevelPoints: number;
  achievements: Achievement[];
  completedActions: CompletionRecord[];
}

export interface LeaderboardUser {
  id: string;
  name: string;
  points: number;
  level: number;
}
