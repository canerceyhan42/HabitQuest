import React from 'react';

interface ProgressBarProps {
  current: number;
  max: number;
  className?: string;
  colorClass?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  current, 
  max, 
  className = "", 
  colorClass = "bg-[#4CAF50]" 
}) => {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));

  return (
    <div className={`w-full bg-gray-200 rounded-full h-2.5 overflow-hidden ${className}`}>
      <div 
        className={`h-2.5 rounded-full transition-all duration-500 ease-out ${colorClass}`} 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;