// Defines the structure for the AI's trading analysis response.
export interface AnalysisResult {
  signal: 'BUY' | 'SELL';
  reasoning: string;
  leverage: {
    recommendation: '10' | '50' | '125';
    justification: string;
  };
  exitStrategy: {
    timeframe: number;
    justification: string;
  };
  confidenceScore: number;
}