
import React from 'react';
import { AnalyticsIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="bg-brand-surface border-b border-brand-border p-4 shadow-md">
      <div className="container mx-auto flex items-center gap-3">
        <AnalyticsIcon className="w-8 h-8 text-brand-primary" />
        <h1 className="text-xl sm:text-2xl font-bold text-brand-secondary tracking-tight">
          Crypto Futures <span className="text-brand-primary">AI Analyst</span>
        </h1>
      </div>
    </header>
  );
};
