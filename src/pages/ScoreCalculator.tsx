import { useState } from 'react';
import { Calculator, Building2, Check, AlertCircle } from 'lucide-react';
import Header from '../components/Header';
import { scoreCalculatorApi } from '../services/api';
import type { College } from '../types';

interface ScoreCalculatorProps {
  onNavigate: (path: string) => void;
  onBack: () => void;
}

export default function ScoreCalculator({ onNavigate, onBack }: ScoreCalculatorProps) {
  const [scores, setScores] = useState({
    politics: 0,
    english: 0,
    math: 0,
    professional: 0,
  });
  const [results, setResults] = useState<College[]>([]);
  const [hasCalculated, setHasCalculated] = useState(false);

  const totalScore = scores.politics + scores.english + scores.math + scores.professional;

  const handleScoreChange = (subject: keyof typeof scores, value: number) => {
    setScores((prev) => ({ ...prev, [subject]: value }));
    setHasCalculated(false);
  };

  const handleCalculate = () => {
    if (totalScore === 0) {
      alert('请输入各科分数');
      return;
    }
    const matchedColleges = scoreCalculatorApi.matchColleges(scores);
    setResults(matchedColleges);
    setHasCalculated(true);
  };

  const getScoreLevel = () => {
    if (totalScore >= 380) return { text: '优秀', color: 'text-green-600', bg: 'bg-green-100' };
    if (totalScore >= 350) return { text: '良好', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (totalScore >= 320) return { text: '中等', color: 'text-accent-600', bg: 'bg-accent-100' };
    return { text: '需努力', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const scoreLevel = getScoreLevel();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="分数线计算器" showBack onBack={onBack} />

      <div className="pt-14 px-4">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-6 text-white mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Calculator size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold">智能分数线评估</h2>
              <p className="text-sm text-primary-100">输入模拟分数，匹配可报考院校</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-4">各科分数</h3>
          <div className="space-y-4">
            {[
              { key: 'politics', label: '政治', max: 100 },
              { key: 'english', label: '英语', max: 100 },
              { key: 'math', label: '数学', max: 150 },
              { key: 'professional', label: '专业课', max: 150 },
            ].map((subject) => (
              <div key={subject.key}>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-600">{subject.label}</label>
                  <span className="text-sm font-semibold text-primary-600">
                    {scores[subject.key as keyof typeof scores]}分
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={subject.max}
                  value={scores[subject.key as keyof typeof scores]}
                  onChange={(e) => handleScoreChange(subject.key as keyof typeof scores, Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>0</span>
                  <span>{subject.max}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">总分</span>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${scoreLevel.bg} ${scoreLevel.color}`}>
                {scoreLevel.text}
              </span>
              <span className="text-2xl font-bold text-primary-800">{totalScore}</span>
            </div>
          </div>
        </div>

        <button onClick={handleCalculate} className="w-full btn-primary mb-6">
          开始匹配
        </button>

        {hasCalculated && (
          <div className="fade-in">
            {results.length > 0 ? (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <Check size={20} className="text-green-600" />
                  <h2 className="text-lg font-semibold text-primary-800">匹配结果</h2>
                  <span className="text-sm text-gray-500">共 {results.length} 所院校</span>
                </div>
                <div className="space-y-3">
                  {results.map((college) => (
                    <div
                      key={college.id}
                      onClick={() => onNavigate(`/colleges/${college.id}`)}
                      className="bg-white rounded-xl shadow-sm p-4 card-hover cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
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
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                            <span>{college.region}</span>
                            <span>{college.type}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-400">参考分数线</p>
                          <p className="font-semibold text-primary-600">
                            {college.scores[0]?.score || '--'}分
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <AlertCircle size={48} className="mb-4" />
                <p>暂无匹配的院校</p>
                <p className="text-sm mt-1">请提高分数后再次尝试</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
