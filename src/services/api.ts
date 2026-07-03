import axios from 'axios';
import { colleges, articles, examPhases, weeklyStudyData, monthlyStudyData } from '../data/mockData';
import type { College, Article, Plan, Favorite, Statistics } from '../types';

const API_BASE = (import.meta.env.VITE_API_BASE as string) || '/api';

export const collegeApi = {
  getAll: async (params?: {
    keyword?: string;
    region?: string;
    type?: string;
    major?: string;
    page?: number;
    limit?: number;
  }) => {
    try {
      const response = await axios.get(`${API_BASE}/colleges`, { params });
      return response.data;
    } catch {
      let filtered = colleges;
      const keyword = params?.keyword || '';
      const region = params?.region || '';
      const type = params?.type || '';
      if (keyword) {
        filtered = filtered.filter((c) =>
          c.name.includes(keyword) ||
          c.majors.some((m) => m.name.includes(keyword))
        );
      }
      if (region) {
        filtered = filtered.filter((c) => c.region === region);
      }
      if (type) {
        filtered = filtered.filter((c) => c.type === type);
      }
      return {
        data: filtered,
        total: filtered.length,
        page: params?.page || 1,
        limit: params?.limit || 10,
      };
    }
  },

  getById: async (id: number): Promise<College> => {
    try {
      const response = await axios.get(`${API_BASE}/colleges/${id}`);
      return response.data;
    } catch {
      return colleges.find((c) => c.id === id) || colleges[0];
    }
  },
};

export const articleApi = {
  getAll: async (params?: { category?: string; page?: number; limit?: number }) => {
    try {
      const response = await axios.get(`${API_BASE}/articles`, { params });
      return response.data;
    } catch {
      let filtered = articles;
      if (params?.category) {
        filtered = filtered.filter((a) => a.category === params.category);
      }
      return {
        data: filtered,
        total: filtered.length,
        page: params?.page || 1,
        limit: params?.limit || 10,
      };
    }
  },

  getById: async (id: number): Promise<Article> => {
    try {
      const response = await axios.get(`${API_BASE}/articles/${id}`);
      return response.data;
    } catch {
      return articles.find((a) => a.id === id) || articles[0];
    }
  },
};

export const planApi = {
  getAll: async (): Promise<{ data: Plan[] }> => {
    try {
      const response = await axios.get(`${API_BASE}/plans`);
      return response.data;
    } catch {
      return { data: [] };
    }
  },

  getById: async (id: number): Promise<Plan> => {
    try {
      const response = await axios.get(`${API_BASE}/plans/${id}`);
      return response.data;
    } catch {
      return {
        id,
        title: '2025考研备考计划',
        description: '系统备考计划，目标院校：清华大学',
        targetDate: '2025-12-20',
        targetScore: 400,
        progress: 45,
        completedTasks: 45,
        totalTasks: 100,
        subjects: [
          { id: 1, name: '政治', dailyHours: 2, targetScore: 75, progress: 50 },
          { id: 2, name: '英语', dailyHours: 2.5, targetScore: 80, progress: 40 },
          { id: 3, name: '数学', dailyHours: 3, targetScore: 120, progress: 55 },
          { id: 4, name: '专业课', dailyHours: 2.5, targetScore: 125, progress: 35 },
        ],
        tasks: [
          { id: 1, content: '马原第一章复习', date: '2024-01-15', completed: true, subject: '政治' },
          { id: 2, content: '英语阅读理解练习', date: '2024-01-15', completed: true, subject: '英语' },
          { id: 3, content: '高数极限部分复习', date: '2024-01-15', completed: false, subject: '数学' },
          { id: 4, content: '专业课第一章笔记', date: '2024-01-15', completed: false, subject: '专业课' },
        ],
      };
    }
  },

  create: async (plan: Omit<Plan, 'id' | 'progress' | 'completedTasks' | 'totalTasks'>): Promise<Plan> => {
    try {
      const response = await axios.post(`${API_BASE}/plans`, plan);
      return response.data;
    } catch {
      return {
        ...plan,
        id: Date.now(),
        progress: 0,
        completedTasks: 0,
        totalTasks: 0,
        tasks: [],
      };
    }
  },

  update: async (plan: Plan): Promise<Plan> => {
    try {
      const response = await axios.put(`${API_BASE}/plans/${plan.id}`, plan);
      return response.data;
    } catch {
      return plan;
    }
  },

  delete: async (id: number): Promise<void> => {
    try {
      await axios.delete(`${API_BASE}/plans/${id}`);
    } catch {
    }
  },

  toggleTask: async (planId: number, taskId: number): Promise<{ success: boolean; taskId: number; completed: boolean }> => {
    try {
      const response = await axios.put(`${API_BASE}/plans/${planId}/tasks/${taskId}/toggle`);
      return response.data;
    } catch {
      return { success: true, taskId, completed: true };
    }
  },
};

export const favoriteApi = {
  getAll: async (): Promise<{ colleges: Partial<College>[]; articles: Partial<Article>[] }> => {
    try {
      const response = await axios.get(`${API_BASE}/favorites`);
      return response.data;
    } catch {
      return { colleges: [], articles: [] };
    }
  },

  add: async (favorite: Omit<Favorite, 'id'>): Promise<Favorite> => {
    try {
      const response = await axios.post(`${API_BASE}/favorites`, favorite);
      return response.data;
    } catch {
      return { ...favorite, id: Date.now() };
    }
  },

  remove: async (id: number): Promise<void> => {
    try {
      await axios.delete(`${API_BASE}/favorites/${id}`);
    } catch {
    }
  },
};

export const statisticsApi = {
  get: async (): Promise<Statistics> => {
    try {
      const response = await axios.get(`${API_BASE}/statistics`);
      return response.data;
    } catch {
      return {
        totalStudyDays: 45,
        totalTasksCompleted: 180,
        totalStudyHours: 320,
        weeklyData: weeklyStudyData,
        monthlyData: monthlyStudyData,
      };
    }
  },
};

export const examGuideApi = {
  getPhases: () => examPhases,
};

export const scoreCalculatorApi = {
  matchColleges: (scores: { [key: string]: number }) => {
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    return colleges.filter((c) => {
      const avgScore = c.scores.reduce((sum, s) => sum + s.score, 0) / c.scores.length;
      return totalScore >= avgScore - 20;
    });
  },
};
