import React, { useEffect, useState } from 'react';
import { Trophy, Zap, X } from 'lucide-react';

interface LevelUpToastProps {
  level: number;
  onClose: () => void;
}

const LevelUpToast: React.FC<LevelUpToastProps> = ({ level, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animasyon için kısa gecikme
    setTimeout(() => setIsVisible(true), 100);
    
    // 5 saniye sonra otomatik kapat
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div
      className={`transition-all duration-300 transform ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-2xl shadow-2xl p-6 min-w-[320px] max-w-[400px] border-2 border-purple-300 relative overflow-hidden">
        {/* Arka plan efektleri */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        {/* Parlayan animasyon */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]"></div>

        {/* Kapat butonu */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-white/80 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="relative z-10">
          {/* Icon ve başlık */}
          <div className="flex items-center gap-3 mb-3">
            <div className="text-5xl animate-bounce">
              🎉
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={18} className="animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wide">Seviye Atladın!</span>
              </div>
              <h3 className="font-bold text-2xl flex items-center gap-2">
                Seviye {level}
                <Trophy size={24} className="animate-pulse" />
              </h3>
            </div>
          </div>

          {/* Mesaj */}
          <p className="text-sm text-purple-100 mb-3">
            Harika iş çıkarıyorsun! Gelişmeye devam et! 💪
          </p>

          {/* Dekoratif yıldızlar */}
          <div className="flex justify-center gap-2">
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0ms' }}>⭐</span>
            <span className="text-2xl animate-bounce" style={{ animationDelay: '100ms' }}>⭐</span>
            <span className="text-2xl animate-bounce" style={{ animationDelay: '200ms' }}>⭐</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div className="h-full bg-white animate-[shrink_5s_linear]"></div>
        </div>
      </div>

      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default LevelUpToast;
