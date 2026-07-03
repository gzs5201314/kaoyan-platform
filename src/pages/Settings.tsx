import { useState } from 'react';
import { Bell, Shield, HelpCircle, Info, Moon, Sun } from 'lucide-react';
import Header from '../components/Header';

interface SettingsProps {
  onBack: () => void;
}

interface SettingItem {
  id: string;
  icon: typeof Bell;
  label: string;
  description: string;
  toggle?: boolean;
}

const settingsGroups: { title: string; items: SettingItem[] }[] = [
  {
    title: '通用设置',
    items: [
      { id: 'notifications', icon: Bell, label: '消息通知', description: '接收考研相关提醒', toggle: true },
      { id: 'darkMode', icon: Moon, label: '深色模式', description: '切换主题外观', toggle: true },
    ],
  },
  {
    title: '账号安全',
    items: [
      { id: 'password', icon: Shield, label: '修改密码', description: '定期更换密码保障安全', toggle: false },
    ],
  },
  {
    title: '帮助与反馈',
    items: [
      { id: 'help', icon: HelpCircle, label: '帮助中心', description: '常见问题解答', toggle: false },
      { id: 'about', icon: Info, label: '关于我们', description: '考研分析平台 v1.0.0', toggle: false },
    ],
  },
];

export default function Settings({ onBack }: SettingsProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleToggle = (id: string) => {
    if (id === 'notifications') setNotifications(!notifications);
    if (id === 'darkMode') setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="设置" showBack onBack={onBack} />

      <div className="pt-14 px-4">
        {settingsGroups.map((group) => (
          <div key={group.title} className="mb-6">
            <h2 className="text-sm font-medium text-gray-500 mb-3">{group.title}</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => !item.toggle && alert(`${item.label}功能开发中`)}
                    className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      item.id === 'notifications' && notifications ? 'bg-green-50 text-green-600' :
                      item.id === 'darkMode' && darkMode ? 'bg-accent-50 text-accent-600' :
                      'bg-gray-50 text-gray-500'
                    }`}>
                      {item.id === 'darkMode' ? (darkMode ? <Moon size={20} /> : <Sun size={20} />) : <Icon size={20} />}
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-medium text-primary-800">{item.label}</h3>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    {item.toggle && (
                      <button
                        onClick={() => handleToggle(item.id)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          item.id === 'notifications' ? (notifications ? 'bg-green-500' : 'bg-gray-300') :
                          item.id === 'darkMode' ? (darkMode ? 'bg-accent-500' : 'bg-gray-300') :
                          'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                            item.id === 'notifications' ? (notifications ? 'left-7' : 'left-1') :
                            item.id === 'darkMode' ? (darkMode ? 'left-7' : 'left-1') :
                            'left-1'
                          }`}
                        />
                      </button>
                    )}
                    {!item.toggle && (
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center text-sm text-gray-400 mt-8">
          <p>考研分析平台 v1.0.0</p>
          <p className="mt-1">帮助每一位考研学子实现梦想</p>
        </div>
      </div>
    </div>
  );
}
