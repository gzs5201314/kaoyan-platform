export interface College {
  id: number;
  name: string;
  logo: string;
  region: string;
  type: string;
  tier: string;
  description: string;
  acceptanceRate: number;
  employmentRate: number;
  majors: Major[];
  scores: Score[];
}

export interface Major {
  id: number;
  name: string;
  code: string;
}

export interface Score {
  year: number;
  score: number;
  type: string;
}

export interface Article {
  id: number;
  title: string;
  summary: string;
  content: string;
  cover: string;
  category: string;
  views: number;
  likes: number;
  author: string;
  createdAt: string;
}

export interface Plan {
  id: number;
  title: string;
  description: string;
  targetDate: string;
  targetScore: number;
  progress: number;
  completedTasks: number;
  totalTasks: number;
  subjects: Subject[];
  tasks: Task[];
  status?: 'active' | 'completed' | 'paused';
  createdAt?: string;
}

export interface Subject {
  id: number;
  name: string;
  dailyHours: number;
  targetScore: number;
  progress: number;
}

export interface Task {
  id: number;
  content: string;
  date: string;
  completed: boolean;
  subject: string;
}

export interface Favorite {
  id: number;
  type: 'college' | 'article' | 'major';
  targetId: number;
}

export interface Statistics {
  totalStudyDays: number;
  totalTasksCompleted: number;
  totalStudyHours: number;
  weeklyData: { date: string; hours: number; tasks: number }[];
  monthlyData: { month: string; hours: number; tasks: number }[];
}

export interface User {
  id: number;
  email: string;
  name: string;
  avatar: string;
}

export type ExamPhase = {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: string;
};
