import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Habit, HabitFrequency } from '../types';

interface EditHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: (id: string, title: string, description: string, xp: number, icon: string, frequency: HabitFrequency) => void;
  habit: Habit | null;
}

// Kategorize edilmiş ikonlar
const ICON_CATEGORIES = {
  'Sağlık & Spor': ['🏃', '💪', '🧘', '🚴', '⚽', '🏋️', '🤸'],
  'Öğrenme & Gelişim': ['📚', '✍️', '🎓', '💻', '🎨', '🎵', '🎸'],
  'Yaşam & Rutin': ['💧', '🥗', '💤', '🧹', '🛁', '🪥', '🌅'],
  'Zihin & Meditasyon': ['🧠', '🕉️', '🙏', '💭', '🎯', '✨', '🌟'],
};

const EditHabitModal: React.FC<EditHabitModalProps> = ({ isOpen, onClose, onEdit, habit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [xp, setXp] = useState(10);
  const [selectedIcon, setSelectedIcon] = useState('🏃');
  const [frequency, setFrequency] = useState<HabitFrequency>('daily');

  useEffect(() => {
    if (habit) {
      setTitle(habit.title);
      setDescription(habit.description || '');
      setXp(habit.xpValue);
      setSelectedIcon(habit.icon);
      setFrequency(habit.frequency);
    }
  }, [habit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && habit) {
      onEdit(habit.id, title.trim(), description, xp, selectedIcon, frequency);
      onClose();
    }
  };

  if (!isOpen || !habit) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-dark-card rounded-2xl w-[90%] max-w-lg shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200 dark:border-dark-border flex-shrink-0">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Alışkanlığı Düzenle</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
          {/* Frequency Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Sıklık
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['daily', 'weekly', 'monthly'] as const).map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  className={`py-2.5 px-3 rounded-lg font-medium text-sm transition-all border-2 ${
                    frequency === freq
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600 hover:border-blue-400'
                  }`}
                >
                  {freq === 'daily' && '📅 Günlük'}
                  {freq === 'weekly' && '📆 Haftalık'}
                  {freq === 'monthly' && '📊 Aylık'}
                </button>
              ))}
            </div>
          </div>

          {/* Title Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Alışkanlık Adı
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none transition-all"
              placeholder="Örn: Sabah Koşusu"
              required
            />
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Açıklama <span className="text-gray-400 text-xs">(Opsiyonel)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none transition-all resize-none"
              placeholder="Örn: Her sabah 30 dakika koşu yapmak"
              rows={2}
            />
          </div>

          {/* XP Slider */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              XP Değeri: <span className="text-blue-600 dark:text-blue-400 font-bold">{xp}</span>
            </label>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={xp}
              onChange={(e) => setXp(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>Kolay (5)</span>
              <span>Orta (25)</span>
              <span>Zor (50)</span>
            </div>
          </div>

          {/* Icon Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              İkon Seç
            </label>
            <div className="space-y-4">
              {Object.entries(ICON_CATEGORIES).map(([category, icons]) => (
                <div key={category}>
                  <h4 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">{category}</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {icons.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setSelectedIcon(emoji)}
                        className={`text-2xl p-2 rounded-lg transition-all duration-200
                          ${selectedIcon === emoji 
                            ? 'bg-blue-100 dark:bg-blue-900/30 ring-2 ring-blue-500 dark:ring-blue-400 scale-110' 
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}
                        `}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-lg font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl active:scale-95"
            >
              Kaydet
            </button>
          </div>
          </form>
        </div>

        {/* Fixed Footer */}
        <div className="flex gap-3 p-6 pt-4 border-t border-gray-200 dark:border-dark-border flex-shrink-0 bg-gray-50 dark:bg-gray-800/50">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-lg font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            İptal
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl active:scale-95"
          >
            Kaydet
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditHabitModal;
