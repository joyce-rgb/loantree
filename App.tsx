
import React, { useState, useCallback, useMemo } from 'react';
import { DECISION_TREE } from './data';
import { Choice, FlowState } from './types';
import StepCard from './components/StepCard';
import ProgressBar from './components/ProgressBar';

const App: React.FC = () => {
  const [state, setState] = useState<FlowState>({
    currentStepId: 'start',
    history: [],
  });

  const currentStep = useMemo(() => DECISION_TREE[state.currentStepId], [state.currentStepId]);

  const handleChoice = useCallback((choice: Choice) => {
    setState(prev => ({
      currentStepId: choice.nextStepId,
      history: choice.nextStepId === 'start' ? [] : [...prev.history, prev.currentStepId],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    if (state.history.length === 0) return;
    const newHistory = [...state.history];
    const prevStepId = newHistory.pop()!;
    setState({
      currentStepId: prevStepId,
      history: newHistory,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.history]);

  // Calculate rough progress based on depth in specific paths
  const progress = useMemo(() => {
    if (state.currentStepId === 'start') return 5;
    if (state.currentStepId.includes('success')) return 100;
    
    // Simplistic progress based on question numbers
    const match = state.currentStepId.match(/\d+/);
    if (match) {
      const qNum = parseInt(match[0], 10);
      return Math.min(95, (qNum / 13) * 100);
    }
    return 50;
  }, [state.currentStepId]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-slate-50 py-12 px-4 md:px-6">
      <div className="max-w-4xl w-full">
        <header className="text-center mb-10">
          <div className="inline-block p-2 bg-emerald-100 rounded-2xl mb-4">
             <div className="bg-emerald-600 p-3 rounded-xl shadow-inner">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
             </div>
          </div>
          <h2 className="text-slate-400 font-bold tracking-widest text-sm uppercase">Financing Decision Tool</h2>
        </header>

        {state.currentStepId !== 'start' && <ProgressBar progress={progress} />}

        <main className="flex justify-center">
          <StepCard
            step={currentStep}
            onChoice={handleChoice}
            onBack={handleBack}
            canGoBack={state.history.length > 0}
          />
        </main>

        <footer className="mt-16 text-center text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
          <p>© 2024 企業貸款輔助判定系統. 本工具僅供初步資格篩選，最終核貸結果依銀行及中小企業信用保證基金審核為準。</p>
          <div className="mt-4 flex justify-center">
            <a 
              href="https://lin.ee/QHK6Cfi" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-emerald-600 cursor-pointer transition-colors font-medium"
            >
              聯繫會計師
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
