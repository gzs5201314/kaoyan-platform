import { useState, useEffect } from 'react';
import { Search, MapPin, Building2, Filter } from 'lucide-react';
import Header from '../components/Header';
import CollegeCard from '../components/CollegeCard';
import { useAppStore } from '../store';
import { collegeApi } from '../services/api';
import type { College } from '../types';

interface CollegeListProps {
  onNavigate: (path: string) => void;
}

const regions = ['全部', '北京', '上海', '浙江', '江苏', '湖北', '广东'];
const types = ['全部', '综合', '理工', '文科'];

export default function CollegeList({ onNavigate }: CollegeListProps) {
  const [colleges, setColleges] = useState<College[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('全部');
  const [selectedType, setSelectedType] = useState('全部');
  const [showFilters, setShowFilters] = useState(false);
  const { favorites, addFavorite, removeFavorite, isFavorite } = useAppStore();

  useEffect(() => {
    fetchColleges();
  }, [searchKeyword, selectedRegion, selectedType]);

  const fetchColleges = async () => {
    const params: Record<string, string> = {};
    if (searchKeyword) params.keyword = searchKeyword;
    if (selectedRegion !== '全部') params.region = selectedRegion;
    if (selectedType !== '全部') params.type = selectedType;
    const res = await collegeApi.getAll(params);
    setColleges(res.data);
  };

  const handleFavorite = (college: College) => {
    const fav = favorites.find((f) => f.type === 'college' && f.targetId === college.id);
    if (fav) {
      removeFavorite(fav.id);
    } else {
      addFavorite({ type: 'college', targetId: college.id, id: Date.now() });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="院校查询" showSearch onSearch={() => {}} />

      <div className="pt-14 px-4">
        <div className="relative mb-4">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索院校或专业..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white rounded-xl shadow-sm border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors ${
              showFilters ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500'
            }`}
          >
            <Filter size={18} />
          </button>
        </div>

        {showFilters && (
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4 fade-in">
            <div className="mb-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <MapPin size={16} />
                地区筛选
              </h3>
              <div className="flex flex-wrap gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      selectedRegion === region
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Building2 size={16} />
                院校类型
              </h3>
              <div className="flex flex-wrap gap-2">
                {types.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      selectedType === type
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">共 {colleges.length} 所院校</span>
        </div>

        {colleges.length > 0 ? (
          <div className="space-y-3">
            {colleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                isFavorite={isFavorite('college', college.id)}
                onFavorite={() => handleFavorite(college)}
                onClick={() => onNavigate(`/colleges/${college.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <Building2 size={48} className="mb-4" />
            <p>暂无匹配的院校</p>
            <p className="text-sm mt-1">请尝试调整筛选条件</p>
          </div>
        )}
      </div>
    </div>
  );
}
