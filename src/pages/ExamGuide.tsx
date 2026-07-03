import { Target, BookOpen, TrendingUp, FileText, Zap, GraduationCap, MessageCircle, Users, Award } from 'lucide-react';
import Header from '../components/Header';
import { examGuideApi } from '../services/api';
import type { ExamPhase } from '../types';

interface ExamGuideProps {
  onBack: () => void;
}

const iconMap: Record<string, typeof Target> = {
  Target,
  BookOpen,
  TrendingUp,
  FileText,
  Zap,
  GraduationCap,
  MessageCircle,
  Users,
  Award,
};

export default function ExamGuide({ onBack }: ExamGuideProps) {
  const phases = examGuideApi.getPhases();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="报考指南" showBack onBack={onBack} />

      <div className="pt-14 px-4">
        <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl p-6 text-white mb-6">
          <h2 className="text-xl font-bold mb-2">考研全流程指南</h2>
          <p className="text-sm text-accent-100">
            从准备到录取，每个阶段都有详细指导
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

          <div className="space-y-4">
            {phases.map((phase: ExamPhase, index: number) => {
              const Icon = iconMap[phase.icon] || Target;
              const isCurrentPhase = index === 1;

              return (
                <div key={phase.id} className="relative flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center z-10 flex-shrink-0 ${
                      isCurrentPhase
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-500 border-2 border-gray-200'
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <div
                    className={`flex-1 bg-white rounded-xl shadow-sm p-4 ${
                      isCurrentPhase ? 'ring-2 ring-primary-500' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-primary-800">{phase.title}</h3>
                        {isCurrentPhase && (
                          <span className="text-xs px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full">
                            当前阶段
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-medium text-accent-600">{phase.date}</span>
                    </div>
                    <p className="text-sm text-gray-500">{phase.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-semibold text-primary-800 mb-3">注意事项</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-medium text-primary-800 mb-2">提前准备</h3>
              <ul className="text-sm text-gray-500 space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  提前确定目标院校和专业
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  收集历年真题和参考书目
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  了解院校招生政策和复试要求
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-medium text-primary-800 mb-2">报名阶段</h3>
              <ul className="text-sm text-gray-500 space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  仔细核对个人信息，确保无误
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  按时完成网上报名和现场确认
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  关注招生单位发布的最新通知
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4">
              <h3 className="font-medium text-primary-800 mb-2">备考期间</h3>
              <ul className="text-sm text-gray-500 space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  保持规律作息，避免过度疲劳
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  定期进行模拟考试，检验学习效果
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600">•</span>
                  关注考研相关政策和信息变化
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
