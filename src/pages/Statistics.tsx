import { useState, useEffect } from 'react';
import { Clock, CalendarDays, Target, TrendingUp, BarChart3 } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import { useAppStore } from '../store';
import { statisticsApi } from '../services/api';
import { weeklyStudyData, monthlyStudyData } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

interface StatisticsProps {
  onBack: () => void;
}

export default function Statistics({ onBack }: StatisticsProps) {
  const [activePeriod, setActivePeriod] = useState<'week' | 'month'>('week');
  const { statistics, setStatistics } = useAppStore();

  useEffect(() => {
    statisticsApi.get().then((stats) => {
      setStatistics(stats);
    });
  }, [setStatistics]);

  const weekChartData = {
    labels: weeklyStudyData.map((d) => d.date),
    datasets: [
      {
        label: '学习时长(h)',
        data: weeklyStudyData.map((d) => d.hours),
        backgroundColor: '#1e3a5f',
        borderRadius: 6,
      },
      {
        label: '完成任务',
        data: weeklyStudyData.map((d) => d.tasks),
        backgroundColor: '#f59e0b',
        borderRadius: 6,
      },
    ],
  };

  const monthChartData = {
    labels: monthlyStudyData.map((d) => d.month),
    datasets: [
      {
        label: '学习时长(h)',
        data: monthlyStudyData.map((d) => d.hours),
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
      legend: {
        position: 'bottom' as const,
      },
      tooltip: {
        backgroundColor: '#1e3a5f',
        padding: 12,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="学习统计" showBack onBack={onBack} />

      <div className="pt-14 px-4">
        <div className="grid grid-cols-2 gap-3 mb-4">
          <StatCard icon={Clock} value={statistics?.totalStudyHours || 320} label="累计学习(h)" color="primary" />
          <StatCard icon={Target} value={statistics?.totalTasksCompleted || 180} label="完成任务" color="accent" />
          <StatCard icon={CalendarDays} value={statistics?.totalStudyDays || 45} label="学习天数" color="success" />
          <StatCard icon={TrendingUp} value="4.5h" label="日均学习" color="blue" />
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-primary-800">学习趋势</h2>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActivePeriod('week')}
                className={`px-3 py-1.5 rounded-md text-sm transition-all ${
                  activePeriod === 'week'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500'
                }`}
              >
                本周
              </button>
              <button
                onClick={() => setActivePeriod('month')}
                className={`px-3 py-1.5 rounded-md text-sm transition-all ${
                  activePeriod === 'month'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500'
                }`}
              >
                本月
              </button>
            </div>
          </div>
          <div className="h-48">
            {activePeriod === 'week' ? (
              <Bar data={weekChartData} options={chartOptions} />
            ) : (
              <Line data={monthChartData} options={chartOptions} />
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4">
          <h2 className="text-lg font-semibold text-primary-800 mb-4 flex items-center gap-2">
            <BarChart3 size={20} className="text-primary-600" />
            学习分析
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">学习效率</span>
                <span className="font-semibold text-green-600">85%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[85%] h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">任务完成率</span>
                <span className="font-semibold text-primary-600">92%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[92%] h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">连续学习</span>
                <span className="font-semibold text-accent-600">45天</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-[45%] h-full bg-gradient-to-r from-accent-400 to-accent-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
