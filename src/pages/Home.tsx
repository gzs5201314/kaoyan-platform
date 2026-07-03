import { useState, useEffect } from 'react';
import { Clock, TrendingUp, GraduationCap, BookOpen, ArrowRight, CalendarDays } from 'lucide-react';
import Header from '../components/Header';
import CollegeCard from '../components/CollegeCard';
import ArticleCard from '../components/ArticleCard';
import StatCard from '../components/StatCard';
import { useAppStore } from '../store';
import { collegeApi, articleApi, statisticsApi } from '../services/api';
import type { College, Article } from '../types';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [colleges, setColleges] = useState<College[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0 });
  const { favorites, addFavorite, removeFavorite, isFavorite } = useAppStore();

  useEffect(() => {
    const targetDate = new Date('2025-12-20').getTime();
    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      });
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    collegeApi.getAll({ limit: 4 }).then((res) => setColleges(res.data));
    articleApi.getAll({ limit: 3 }).then((res) => setArticles(res.data));
    statisticsApi.get().then((stats) => {
      useAppStore.getState().setStatistics(stats);
    });
  }, []);

  const handleFavorite = (college: College) => {
    const fav = favorites.find((f) => f.type === 'college' && f.targetId === college.id);
    if (fav) {
      removeFavorite(fav.id);
    } else {
      addFavorite({ type: 'college', targetId: college.id, id: Date.now() });
    }
  };

  const quickLinks = [
    { id: 'colleges', label: '院校查询', icon: GraduationCap, color: 'primary' },
    { id: 'plan', label: '备考计划', icon: BookOpen, color: 'accent' },
    { id: 'tools/calculator', label: '分数计算', icon: TrendingUp, color: 'success' },
    { id: 'tools/guide', label: '报考指南', icon: CalendarDays, color: 'blue' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="考研分析平台" showBell />

      <div className="pt-14">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white px-4 py-6 rounded-b-3xl">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={20} className="text-accent-300" />
            <span className="text-sm text-primary-100">2025年考研倒计时</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white">{countdown.days}</span>
              <span className="text-xs text-primary-200 mt-1">天</span>
            </div>
            <span className="text-2xl text-accent-300">:</span>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white">{countdown.hours}</span>
              <span className="text-xs text-primary-200 mt-1">时</span>
            </div>
            <span className="text-2xl text-accent-300">:</span>
            <div className="flex flex-col items-center">
              <span className="text-4xl font-bold text-white">{countdown.minutes}</span>
              <span className="text-xs text-primary-200 mt-1">分</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-primary-100">
            星光不问赶路人，时光不负有心人
          </p>
        </div>

        <div className="px-4 py-4">
          <div className="grid grid-cols-4 gap-3">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(`/${link.id}`)}
                  className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm card-hover"
                >
                  <div className={`w-10 h-10 rounded-lg bg-${link.color}-50 text-${link.color}-600 flex items-center justify-center`}>
                    <Icon size={20} />
                  </div>
                  <span className="text-xs text-gray-600">{link.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-primary-800">热门院校</h2>
            <button
              onClick={() => onNavigate('/colleges')}
              className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
            >
              查看更多
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="space-y-3">
            {colleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                isFavorite={isFavorite('college', college.id)}
                onFavorite={() => handleFavorite(college)}
                onClick={() => onNavigate(`/colleges/${college.id}`)}
              />
            ))}
          </div>
        </div>

        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-primary-800">考研资讯</h2>
            <button
              onClick={() => onNavigate('/tools/experiences')}
              className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
            >
              查看更多
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onClick={() => onNavigate(`/tools/experiences/${article.id}`)}
              />
            ))}
          </div>
        </div>

        <div className="px-4 mt-6">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">学习统计</h2>
          <div className="grid grid-cols-3 gap-3">
            <StatCard icon={Clock} value="320h" label="累计学习" color="primary" />
            <StatCard icon={BookOpen} value="180" label="完成任务" color="accent" />
            <StatCard icon={CalendarDays} value="45天" label="连续学习" color="success" />
          </div>
        </div>
      </div>
    </div>
  );
}
