import { Home, GraduationCap, BookOpen, Calculator, User } from 'lucide-react';

interface NavigationProps {
  current: string;
  onNavigate: (path: string) => void;
}

const navItems = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'colleges', label: '院校', icon: GraduationCap },
  { id: 'plan', label: '计划', icon: BookOpen },
  { id: 'tools', label: '工具', icon: Calculator },
  { id: 'profile', label: '我的', icon: User },
];

export default function Navigation({ current, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-50">
      <div className="max-w-lg mx-auto flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(`/${item.id === 'home' ? '' : item.id}`)}
              className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
                isActive ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon
                size={24}
                className={`transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}
              />
              <span className={`text-xs mt-1 font-medium ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 w-10 h-1 bg-primary-600 rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
