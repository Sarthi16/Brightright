import React from 'react';
import { BarChart3 } from './icons.tsx';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/60 backdrop-blur-sm border-b border-sky-500/20 sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-8 h-8 text-sky-400" />
            <span className="text-xl font-bold text-gray-100">LocalRate AI</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
