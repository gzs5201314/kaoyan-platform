import { useState } from 'react';
import { Heart, Building2, FileText, X } from 'lucide-react';
import Header from '../components/Header';
import { useAppStore } from '../store';
import { colleges, articles } from '../data/mockData';

interface FavoritesProps {
  onNavigate: (path: string) => void;
  onBack: () => void;
}

const tabs = [
  { id: 'colleges', label: '院校', icon: Building2 },
  { id: 'articles', label: '文章', icon: FileText },
];

export default function Favorites({ onNavigate, onBack }: FavoritesProps) {
  const [activeTab, setActiveTab] = useState('colleges');
  const { favorites, removeFavorite } = useAppStore();

  const favoriteColleges = colleges.filter((c) => favorites.some((f) => f.type === 'college' && f.targetId === c.id));
  const favoriteArticles = articles.filter((a) => favorites.some((f) => f.type === 'article' && f.targetId === a.id));

  const handleRemove = (type: 'college' | 'article', targetId: number) => {
    const fav = favorites.find((f) => f.type === type && f.targetId === targetId);
    if (fav) {
      removeFavorite(fav.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="我的收藏" showBack onBack={onBack} />

      <div className="pt-14 px-4">
        <div className="flex gap-2 mb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-600 shadow-sm'
                }`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'colleges' ? (
          favoriteColleges.length > 0 ? (
            <div className="space-y-3">
              {favoriteColleges.map((college) => (
                <div
                  key={college.id}
                  className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Building2 size={24} className="text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-primary-800">{college.name}</h3>
                      <span className="text-xs px-2 py-0.5 bg-accent-100 text-accent-700 rounded-full">
                        {college.tier}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{college.region} · {college.type}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleRemove('college', college.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X size={18} />
                    </button>
                    <button
                      onClick={() => onNavigate(`/colleges/${college.id}`)}
                      className="px-3 py-1.5 bg-primary-100 text-primary-600 text-sm rounded-lg"
                    >
                      查看
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <Heart size={48} className="mb-4" />
              <p>暂无收藏的院校</p>
              <button
                onClick={() => onNavigate('/colleges')}
                className="mt-4 btn-secondary"
              >
                去添加
              </button>
            </div>
          )
        ) : (
          favoriteArticles.length > 0 ? (
            <div className="space-y-3">
              {favoriteArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center">
                    <FileText size={24} className="text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-primary-800 line-clamp-1">{article.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                      <span>{article.category}</span>
                      <span>{article.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleRemove('article', article.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X size={18} />
                    </button>
                    <button
                      onClick={() => onNavigate(`/tools/experiences/${article.id}`)}
                      className="px-3 py-1.5 bg-primary-100 text-primary-600 text-sm rounded-lg"
                    >
                      查看
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <Heart size={48} className="mb-4" />
              <p>暂无收藏的文章</p>
              <button
                onClick={() => onNavigate('/tools/experiences')}
                className="mt-4 btn-secondary"
              >
                去添加
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
