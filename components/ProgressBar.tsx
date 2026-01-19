
import React from 'react';

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
      <div
        className="bg-emerald-500 h-2 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${Math.min(100, progress)}%` }}
      />
    </div>
  );
};

export default ProgressBar;
