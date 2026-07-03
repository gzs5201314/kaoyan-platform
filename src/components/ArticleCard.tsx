import { Eye, Heart, Calendar, User } from 'lucide-react';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
}

export default function ArticleCard({ article, onClick }: ArticleCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm overflow-hidden card-hover cursor-pointer"
    >
      <div className="h-32 bg-gradient-to-br from-primary-50 to-accent-50 relative">
        <img
          src={article.cover}
          alt={article.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <span className="absolute top-3 left-3 px-2 py-1 bg-white/90 text-primary-600 text-xs font-medium rounded-full">
          {article.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-primary-800 line-clamp-2 mb-2">{article.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{article.summary}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <User size={12} />
              {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {article.createdAt}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Eye size={12} />
              {article.views.toLocaleString()}
            </span>
            <span className="flex items-center gap-1 text-accent-500">
              <Heart size={12} />
              {article.likes}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
