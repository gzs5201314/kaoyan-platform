import { useState, useEffect } from 'react';
import { Eye, Heart, Calendar, User, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import { articleApi } from '../services/api';
import type { Article } from '../types';

interface ArticleDetailProps {
  id: number;
  onBack: () => void;
}

export default function ArticleDetail({ id, onBack }: ArticleDetailProps) {
  const [article, setArticle] = useState<Article | null>(null);
  const [liked, setLiked] = useState(false);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);

  useEffect(() => {
    articleApi.getById(id).then(setArticle);
    articleApi.getAll().then((res) => {
      setRelatedArticles(res.data.filter((a: Article) => a.id !== id).slice(0, 2));
    });
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="文章详情" showBack onBack={onBack} />

      <div className="pt-14">
        <div className="bg-white">
          <img
            src={article.cover}
            alt={article.title}
            className="w-full h-48 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <div className="px-4 py-4">
            <span className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">
              {article.category}
            </span>
            <h1 className="text-xl font-bold text-primary-800 mt-3">{article.title}</h1>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <User size={14} />
                {article.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {article.createdAt}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={14} />
                {article.views.toLocaleString()}
              </span>
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-1 transition-colors ${
                  liked ? 'text-red-500' : 'text-gray-500'
                }`}
              >
                <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
                {liked ? article.likes + 1 : article.likes}
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>
        </div>

        <div className="px-4">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">相关推荐</h2>
          <div className="space-y-3">
            {relatedArticles.map((item) => (
              <button
                key={item.id}
                onClick={() => window.location.reload()}
                className="w-full bg-white rounded-xl shadow-sm p-4 flex items-center gap-3"
              >
                <div className="w-20 h-14 rounded-lg bg-gray-100 flex-shrink-0">
                  <img
                    src={item.cover}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <h3 className="font-medium text-primary-800 truncate">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{item.summary}</p>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
