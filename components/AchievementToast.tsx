import React, { useEffect, useState } from 'react';
import { Trophy, X } from 'lucide-react';

interface AchievementToastProps {
  title: string;
  description: string;
  icon: string;
  onClose: () => void;
}

const AchievementToast: React.FC<AchievementToastProps> = ({ 
  title, 
  description, 
  icon, 
  onClose 
}) => {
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
      <div className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-white rounded-2xl shadow-2xl p-5 min-w-[320px] max-w-[400px] border-2 border-yellow-300 relative overflow-hidden">
        {/* Arka plan efekti */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        {/* Kapat butonu */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-white/80 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="relative z-10 flex items-start gap-4">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div className="text-5xl animate-bounce bg-white/20 rounded-full p-2">
              {icon}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 pt-1">
            <div className="flex items-center gap-2 mb-1">
              <Trophy size={18} className="animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wide">Yeni Başarım!</span>
            </div>
            <h3 className="font-bold text-lg mb-1">{title}</h3>
            <p className="text-sm text-amber-100">{description}</p>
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
      `}</style>
    </div>
  );
};

export default AchievementToast;
