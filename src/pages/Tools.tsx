import { Calculator, BookOpen, MessageCircle, TrendingUp, CalendarDays, Target } from 'lucide-react';
import Header from '../components/Header';

interface ToolsProps {
  onNavigate: (path: string) => void;
}

const tools = [
  {
    id: 'calculator',
    icon: Calculator,
    title: '分数线计算器',
    description: '输入分数，智能匹配可报考院校',
    color: 'primary',
    gradient: 'from-primary-500 to-primary-600',
  },
  {
    id: 'guide',
    icon: BookOpen,
    title: '报考指南',
    description: '考研全流程指南，关键时间节点提醒',
    color: 'accent',
    gradient: 'from-accent-400 to-accent-500',
  },
  {
    id: 'experiences',
    icon: MessageCircle,
    title: '经验分享',
    description: '学长学姐备考经验，避坑指南',
    color: 'success',
    gradient: 'from-green-500 to-green-600',
  },
];

export default function Tools({ onNavigate }: ToolsProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="考研工具" />

      <div className="pt-14 px-4">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-6 text-white mb-6">
          <h2 className="text-xl font-bold mb-2">考研工具</h2>
          <p className="text-sm text-primary-100">
            助你高效备考，轻松上岸
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => onNavigate(`/tools/${tool.id}`)}
                className="bg-white rounded-xl shadow-sm p-4 card-hover flex items-center gap-4"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center`}>
                  <Icon size={28} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-primary-800">{tool.title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{tool.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">备考小贴士</h2>
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-4 flex items-start gap-3">
              <CalendarDays size={20} className="text-primary-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-primary-800">制定合理计划</h3>
                <p className="text-sm text-primary-600 mt-1">根据自己的基础和目标，制定科学的复习计划</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-xl p-4 flex items-start gap-3">
              <Target size={20} className="text-accent-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-accent-800">明确目标院校</h3>
                <p className="text-sm text-accent-600 mt-1">提前了解目标院校的招生政策和历年分数线</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 flex items-start gap-3">
              <TrendingUp size={20} className="text-green-600 mt-0.5" />
              <div>
                <h3 className="font-medium text-green-800">保持持续进步</h3>
                <p className="text-sm text-green-600 mt-1">每天进步一点点，积少成多终成大器</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
