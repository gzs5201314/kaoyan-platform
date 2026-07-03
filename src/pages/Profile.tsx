import { User, Heart, BookOpen, BarChart3, Settings, Clock, Target, CalendarDays } from 'lucide-react';
import Header from '../components/Header';
import StatCard from '../components/StatCard';

interface ProfileProps {
  onNavigate: (path: string) => void;
}

const menuItems = [
  { id: 'favorites', icon: Heart, label: '我的收藏', description: '收藏的院校和文章' },
  { id: 'plan', icon: BookOpen, label: '备考计划', description: '我的学习计划' },
  { id: 'statistics', icon: BarChart3, label: '学习统计', description: '学习数据统计' },
  { id: 'settings', icon: Settings, label: '设置', description: '账户和通知设置' },
];

export default function Profile({ onNavigate }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="个人中心" />

      <div className="pt-14">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 px-4 py-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <User size={32} />
            </div>
            <div>
              <h1 className="text-xl font-bold">考研学子</h1>
              <p className="text-sm text-primary-100 mt-1">user@example.com</p>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-4">
          <div className="grid grid-cols-3 gap-3">
            <StatCard icon={CalendarDays} value="45天" label="连续学习" color="primary" />
            <StatCard icon={Clock} value="320h" label="累计学习" color="accent" />
            <StatCard icon={Target} value="180" label="完成任务" color="success" />
          </div>
        </div>

        <div className="px-4 mt-6">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(`/profile/${item.id}`)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Icon size={20} className="text-primary-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-medium text-primary-800">{item.label}</h3>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-4 mt-6">
          <div className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-xl p-4">
            <h3 className="font-medium text-accent-800 mb-2">备考小贴士</h3>
            <p className="text-sm text-accent-600">
              距离2025年考研还有大约 450 天，建议制定详细的学习计划，合理分配各科复习时间。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
