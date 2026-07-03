import { useState } from 'react';
import { Plus, X, CalendarDays, Target, BookOpen } from 'lucide-react';
import Header from '../components/Header';
import { useAppStore } from '../store';
import { planApi } from '../services/api';

interface CreatePlanProps {
  onNavigate: (path: string) => void;
  onBack: () => void;
}

interface SubjectForm {
  name: string;
  dailyHours: string;
  targetScore: string;
}

export default function CreatePlan({ onNavigate, onBack }: CreatePlanProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [targetScore, setTargetScore] = useState(0);
  const [subjects, setSubjects] = useState<SubjectForm[]>([
    { name: '政治', dailyHours: '2', targetScore: '75' },
    { name: '英语', dailyHours: '2.5', targetScore: '80' },
    { name: '数学', dailyHours: '3', targetScore: '120' },
    { name: '专业课', dailyHours: '2.5', targetScore: '125' },
  ]);

  const { addPlan } = useAppStore();

  const handleAddSubject = () => {
    setSubjects([...subjects, { name: '', dailyHours: '2', targetScore: '0' }]);
  };

  const handleRemoveSubject = (index: number) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const handleSubjectChange = (index: number, field: keyof SubjectForm, value: string) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const handleSubmit = async () => {
    if (!title || !targetDate || targetScore === 0) {
      alert('请填写必要信息');
      return;
    }

    const plan = await planApi.create({
      title,
      description,
      targetDate,
      targetScore,
      subjects: subjects.map((s) => ({
        name: s.name,
        dailyHours: parseFloat(s.dailyHours) || 2,
        targetScore: parseInt(s.targetScore) || 0,
        progress: 0,
        id: Date.now() + Math.random(),
      })),
      tasks: [],
    });

    addPlan(plan);
    onNavigate('/plan');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="创建计划" showBack onBack={onBack} />

      <div className="pt-14 px-4">
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">计划名称 *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：2025考研备考计划"
            className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">计划描述</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="描述你的备考目标和计划..."
            rows={3}
            className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <CalendarDays size={16} />
              目标日期 *
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Target size={16} />
              目标分数 *
            </label>
            <input
              type="number"
              value={targetScore}
              onChange={(e) => setTargetScore(Number(e.target.value))}
              placeholder="0-500"
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <BookOpen size={16} />
              科目设置
            </label>
            <button
              onClick={handleAddSubject}
              className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
            >
              <Plus size={16} />
              添加科目
            </button>
          </div>

          <div className="space-y-3">
            {subjects.map((subject, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={subject.name}
                    onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
                    placeholder="科目名称"
                    className="w-full px-3 py-2 bg-gray-50 rounded-lg border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                  />
                </div>
                <div className="w-20">
                  <input
                    type="number"
                    value={subject.dailyHours}
                    onChange={(e) => handleSubjectChange(index, 'dailyHours', e.target.value)}
                    placeholder="小时"
                    className="w-full px-3 py-2 bg-gray-50 rounded-lg border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                  />
                </div>
                <div className="w-20">
                  <input
                    type="number"
                    value={subject.targetScore}
                    onChange={(e) => handleSubjectChange(index, 'targetScore', e.target.value)}
                    placeholder="分数"
                    className="w-full px-3 py-2 bg-gray-50 rounded-lg border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                  />
                </div>
                {subjects.length > 1 && (
                  <button
                    onClick={() => handleRemoveSubject(index)}
                    className="p-2 text-gray-400 hover:text-red-500"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">预计每日学习时间</span>
            <span className="font-semibold text-primary-600">
              {subjects.reduce((sum, s) => sum + parseFloat(s.dailyHours) || 0, 0)} 小时
            </span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-gray-600">目标总分</span>
            <span className="font-semibold text-primary-600">
              {subjects.reduce((sum, s) => sum + parseInt(s.targetScore) || 0, 0)} 分
            </span>
          </div>
        </div>

        <button onClick={handleSubmit} className="w-full btn-primary">
          创建计划
        </button>
      </div>
    </div>
  );
}
