import React, { useState, useEffect } from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { Bot, RefreshCw, FileText } from 'lucide-react';
import { AssessmentResult, AIAnalysisResponse } from '../types';
import Button from './Button';
import { generateLocalAnalysis } from '../services/analysisService';

interface ResultsScreenProps {
  result: AssessmentResult;
  onReset: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ result, onReset }) => {
  const [analysis, setAnalysis] = useState<AIAnalysisResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Transform data for Recharts
  const chartData = Object.entries(result.dimensionResults).map(([key, value]) => ({
    subject: key,
    A: value as number,
    fullMark: 100,
  }));

  const handleGenerateReport = () => {
    setIsGenerating(true);
    // Simulate a short delay for better UX (feels like calculation is happening)
    setTimeout(() => {
        const report = generateLocalAnalysis(result);
        setAnalysis(report);
        setIsGenerating(false);
    }, 600);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-blue-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="max-w-5xl mx-auto w-full pb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">评估已完成</h2>
        <p className="text-gray-500">以下是您的综合前额叶皮层画像。</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Chart Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col items-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 w-full text-left">PFC 雷达画像</h3>
            <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid gridType="polygon" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                    name="我的得分"
                    dataKey="A"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fill="#3b82f6"
                    fillOpacity={0.4}
                    />
                    <Tooltip />
                </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Scores List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">维度细分</h3>
            <div className="space-y-4">
                {Object.entries(result.dimensionResults).map(([dim, val]) => {
                    const score = val as number;
                    return (
                    <div key={dim} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-700 text-sm">{dim}</span>
                        <div className="flex items-center gap-3">
                            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full rounded-full ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-blue-500' : score >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                    style={{ width: `${score}%` }}
                                />
                            </div>
                            <span className={`font-bold w-8 text-right ${getScoreColor(score)}`}>{Math.round(score)}</span>
                        </div>
                    </div>
                )})}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                    原始总分: <span className="font-mono text-gray-900">{result.totalScore}</span> / 320
                </div>
            </div>
        </div>
      </div>

      {/* Analysis Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-blue-100 p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
              <FileText className="w-32 h-32 text-blue-600" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                    <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">深度认知分析报告</h3>
            </div>

            {!analysis && !isGenerating && (
                <div className="text-center py-8">
                    <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                        基于您的各项维度得分，系统将生成一份详细的综合评估报告，包含您的核心优势、短板分析以及针对性的训练建议。
                    </p>
                    <Button onClick={handleGenerateReport} className="shadow-lg shadow-indigo-200">
                        生成详细报告
                    </Button>
                </div>
            )}

            {isGenerating && (
                <div className="flex flex-col items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
                    <p className="text-blue-700 font-medium animate-pulse">正在生成训练方案...</p>
                </div>
            )}

            {analysis && (
                <div className="space-y-6 animate-fade-in">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-6 border border-white/50">
                        <h4 className="font-semibold text-indigo-900 mb-2">执行摘要</h4>
                        <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-50/80 backdrop-blur rounded-xl p-6 border border-green-100">
                            <h4 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                                <span>核心优势</span>
                            </h4>
                            <ul className="space-y-2">
                                {analysis.strengths.map((s, i) => (
                                    <li key={i} className="flex items-start gap-2 text-green-800 text-sm">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-amber-50/80 backdrop-blur rounded-xl p-6 border border-amber-100">
                            <h4 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                                <span>提升空间</span>
                            </h4>
                            <ul className="space-y-2">
                                {analysis.weaknesses.map((w, i) => (
                                    <li key={i} className="flex items-start gap-2 text-amber-800 text-sm">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                        {w}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-6 border border-white/50 border-l-4 border-l-blue-500">
                        <h4 className="font-semibold text-gray-900 mb-4">推荐训练方案</h4>
                        <div className="grid gap-4">
                            {analysis.recommendations.map((rec, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                                        {i + 1}
                                    </div>
                                    <p className="text-gray-700 pt-1">{rec}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
          </div>
      </div>

      <div className="flex justify-center gap-4">
        <Button variant="outline" onClick={onReset}>
          <RefreshCw className="w-4 h-4 mr-2" />
          重新评估
        </Button>
      </div>
    </div>
  );
};

export default ResultsScreen;
