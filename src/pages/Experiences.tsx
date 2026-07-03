import { useState, useEffect } from 'react';
import Header from '../components/Header';
import ArticleCard from '../components/ArticleCard';
import { articleApi } from '../services/api';
import type { Article } from '../types';

interface ExperiencesProps {
  onNavigate: (path: string) => void;
  onBack?: () => void;
}

const categories = ['全部', '政策', '经验', '院校'];

export default function Experiences({ onNavigate, onBack }: ExperiencesProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('全部');

  useEffect(() => {
    articleApi.getAll({ category: selectedCategory === '全部' ? undefined : selectedCategory }).then((res) => {
      setArticles(res.data);
    });
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="经验分享" showBack={!!onBack} onBack={onBack} />

      <div className="pt-14 px-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white mb-6">
          <h2 className="text-xl font-bold mb-2">考研经验分享</h2>
          <p className="text-sm text-green-100">
            学长学姐的宝贵经验，助你少走弯路
          </p>
        </div>

        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-600 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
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

        {articles.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <p>暂无相关经验文章</p>
          </div>
        )}
      </div>
    </div>
  );
}
