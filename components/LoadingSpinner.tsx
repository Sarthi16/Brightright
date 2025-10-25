import React from 'react';
import { Loader } from './icons.tsx';

const LoadingSpinner: React.FC = () => {
  return (
    <div role="status">
      <Loader className="w-12 h-12 text-sky-500 animate-spin" />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;
