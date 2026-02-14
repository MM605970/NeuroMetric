import React, { useEffect, useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { QUESTIONS, SCALE_OPTIONS } from '../constants';
import { AnswersMap } from '../types';
import Button from './Button';

interface AssessmentScreenProps {
  answers: AnswersMap;
  onAnswer: (questionId: number, value: number) => void;
  onFinish: () => void;
}

const AssessmentScreen: React.FC<AssessmentScreenProps> = ({ answers, onAnswer, onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const timerRef = useRef<number | null>(null);
  
  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Scroll to top on question change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIdx]);

  const question = QUESTIONS[currentIdx];

  // Guard clause to prevent "Cannot read properties of undefined (reading 'id')"
  if (!question) {
    return null;
  }

  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;
  const currentAnswer = answers[question.id];
  const isLastQuestion = currentIdx === QUESTIONS.length - 1;
  const canProceed = currentAnswer !== undefined;

  const handleOptionSelect = (value: number) => {
    onAnswer(question.id, value);
    
    // Clear any existing timer to prevent double navigation
    if (timerRef.current) {
        clearTimeout(timerRef.current);
    }

    // Auto-advance after short delay for better UX
    if (!isLastQuestion) {
        timerRef.current = window.setTimeout(() => {
            setDirection('next');
            setCurrentIdx(prev => {
                if (prev < QUESTIONS.length - 1) {
                    return prev + 1;
                }
                return prev;
            });
        }, 250);
    }
  };

  const handleNext = () => {
    // Cancel auto-advance if user manually navigates
    if (timerRef.current) {
        clearTimeout(timerRef.current);
    }

    if (isLastQuestion) {
      onFinish();
    } else {
      setDirection('next');
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    // Cancel auto-advance if user manually navigates
    if (timerRef.current) {
        clearTimeout(timerRef.current);
    }

    if (currentIdx > 0) {
      setDirection('prev');
      setCurrentIdx(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
      {/* Progress Bar */}
      <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100 sticky top-4 z-10">
        <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
            <span>问题 {currentIdx + 1} / {QUESTIONS.length}</span>
            <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-center text-blue-600 font-medium uppercase tracking-wider">
            {question.dimension}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10 min-h-[400px] flex flex-col justify-between transition-all duration-300">
        
        <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-medium text-gray-800 leading-tight mb-8">
            {question.text}
            </h2>

            <div className="space-y-3">
            {SCALE_OPTIONS.map((option) => {
                const isSelected = currentAnswer === option.value;
                return (
                <button
                    key={option.value}
                    onClick={() => handleOptionSelect(option.value)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 group flex items-center justify-between
                    ${isSelected 
                        ? 'border-blue-500 bg-blue-50 text-blue-700' 
                        : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50 text-gray-600'
                    }`}
                >
                    <span className={`font-medium ${isSelected ? 'font-semibold' : ''}`}>{option.label}</span>
                    {isSelected && <CheckCircle className="w-5 h-5 text-blue-500" />}
                </button>
                );
            })}
            </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
          <Button 
            variant="ghost" 
            onClick={handlePrev} 
            disabled={currentIdx === 0}
            className="text-gray-400 hover:text-gray-600"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            上一题
          </Button>

          <Button 
            onClick={handleNext}
            disabled={!canProceed}
            className="px-8"
          >
            {isLastQuestion ? '完成评估' : '下一题'}
            {!isLastQuestion && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>

      </div>
      
      <div className="mt-8 text-center text-sm text-gray-400">
         请选择最能描述您当前状态的选项。
      </div>
    </div>
  );
};

export default AssessmentScreen;