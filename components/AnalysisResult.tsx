
import React from 'react';
import type { AnalysisResult as AnalysisResultType } from '../types';
import { BuyIcon, SellIcon, LeverageIcon, ClockIcon, InfoIcon, ShieldIcon } from './IconComponents';

interface AnalysisResultProps {
  result: AnalysisResultType | null;
  isLoading: boolean;
  error: string | null;
}

const ResultCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; }> = ({ icon, title, children }) => (
    <div className="bg-brand-bg/50 border border-brand-border rounded-lg p-4">
        <div className="flex items-center gap-3 mb-2">
            {icon}
            <h3 className="text-md font-semibold text-brand-muted">{title}</h3>
        </div>
        <div className="pl-9">{children}</div>
    </div>
);

const SkeletonCard: React.FC = () => (
  <div className="bg-brand-bg/50 border border-brand-border rounded-lg p-4 animate-pulse">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-6 h-6 bg-brand-border rounded-full"></div>
      <div className="h-4 bg-brand-border rounded w-1/3"></div>
    </div>
    <div className="pl-9 space-y-2">
      <div className="h-5 bg-brand-border rounded w-1/2"></div>
      <div className="h-4 bg-brand-border rounded w-full"></div>
    </div>
  </div>
);

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      );
    }
    
    if (error) {
        return (
          <div className="border-l-4 border-brand-danger bg-brand-danger/10 text-brand-danger p-4 rounded-r-lg" role="alert">
            <p className="font-bold">Analysis Failed</p>
            <p>{error}</p>
          </div>
        );
    }

    if (!result) {
      return (
        <div className="text-center p-8 border-2 border-dashed border-brand-border rounded-lg">
          <InfoIcon className="mx-auto w-12 h-12 text-brand-muted mb-4"/>
          <h2 className="text-xl font-semibold text-brand-secondary">Awaiting Analysis</h2>
          <p className="text-brand-muted mt-2">
            Select a crypto pair and time frame, then click "Analyze Now" to get AI-powered trading signals.
          </p>
        </div>
      );
    }
    
    const isBuy = result.signal === 'BUY';
    const signalColor = isBuy ? 'text-brand-success' : 'text-brand-danger';
    const signalBg = isBuy ? 'bg-brand-success/10' : 'bg-brand-danger/10';
    const SignalIcon = isBuy ? BuyIcon : SellIcon;

    return (
      <div className="space-y-4">
        <div className={`p-4 rounded-lg border border-brand-border ${signalBg}`}>
            <div className="flex items-center gap-3 mb-2">
                <SignalIcon className={`w-7 h-7 ${signalColor}`} />
                <h3 className={`text-2xl font-bold ${signalColor}`}>
                  Signal: {result.signal}
                </h3>
            </div>
             <p className="text-brand-secondary text-sm pl-10">{result.reasoning}</p>
        </div>
        
        <ResultCard icon={<LeverageIcon className="w-6 h-6 text-brand-primary" />} title="Leverage">
            <p className="text-xl font-bold text-brand-secondary">x{result.leverage.recommendation}</p>
            <p className="text-sm text-brand-muted">{result.leverage.justification}</p>
        </ResultCard>

        <ResultCard icon={<ClockIcon className="w-6 h-6 text-brand-primary" />} title="Exit Strategy">
            <p className="text-xl font-bold text-brand-secondary">{result.exitStrategy.timeframe} minutes</p>
            <p className="text-sm text-brand-muted">{result.exitStrategy.justification}</p>
        </ResultCard>
        
        <ResultCard icon={<ShieldIcon className="w-6 h-6 text-brand-primary" />} title="Confidence Score">
          <div className="flex items-center gap-3">
             <div className="w-full bg-brand-border rounded-full h-2.5">
                <div 
                  className="bg-brand-primary h-2.5 rounded-full" 
                  style={{ width: `${result.confidenceScore * 100}%` }}
                ></div>
            </div>
            <span className="font-bold text-brand-primary">{ (result.confidenceScore * 100).toFixed(0) }%</span>
          </div>
        </ResultCard>

      </div>
    );
  };

  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-4 sm:p-6 shadow-lg h-full">
      <h2 className="text-xl font-bold mb-4 pb-2 border-b border-brand-border">AI Analysis</h2>
      {renderContent()}
    </div>
  );
};
