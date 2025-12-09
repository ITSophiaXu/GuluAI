import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export const QuizTab: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Clone Question: r=10, Arc=2PI. Area?
  // C = 20PI. Fraction = 2PI/20PI = 1/10.
  // Area = PI * r^2 * (1/10) = 100PI / 10 = 10PI.
  
  const options = [
    { id: 'A', text: '5π', correct: false },
    { id: 'B', text: '10π', correct: true },
    { id: 'C', text: '20π', correct: false },
    { id: 'D', text: '50π', correct: false },
  ];

  const handleSubmit = () => {
    if (selectedOption) setIsSubmitted(true);
  };

  const reset = () => {
    setIsSubmitted(false);
    setSelectedOption(null);
  };

  return (
    <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-wider">
          同类题型
        </span>
        <span className="text-slate-400 text-xs">ID: SAT-MATH-042</span>
      </div>

      <h3 className="text-lg font-medium text-slate-800 mb-4 leading-relaxed">
        已知圆的半径为 10，其中一段弧长为 2π。求该圆弧对应的扇形面积。
      </h3>

      <div className="space-y-3 mb-8">
        {options.map((opt) => {
          let stateStyles = "border-slate-200 hover:border-violet-300 hover:bg-violet-50";
          if (selectedOption === opt.id) {
            stateStyles = "border-violet-600 bg-violet-50 ring-1 ring-violet-600";
          }
          
          if (isSubmitted) {
            if (opt.correct) stateStyles = "border-green-500 bg-green-50 ring-1 ring-green-500";
            else if (selectedOption === opt.id && !opt.correct) stateStyles = "border-red-500 bg-red-50 ring-1 ring-red-500";
            else stateStyles = "opacity-50 border-slate-200";
          }

          return (
            <button
              key={opt.id}
              onClick={() => !isSubmitted && setSelectedOption(opt.id)}
              className={`w-full p-4 rounded-xl border-2 text-left flex items-center justify-between transition-all ${stateStyles}`}
              disabled={isSubmitted}
            >
              <span className="font-medium text-slate-700">{opt.id}. {opt.text}</span>
              {isSubmitted && opt.correct && <CheckCircle2 className="text-green-500" size={20} />}
              {isSubmitted && selectedOption === opt.id && !opt.correct && <XCircle className="text-red-500" size={20} />}
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-6 border-t border-slate-100">
        {!isSubmitted ? (
          <Button 
            onClick={handleSubmit} 
            disabled={!selectedOption} 
            className="w-full"
          >
            提交答案
          </Button>
        ) : (
          <div className="space-y-4">
             <div className={`p-4 rounded-xl ${options.find(o => o.id === selectedOption)?.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                <p className="font-semibold text-sm">
                  {options.find(o => o.id === selectedOption)?.correct ? "太棒了！回答正确。" : "不太对哦。请检查解题步骤。"}
                </p>
             </div>
             <Button variant="outline" onClick={reset} className="w-full">
               再试一次 <ArrowRight className="ml-2 w-4 h-4" />
             </Button>
          </div>
        )}
      </div>
    </div>
  );
};