import { ArrowLeft, Search, Bell } from 'lucide-react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  showSearch?: boolean;
  showBell?: boolean;
  onBack?: () => void;
  onSearch?: () => void;
}

export default function Header({
  title,
  showBack = false,
  showSearch = false,
  showBell = false,
  onBack,
  onSearch,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={onBack}
              className="p-2 -ml-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h1 className="text-lg font-semibold text-primary-800">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {showSearch && (
            <button
              onClick={onSearch}
              className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Search size={20} />
            </button>
          )}
          {showBell && (
            <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
