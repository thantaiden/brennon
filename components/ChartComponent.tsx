import React, { useEffect, useRef } from 'react';

// Make TradingView available on the window object for the script
declare global {
    interface Window {
        TradingView: any;
    }
}

interface ChartComponentProps {
  selectedPair: string;
  selectedTimeframe: string;
}

// Helper to map our app's timeframe to TradingView's interval format
const mapTimeframeToInterval = (timeframe: string): string => {
    switch (timeframe) {
        case '15m': return '15';
        case '1h': return '60';
        case '4h': return '240';
        default: return '15';
    }
};

const ChartComponent: React.FC<ChartComponentProps> = ({ selectedPair, selectedTimeframe }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current || typeof window.TradingView === 'undefined') {
      return;
    }
    
    // Clear the container before creating a new widget
    chartContainerRef.current.innerHTML = '';

    const tradingViewSymbol = `BINANCE:${selectedPair.replace('/', '')}`;
    const widgetOptions = {
      autosize: true,
      symbol: tradingViewSymbol,
      interval: mapTimeframeToInterval(selectedTimeframe),
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: "en",
      toolbar_bg: "#f1f3f6",
      enable_publishing: false,
      withdateranges: true,
      hide_side_toolbar: false,
      allow_symbol_change: false,
      container_id: chartContainerRef.current.id,
      details: true,
      studies: [
          "RSI@tv-basicstudies",
          "MACD@tv-basicstudies",
          "BollingerBands@tv-basicstudies"
      ]
    };

    new window.TradingView.widget(widgetOptions);

  }, [selectedPair, selectedTimeframe]);

  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg shadow-lg h-[450px]">
        <div id="tradingview-chart-container" ref={chartContainerRef} className="w-full h-full" />
    </div>
  );
};

export default ChartComponent;