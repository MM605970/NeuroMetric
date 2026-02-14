import React from 'react';
import { Brain, Activity, Target } from 'lucide-react';
import Button from './Button';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center max-w-4xl mx-auto">
      <div className="mb-8 p-6 bg-blue-50 rounded-full">
        <Brain className="w-16 h-16 text-blue-600" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
        NeuroMetric <span className="text-blue-600">PFC 前额叶评估</span>
      </h1>
      
      <p className="text-xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
        评估您前额叶皮层发育的8个核心维度。通过我们科学的64点分析，深入了解您的执行功能、情绪调节和社会认知能力。
      </p>

      <div className="grid md:grid-cols-3 gap-8 mb-12 w-full">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <Activity className="w-8 h-8 text-blue-500 mb-4 mx-auto" />
          <h3 className="font-semibold text-gray-900 mb-2">科学量表</h3>
          <p className="text-sm text-gray-500">基于既定的神经认知框架，评估8个关键功能领域。</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <Target className="w-8 h-8 text-purple-500 mb-4 mx-auto" />
          <h3 className="font-semibold text-gray-900 mb-2">详细画像</h3>
          <p className="text-sm text-gray-500">获取您认知优势的综合雷达图可视化。</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <Brain className="w-8 h-8 text-teal-500 mb-4 mx-auto" />
          <h3 className="font-semibold text-gray-900 mb-2">AI 深度分析</h3>
          <p className="text-sm text-gray-500">解锁由 Gemini 3.0 驱动的个性化发展策略。</p>
        </div>
      </div>

      <Button onClick={onStart} className="text-lg px-12 py-4 shadow-lg shadow-blue-200">
        开始评估
      </Button>
      
      <p className="mt-6 text-sm text-gray-400">
        预计时间：10-15 分钟 • 64 道题目
      </p>
    </div>
  );
};

export default WelcomeScreen;