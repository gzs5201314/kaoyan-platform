import { useState, useEffect } from 'react';
import { Check, Plus, CalendarDays, Target, Clock, Trash2 } from 'lucide-react';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import { useAppStore } from '../store';
import { planApi } from '../services/api';
import type { Plan, Task } from '../types';

interface PlanDetailProps {
  id: number;
  onBack: () => void;
}

export default function PlanDetail({ id, onBack }: PlanDetailProps) {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [newTask, setNewTask] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const { updatePlan } = useAppStore();

  useEffect(() => {
    planApi.getById(id).then(setPlan);
  }, [id]);

  const handleToggleTask = async (taskId: number) => {
    if (!plan) return;

    const updatedTasks = plan.tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );

    const completedCount = updatedTasks.filter((t) => t.completed).length;
    const progress = Math.round((completedCount / updatedTasks.length) * 100);

    const updatedPlan = {
      ...plan,
      tasks: updatedTasks,
      completedTasks: completedCount,
      progress,
    };

    setPlan(updatedPlan);
    updatePlan(updatedPlan);
    await planApi.toggleTask(id, taskId);
  };

  const handleAddTask = async () => {
    if (!plan || !newTask.trim()) return;

    const task: Task = {
      id: Date.now(),
      content: newTask.trim(),
      date: new Date().toISOString().split('T')[0],
      completed: false,
      subject: selectedSubject || plan.subjects[0]?.name || '',
    };

    const updatedPlan = {
      ...plan,
      tasks: [...plan.tasks, task],
      totalTasks: plan.totalTasks + 1,
    };

    setPlan(updatedPlan);
    updatePlan(updatedPlan);
    setNewTask('');
  };

  const handleDeleteTask = async (taskId: number) => {
    if (!plan) return;

    const updatedTasks = plan.tasks.filter((task) => task.id !== taskId);
    const completedCount = updatedTasks.filter((t) => t.completed).length;
    const progress = updatedTasks.length > 0 ? Math.round((completedCount / updatedTasks.length) * 100) : 0;

    const updatedPlan = {
      ...plan,
      tasks: updatedTasks,
      totalTasks: updatedTasks.length,
      completedTasks: completedCount,
      progress,
    };

    setPlan(updatedPlan);
    updatePlan(updatedPlan);
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  const todayTasks = plan.tasks.filter((t) => t.date === new Date().toISOString().split('T')[0]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="计划详情" showBack onBack={onBack} />

      <div className="pt-14">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 px-4 py-6 text-white">
          <h1 className="text-xl font-bold">{plan.title}</h1>
          <p className="text-sm text-primary-100 mt-1">{plan.description}</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} />
              <span className="text-sm">截止: {plan.targetDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Target size={16} />
              <span className="text-sm">目标: {plan.targetScore}分</span>
            </div>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">计划进度</span>
              <span className="text-sm font-semibold text-primary-600">{plan.progress}%</span>
            </div>
            <ProgressBar progress={plan.progress} />
          </div>
        </div>

        <div className="px-4">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">科目进度</h2>
          <div className="space-y-3">
            {plan.subjects.map((subject) => (
              <div key={subject.id} className="bg-white rounded-xl shadow-sm p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-800">{subject.name}</span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-500 flex items-center gap-1">
                      <Clock size={14} />
                      {subject.dailyHours}h/天
                    </span>
                    <span className="text-primary-600">{subject.targetScore}分</span>
                  </div>
                </div>
                <ProgressBar progress={subject.progress} color="accent" />
              </div>
            ))}
          </div>
        </div>

        <div className="px-4 mt-6">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">今日任务</h2>
          {todayTasks.length > 0 ? (
            <div className="space-y-2">
              {todayTasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm ${
                    task.completed ? 'opacity-60' : ''
                  }`}
                >
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      task.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 hover:border-primary-500'
                    }`}
                  >
                    {task.completed && <Check size={14} className="text-white" />}
                  </button>
                  <span className={`flex-1 ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {task.content}
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-500 rounded">
                    {task.subject}
                  </span>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="p-1 text-gray-400 hover:text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400">
              <p>今日暂无任务</p>
            </div>
          )}
        </div>

        <div className="px-4 mt-6">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">添加新任务</h2>
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-3 py-2 bg-gray-50 rounded-lg border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              >
                {plan.subjects.map((subject) => (
                  <option key={subject.id} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                placeholder="输入任务内容..."
                className="flex-1 px-3 py-2 bg-gray-50 rounded-lg border-none outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
              <button
                onClick={handleAddTask}
                className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 mt-6 pb-8">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">全部任务</h2>
          <div className="space-y-2">
            {plan.tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm ${
                  task.completed ? 'opacity-60' : ''
                }`}
              >
                <button
                  onClick={() => handleToggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 hover:border-primary-500'
                  }`}
                >
                  {task.completed && <Check size={14} className="text-white" />}
                </button>
                <span className={`flex-1 ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                  {task.content}
                </span>
                <span className="text-xs text-gray-400">{task.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
