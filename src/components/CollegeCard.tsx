import { Heart, MapPin, Building2 } from 'lucide-react';
import type { College } from '../types';

interface CollegeCardProps {
  college: College;
  isFavorite?: boolean;
  onFavorite?: () => void;
  onClick: () => void;
}

export default function CollegeCard({ college, isFavorite, onFavorite, onClick }: CollegeCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm p-4 card-hover cursor-pointer relative"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onFavorite?.();
        }}
        className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
          isFavorite
            ? 'bg-red-50 text-red-500'
            : 'bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50'
        }`}
      >
        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>

      <div className="flex items-start gap-3">
        <div className="w-14 h-14 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
          <Building2 size={28} className="text-primary-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-primary-800 truncate">{college.name}</h3>
            <span className="text-xs px-2 py-0.5 bg-accent-100 text-accent-700 rounded-full">
              {college.tier}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {college.region}
            </span>
            <span>{college.type}</span>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div>
              <span className="text-xs text-gray-400">分数线</span>
              <p className="font-semibold text-primary-600">
                {college.scores[0]?.score || '--'}
              </p>
            </div>
            <div>
              <span className="text-xs text-gray-400">报录比</span>
              <p className="font-semibold text-accent-600">{college.acceptanceRate}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mt-3">
        {college.majors.slice(0, 3).map((major) => (
          <span
            key={major.id}
            className="text-xs px-2 py-1 bg-gray-50 text-gray-600 rounded"
          >
            {major.name}
          </span>
        ))}
        {college.majors.length > 3 && (
          <span className="text-xs px-2 py-1 bg-gray-50 text-gray-400 rounded">
            +{college.majors.length - 3}
          </span>
        )}
      </div>
    </div>
  );
}
