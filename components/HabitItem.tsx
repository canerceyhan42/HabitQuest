import React from 'react';
import { Habit } from '../types';
import { Check, Trash2, Edit2 } from 'lucide-react';

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  frequencyBadge?: string;
}

const HabitItem: React.FC<HabitItemProps> = ({ habit, onToggle, onDelete, onEdit, frequencyBadge }) => {
  const getFrequencyColor = (frequency: string) => {
    switch(frequency) {
      case 'haftalık': return 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-600';
      case 'aylık': return 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 border border-orange-300 dark:border-orange-600';
      default: return 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-600';
    }
  };
  return (
    <li 
      className={`
        relative overflow-hidden rounded-xl p-4 mb-3 flex items-center transition-all duration-300 border
        hover:shadow-md cursor-pointer group
        ${habit.isCompleted 
          ? 'bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 opacity-90' 
          : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border hover:border-blue-200 dark:hover:border-blue-800'}
      `}
    >
      {/* Clickable Area for Toggle */}
      <div className="flex items-center flex-grow" onClick={() => onToggle(habit.id)}>
        {/* Icon */}
        <div className={`
          text-2xl mr-4 w-10 text-center transition-transform duration-300 
          ${habit.isCompleted ? 'grayscale scale-90 opacity-60' : 'scale-100'}
        `}>
          {habit.icon}
        </div>

        {/* Info */}
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-1">
            <h4 className={`
              text-base font-medium transition-colors duration-300
              ${habit.isCompleted 
                ? 'text-gray-400 dark:text-gray-500 line-through' 
                : 'text-gray-800 dark:text-gray-200'}
            `}>
              {habit.title}
            </h4>
            {frequencyBadge && (
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border flex items-center gap-1 w-fit ${getFrequencyColor(frequencyBadge)}`}>
                {frequencyBadge === 'haftalık' && '📆 Haftalık'}
                {frequencyBadge === 'aylık' && '📊 Aylık'}
              </span>
            )}
          </div>
          {habit.description && (
            <p className={`
              text-xs mt-0.5 mb-1 transition-colors duration-300
              ${habit.isCompleted 
                ? 'text-gray-400 dark:text-gray-600' 
                : 'text-gray-500 dark:text-gray-400'}
            `}>
              {habit.description}
            </p>
          )}
          <span className={`
            text-sm font-bold transition-colors duration-300
            ${habit.isCompleted ? 'text-green-500 dark:text-green-400' : 'text-blue-500 dark:text-blue-400'}
          `}>
            +{habit.xpValue} Puan
          </span>
        </div>

        {/* Checkbox / Status */}
        <div className={`
          w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 mr-4
          ${habit.isCompleted 
            ? 'bg-green-100 dark:bg-green-900/30 border-green-500 dark:border-green-400 scale-110' 
            : 'bg-transparent border-gray-300 dark:border-gray-500 group-hover:border-blue-400 dark:group-hover:border-blue-400'}
        `}>
          {habit.isCompleted && (
            <Check size={18} className="text-green-600 dark:text-green-400" strokeWidth={3} />
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1">
        {/* Edit Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onEdit(habit.id);
          }}
          className="p-2 text-gray-300 hover:text-blue-500 dark:text-gray-600 dark:hover:text-blue-400 transition-colors z-10"
          title="Alışkanlığı Düzenle"
        >
          <Edit2 size={18} />
        </button>

        {/* Delete Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onDelete(habit.id);
          }}
          className="p-2 text-gray-300 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors z-10"
          title="Alışkanlığı Sil"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </li>
  );
};

export default HabitItem;