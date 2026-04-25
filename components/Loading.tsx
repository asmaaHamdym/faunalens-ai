import React from 'react';
import { Scan } from 'lucide-react';

export const Loading: React.FC = () => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center px-4">
      <div className="relative">
        <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <Scan className="w-16 h-16 text-purple-400 animate-pulse relative z-10" />
      </div>
      <h2 className="mt-8 text-2xl font-bold text-white text-center">Analyzing Image</h2>
      <p className="mt-2 text-slate-400 text-center max-w-sm">
        Our AI is examining features to identify the species. This usually takes just a few seconds.
      </p>
      
      <div className="mt-8 w-full max-w-xs bg-slate-800 rounded-full h-1.5 overflow-hidden">
        <div className="bg-purple-500 h-1.5 rounded-full w-1/3 animate-[shimmer_1.5s_infinite] translate-x-[-100%]"></div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};