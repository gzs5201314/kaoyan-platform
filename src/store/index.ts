import { create } from 'zustand';
import type { College, Article, Plan, Favorite, Statistics, User } from '../types';

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  
  colleges: College[];
  setColleges: (colleges: College[]) => void;
  
  articles: Article[];
  setArticles: (articles: Article[]) => void;
  
  plans: Plan[];
  setPlans: (plans: Plan[]) => void;
  addPlan: (plan: Plan) => void;
  updatePlan: (plan: Plan) => void;
  deletePlan: (id: number) => void;
  
  favorites: Favorite[];
  setFavorites: (favorites: Favorite[]) => void;
  addFavorite: (favorite: Favorite) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (type: Favorite['type'], targetId: number) => boolean;
  
  statistics: Statistics | null;
  setStatistics: (statistics: Statistics) => void;
  
  currentPlanId: number | null;
  setCurrentPlanId: (id: number | null) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: {
    id: 1,
    email: 'user@example.com',
    name: '考研学子',
    avatar: '',
  },
  setUser: (user) => set({ user }),
  
  colleges: [],
  setColleges: (colleges) => set({ colleges }),
  
  articles: [],
  setArticles: (articles) => set({ articles }),
  
  plans: [],
  setPlans: (plans) => set({ plans }),
  addPlan: (plan) => set((state) => ({ plans: [...state.plans, plan] })),
  updatePlan: (updatedPlan) => set((state) => ({
    plans: state.plans.map((plan) =>
      plan.id === updatedPlan.id ? updatedPlan : plan
    ),
  })),
  deletePlan: (id) => set((state) => ({ plans: state.plans.filter((p) => p.id !== id) })),
  
  favorites: [],
  setFavorites: (favorites) => set({ favorites }),
  addFavorite: (favorite) => set((state) => ({ favorites: [...state.favorites, favorite] })),
  removeFavorite: (id) => set((state) => ({ favorites: state.favorites.filter((f) => f.id !== id) })),
  isFavorite: (type, targetId) => {
    const { favorites } = get();
    return favorites.some((f) => f.type === type && f.targetId === targetId);
  },
  
  statistics: null,
  setStatistics: (statistics) => set({ statistics }),
  
  currentPlanId: null,
  setCurrentPlanId: (id) => set({ currentPlanId: id }),
}));
