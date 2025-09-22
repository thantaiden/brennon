import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { AnalysisResult as AnalysisResultDisplay } from './components/AnalysisResult';
import ChartComponent from './components/ChartComponent';
import { getTradingAnalysis } from './services/geminiService';
import type { AnalysisResult } from './types';
import { CRYPTO_PAIRS, TIME_FRAMES } from './constants';

function App() {
  const [selectedPair, setSelectedPair] = useState(CRYPTO_PAIRS[0].value);
  const [selectedTimeframe, setSelectedTimeframe] = useState(TIME_FRAMES[0].value);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await getTradingAnalysis(selectedPair, selectedTimeframe);
      setAnalysisResult(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-secondary font-sans">
      <Header />
      <main className="container mx-auto p-4 sm:p-6">
        <div className="flex flex-col gap-6">
          <ControlPanel
            selectedPair={selectedPair}
            setSelectedPair={setSelectedPair}
            selectedTimeframe={selectedTimeframe}
            setSelectedTimeframe={setSelectedTimeframe}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ChartComponent 
                selectedPair={selectedPair} 
                selectedTimeframe={selectedTimeframe} 
              />
            </div>
            <div className="lg:col-span-1">
              <AnalysisResultDisplay
                result={analysisResult}
                isLoading={isLoading}
                error={error}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;