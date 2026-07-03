import { useState, useEffect } from 'react';
import { Heart, MapPin, Building2, TrendingUp, Users, BookOpen, ArrowRight } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import Header from '../components/Header';
import { useAppStore } from '../store';
import { collegeApi } from '../services/api';
import type { College } from '../types';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface CollegeDetailProps {
  id: number;
  onNavigate: (path: string) => void;
  onBack: () => void;
}

export default function CollegeDetail({ id, onNavigate, onBack }: CollegeDetailProps) {
  const [college, setCollege] = useState<College | null>(null);
  const { favorites, addFavorite, removeFavorite, isFavorite } = useAppStore();

  useEffect(() => {
    collegeApi.getById(id).then(setCollege);
  }, [id]);

  const handleFavorite = () => {
    if (!college) return;
    const fav = favorites.find((f) => f.type === 'college' && f.targetId === college.id);
    if (fav) {
      removeFavorite(fav.id);
    } else {
      addFavorite({ type: 'college', targetId: college.id, id: Date.now() });
    }
  };

  if (!college) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  const scoreData = college.scores.filter((s) => s.type === '工学');
  const chartData = {
    labels: scoreData.map((s) => `${s.year}年`),
    datasets: [
      {
        label: '分数线',
        data: scoreData.map((s) => s.score),
        fill: true,
        backgroundColor: 'rgba(30, 58, 95, 0.1)',
        borderColor: '#1e3a5f',
        tension: 0.4,
        pointBackgroundColor: '#f59e0b',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e3a5f',
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 340,
        ticks: { stepSize: 10 },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="院校详情" showBack onBack={onBack} />

      <div className="pt-14">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 px-4 py-6 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                <Building2 size={32} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{college.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 bg-accent-500 rounded-full">
                    {college.tier}
                  </span>
                  <span className="text-sm text-primary-200 flex items-center gap-1">
                    <MapPin size={14} />
                    {college.region}
                  </span>
                  <span className="text-sm text-primary-200">{college.type}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleFavorite}
              className={`p-3 rounded-full transition-all duration-300 ${
                isFavorite('college', college.id)
                  ? 'bg-red-500 text-white'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Heart size={22} fill={isFavorite('college', college.id) ? 'currentColor' : 'none'} />
            </button>
          </div>
          <p className="mt-4 text-sm text-primary-100">{college.description}</p>
        </div>

        <div className="px-4 py-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-lg bg-accent-50 flex items-center justify-center mb-2">
                <TrendingUp size={20} className="text-accent-600" />
              </div>
              <p className="text-lg font-bold text-primary-800">{college.acceptanceRate}%</p>
              <p className="text-xs text-gray-500">报录比</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-lg bg-green-50 flex items-center justify-center mb-2">
                <Users size={20} className="text-green-600" />
              </div>
              <p className="text-lg font-bold text-primary-800">{college.employmentRate}%</p>
              <p className="text-xs text-gray-500">就业率</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-lg bg-primary-50 flex items-center justify-center mb-2">
                <BookOpen size={20} className="text-primary-600" />
              </div>
              <p className="text-lg font-bold text-primary-800">{college.majors.length}</p>
              <p className="text-xs text-gray-500">专业数量</p>
            </div>
          </div>
        </div>

        <div className="px-4">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h2 className="text-lg font-semibold text-primary-800 mb-4">历年分数线趋势</h2>
            <div className="h-48">
              <Line data={chartData} options={chartOptions} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {college.scores.slice(0, 5).map((score, index) => (
                <span key={index} className="text-xs px-2 py-1 bg-gray-50 text-gray-600 rounded">
                  {score.year}年 {score.type}: {score.score}分
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 mt-4">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h2 className="text-lg font-semibold text-primary-800 mb-4">开设专业</h2>
            <div className="grid grid-cols-2 gap-2">
              {college.majors.map((major) => (
                <button
                  key={major.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-primary-50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">{major.name}</p>
                    <p className="text-xs text-gray-400">{major.code}</p>
                  </div>
                  <ArrowRight size={16} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 mt-4 pb-8">
          <button
            onClick={() => onNavigate('/tools/calculator')}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <TrendingUp size={20} />
            分数线评估
          </button>
        </div>
      </div>
    </div>
  );
}
