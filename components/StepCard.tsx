
import React from 'react';
import { Step, Choice } from '../types';
import { CheckCircle, AlertTriangle, XCircle, Info, ArrowLeft, RefreshCw, ExternalLink } from 'lucide-react';

interface StepCardProps {
  step: Step;
  onChoice: (choice: Choice) => void;
  onBack: () => void;
  canGoBack: boolean;
}

const StepCard: React.FC<StepCardProps> = ({ step, onChoice, onBack, canGoBack }) => {
  const getIcon = () => {
    switch (step.status) {
      case 'success': return <CheckCircle className="w-12 h-12 text-emerald-500" />;
      case 'warning': return <AlertTriangle className="w-12 h-12 text-amber-500" />;
      case 'error': return <XCircle className="w-12 h-12 text-rose-500" />;
      case 'info': return <Info className="w-12 h-12 text-blue-500" />;
      default: return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 max-w-2xl w-full transition-all duration-300 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex justify-between items-center mb-6">
        {canGoBack && (
          <button
            onClick={onBack}
            className="flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-1" />
            <span className="text-sm">返回</span>
          </button>
        )}
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
          {step.type === 'start' ? '歡迎' : step.type === 'question' ? '資格檢測' : '結果分析'}
        </span>
      </div>

      <div className="text-center mb-8">
        {step.type === 'result' && <div className="flex justify-center mb-4">{getIcon()}</div>}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{step.title}</h1>
        {step.description && (
          <p className="text-gray-600 leading-relaxed text-lg">{step.description}</p>
        )}
        {step.question && (
          <p className="text-xl font-medium text-gray-800 mt-4 leading-snug">{step.question}</p>
        )}
      </div>

      {step.checklist && step.checklist.length > 0 && (
        <div className="mb-8 bg-slate-50 p-6 rounded-xl border border-slate-100">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-emerald-500" />
            必備清單 / 關鍵重點
          </h3>
          <ul className="space-y-3">
            {step.checklist.map((item, i) => (
              <li key={i} className="flex items-start text-gray-700">
                <span className="inline-block w-5 h-5 rounded border border-gray-300 mr-3 mt-0.5 flex-shrink-0"></span>
                <span className="text-sm md:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {step.tips && step.tips.length > 0 && (
        <div className="mb-8 bg-amber-50 p-6 rounded-xl border border-amber-100">
          <h3 className="font-bold text-amber-800 mb-3 flex items-center">
            <Info className="w-5 h-5 mr-2" />
            專業提示
          </h3>
          <ul className="space-y-2 list-disc list-inside text-amber-900 opacity-90 text-sm md:text-base">
            {step.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {step.links && step.links.length > 0 && (
        <div className="mb-8 space-y-3">
          {step.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center p-4 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors font-medium border border-blue-200"
            >
              {link.label}
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 mt-10">
        {step.choices?.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoice(choice)}
            className={`
              relative w-full py-4 px-6 rounded-xl font-bold text-lg transition-all transform active:scale-[0.98] flex items-center justify-center
              ${choice.nextStepId === 'start' ? 'border-2 border-gray-300 text-gray-600 hover:bg-gray-50' : ''}
              ${!choice.style || choice.style === 'primary' ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200' : ''}
              ${choice.style === 'secondary' ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : ''}
              ${choice.style === 'danger' ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-200' : ''}
            `}
          >
            {choice.nextStepId === 'start' && <RefreshCw className="w-5 h-5 mr-2" />}
            {choice.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StepCard;
