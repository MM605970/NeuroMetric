import React, { useState } from 'react';
import { AnswersMap, AssessmentResult, Dimension } from './types';
import { QUESTIONS, DIMENSIONS } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import AssessmentScreen from './components/AssessmentScreen';
import ResultsScreen from './components/ResultsScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<'welcome' | 'assessment' | 'results'>('welcome');
  const [answers, setAnswers] = useState<AnswersMap>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleStart = () => {
    setScreen('assessment');
    setAnswers({});
    setResult(null);
  };

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const calculateResults = () => {
    const rawScores: Record<Dimension, number> = {} as any;
    const dimensionResults: Record<Dimension, number> = {} as any;
    let totalScore = 0;

    // Initialize dimensions with 0
    DIMENSIONS.forEach(dim => {
      rawScores[dim] = 0;
    });

    // Sum scores
    QUESTIONS.forEach(q => {
      const score = answers[q.id] || 0; // Should not be 0 if all answered
      rawScores[q.dimension] += score;
    });

    // Calculate standardized scores
    DIMENSIONS.forEach(dim => {
      const raw = rawScores[dim];
      totalScore += raw;
      // Formula: (Raw - Min) / Range * 100
      // Min for 8 questions is 8. Max is 40. Range is 32.
      const scaled = ((raw - 8) / 32) * 100;
      dimensionResults[dim] = Math.max(0, Math.min(100, scaled)); // Clamp 0-100 just in case
    });

    setResult({
      dimensionResults,
      rawScores,
      totalScore
    });
    setScreen('results');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">N</div>
            <span className="font-bold text-xl tracking-tight text-gray-900">NeuroMetric</span>
          </div>
          {screen === 'assessment' && (
            <button 
                onClick={() => setScreen('welcome')}
                className="text-sm text-gray-500 hover:text-gray-900"
            >
                退出
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col items-center">
        {screen === 'welcome' && (
          <WelcomeScreen onStart={handleStart} />
        )}
        
        {screen === 'assessment' && (
          <AssessmentScreen 
            answers={answers}
            onAnswer={handleAnswer}
            onFinish={calculateResults}
          />
        )}

        {screen === 'results' && result && (
          <ResultsScreen 
            result={result}
            onReset={handleStart}
          />
        )}
      </main>

      <footer className="mt-auto py-8 text-center text-gray-400 text-sm border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
            <p>© {new Date().getFullYear()} NeuroMetric 评估系统。基于标准 PFC 功能分析的科学框架。</p>
        </div>
      </footer>
    </div>
  );
};

export default App;