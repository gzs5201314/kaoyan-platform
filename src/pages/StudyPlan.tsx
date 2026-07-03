import { useState, useEffect } from 'react';
import { Plus, CalendarDays, TrendingUp, ArrowRight, BookOpen } from 'lucide-react';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import { useAppStore } from '../store';
import { planApi } from '../services/api';
import type { Plan } from '../types';

interface StudyPlanProps {
  onNavigate: (path: string) => void;
}

export default function StudyPlan({ onNavigate }: StudyPlanProps) {
  const [plans, setPlans] = useState<Plan[]>([]);
  const { setPlans: setStorePlans } = useAppStore();

  useEffect(() => {
    planApi.getAll().then((res) => {
      setPlans(res.data.length > 0 ? res.data : getDefaultPlans());
      setStorePlans(res.data.length > 0 ? res.data : getDefaultPlans());
    });
  }, [setStorePlans]);

  const getDefaultPlans = (): Plan[] => [
    {
      id: 1,
      title: '2025考研备考计划',
      description: '系统备考计划，目标院校：清华大学',
      targetDate: '2025-12-20',
      targetScore: 400,
      progress: 45,
      completedTasks: 45,
      totalTasks: 100,
      subjects: [],
      tasks: [],
    },
    {
      id: 2,
      title: '英语专项提升',
      description: '针对英语薄弱环节的专项训练',
      targetDate: '2025-06-30',
      targetScore: 80,
      progress: 60,
      completedTasks: 30,
      totalTasks: 50,
      subjects: [],
      tasks: [],
    },
  ];

  const getDaysLeft = (targetDate: string) => {
    const diff = new Date(targetDate).getTime() - Date.now();
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="备考计划" />

      <div className="pt-14 px-4">
        <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl p-4 text-white mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-accent-100">当前进度</p>
              <p className="text-3xl font-bold mt-1">45%</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <TrendingUp size={32} />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span>总体进度</span>
              <span>目标分数：400分</span>
            </div>
            <ProgressBar progress={45} color="accent" />
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-primary-800">我的计划</h2>
          <button
            onClick={() => onNavigate('/plan/create')}
            className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
          >
            <Plus size={18} />
            创建计划
          </button>
        </div>

        <div className="space-y-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => onNavigate(`/plan/${plan.id}`)}
              className="bg-white rounded-xl shadow-sm p-4 card-hover cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-primary-800">{plan.title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{plan.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2 py-1 bg-accent-100 text-accent-700 rounded-full">
                    {getDaysLeft(plan.targetDate)}天后
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-600">
                    截止: {plan.targetDate}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {plan.completedTasks}/{plan.totalTasks} 任务
                  </span>
                </div>
              </div>

              <ProgressBar progress={plan.progress} />

              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">目标分数</span>
                  <span className="text-sm font-semibold text-primary-600">{plan.targetScore}</span>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>

        {plans.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <BookOpen size={48} className="mb-4" />
            <p>还没有创建备考计划</p>
            <button
              onClick={() => onNavigate('/plan/create')}
              className="mt-4 btn-primary"
            >
              创建第一个计划
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
