
import React from 'react';
import { CRYPTO_PAIRS, TIME_FRAMES } from '../constants';
import { SparklesIcon } from './IconComponents';

interface ControlPanelProps {
  selectedPair: string;
  setSelectedPair: (pair: string) => void;
  selectedTimeframe: string;
  setSelectedTimeframe: (timeframe: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const SelectInput: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string, label: string }[] }> = ({ options, ...props }) => {
  return (
    <select
      {...props}
      className="bg-brand-bg border border-brand-border rounded-md px-3 py-2 text-brand-secondary focus:ring-2 focus:ring-brand-primary focus:outline-none w-full transition-colors"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  );
};

export const ControlPanel: React.FC<ControlPanelProps> = ({
  selectedPair,
  setSelectedPair,
  selectedTimeframe,
  setSelectedTimeframe,
  onAnalyze,
  isLoading,
}) => {
  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-4 shadow-lg flex flex-col sm:flex-row gap-4 items-center">
      <div className="w-full sm:w-1/3">
        <label htmlFor="pair-select" className="block text-sm font-medium text-brand-muted mb-1">
          Crypto Pair
        </label>
        <SelectInput
          id="pair-select"
          value={selectedPair}
          onChange={(e) => setSelectedPair(e.target.value)}
          options={CRYPTO_PAIRS}
          disabled={isLoading}
        />
      </div>
      <div className="w-full sm:w-1/3">
        <label htmlFor="timeframe-select" className="block text-sm font-medium text-brand-muted mb-1">
          Time Frame
        </label>
        <SelectInput
          id="timeframe-select"
          value={selectedTimeframe}
          onChange={(e) => setSelectedTimeframe(e.target.value)}
          options={TIME_FRAMES}
          disabled={isLoading}
        />
      </div>
      <div className="w-full sm:w-auto sm:self-end">
        <button
          onClick={onAnalyze}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white font-bold py-2 px-6 rounded-md hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-surface focus:ring-brand-primary transition-all duration-200 disabled:bg-brand-muted disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              Analyze Now
            </>
          )}
        </button>
      </div>
    </div>
  );
};
