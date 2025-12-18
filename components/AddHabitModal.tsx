import React, { useState } from 'react';
import { X } from 'lucide-react';
import { HabitFrequency } from '../types';

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string, xp: number, icon: string, frequency: HabitFrequency) => void;
}

// Kategorize edilmiş ikonlar
const ICON_CATEGORIES = {
  'Sağlık & Spor': ['🏃', '💪', '🧘', '🚴', '⚽', '🏋️', '🤸'],
  'Öğrenme & Gelişim': ['📚', '✍️', '🎓', '💻', '🎨', '🎵', '🎸'],
  'Yaşam & Rutin': ['💧', '🥗', '💤', '🧹', '🛁', '🪥', '🌅'],
  'Zihin & Meditasyon': ['🧠', '🕉️', '🙏', '💭', '🎯', '✨', '🌟'],
};

const AddHabitModal: React.FC<AddHabitModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [xp, setXp] = useState(10);
  const [selectedIcon, setSelectedIcon] = useState('🏃');
  const [frequency, setFrequency] = useState<HabitFrequency>('daily');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title, description, xp, selectedIcon, frequency);
      setTitle('');
      setDescription('');
      setXp(10);
      setFrequency('daily');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-dark-card rounded-2xl w-full max-w-lg shadow-2xl transform transition-all scale-100 border border-gray-100 dark:border-dark-border flex flex-col max-h-[90vh]">
        {/* Fixed Header */}
        <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200 dark:border-dark-border flex-shrink-0">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Yeni Alışkanlık Ekle</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition">
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-6">
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Sıklık</label>
              <div className="grid grid-cols-3 gap-2">
                {(['daily', 'weekly', 'monthly'] as const).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setFrequency(freq)}
                    className={`py-2.5 px-3 rounded-lg font-medium transition-all border-2 text-sm ${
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

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Alışkanlık Adı</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition placeholder-gray-400"
              placeholder="Örn: Sabah Koşusu"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Açıklama <span className="text-gray-400 text-xs">(Opsiyonel)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition placeholder-gray-400 resize-none"
              placeholder="Örn: Her sabah 30 dakika koşu yapmak"
              rows={2}
            />
          </div>

          <div className="mb-4">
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

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">İkon Seç</label>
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
                        className={`text-2xl h-10 w-10 flex items-center justify-center rounded-lg transition-all
                          ${selectedIcon === emoji 
                            ? 'bg-blue-100 dark:bg-blue-900/40 ring-2 ring-blue-400 scale-110' 
                            : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 shadow-md transition transform active:scale-95"
            >
              Ekle
            </button>
          </div>
          </form>
        </div>

        {/* Fixed Footer */}
        <div className="flex justify-end gap-3 p-6 pt-4 border-t border-gray-200 dark:border-dark-border flex-shrink-0 bg-gray-50 dark:bg-gray-800/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            İptal
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 shadow-md transition transform active:scale-95"
          >
            Ekle
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddHabitModal;