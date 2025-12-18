import React from 'react';
import { Trophy, Award, Star, Zap, Target, Flame, Crown, Medal } from 'lucide-react';
import { Achievement, User, Habit } from '../types';

interface AchievementsViewProps {
  user: User;
  habits: Habit[];
}

const AchievementsView: React.FC<AchievementsViewProps> = ({ user, habits }) => {
  // Tamamlanan alışkanlık sayısı
  const totalCompleted = habits.filter(h => h.isCompleted).length;
  const totalXP = (user.level - 1) * 100 + user.currentXP;
  
  // Başarım listesi
  const achievements: Achievement[] = [
    {
      id: 'first_habit',
      title: 'İlk Adım',
      description: 'İlk alışkanlığını ekle',
      icon: '🎯',
      requirement: 1,
      requirementType: 'total_habits',
      isUnlocked: habits.length >= 1,
    },
    {
      id: 'habit_master',
      title: 'Alışkanlık Ustası',
      description: '5 farklı alışkanlık oluştur',
      icon: '⭐',
      requirement: 5,
      requirementType: 'total_habits',
      isUnlocked: habits.length >= 5,
    },
    {
      id: 'perfect_day',
      title: 'Mükemmel Gün',
      description: 'Bugünün tüm alışkanlıklarını tamamla',
      icon: '✨',
      requirement: 1,
      requirementType: 'streak',
      isUnlocked: habits.length > 0 && totalCompleted === habits.length,
    },
    {
      id: 'week_warrior',
      title: '7 Günlük Seri',
      description: '7 gün üst üste alışkanlık tamamla',
      icon: '🔥',
      requirement: 7,
      requirementType: 'streak',
      isUnlocked: false, // Gelecekte seri takibi eklenecek
    },
    {
      id: 'level_5',
      title: 'Seviye 5',
      description: '5. seviyeye ulaş',
      icon: '👑',
      requirement: 5,
      requirementType: 'level',
      isUnlocked: user.level >= 5,
    },
    {
      id: 'level_10',
      title: 'Seviye 10',
      description: '10. seviyeye ulaş',
      icon: '💎',
      requirement: 10,
      requirementType: 'level',
      isUnlocked: user.level >= 10,
    },
    {
      id: 'xp_hunter',
      title: 'XP Avcısı',
      description: '500 XP topla',
      icon: '⚡',
      requirement: 500,
      requirementType: 'xp',
      isUnlocked: totalXP >= 500,
    },
    {
      id: 'xp_master',
      title: 'XP Efendisi',
      description: '1000 XP topla',
      icon: '🌟',
      requirement: 1000,
      requirementType: 'xp',
      isUnlocked: totalXP >= 1000,
    },
    {
      id: 'dedication',
      title: 'Kararlılık',
      description: '10 farklı alışkanlık oluştur',
      icon: '🏆',
      requirement: 10,
      requirementType: 'total_habits',
      isUnlocked: habits.length >= 10,
    },
  ];

  // Kullanıcının kazandığı badge'lere göre güncelle
  const achievementsWithUserData = achievements.map(achievement => ({
    ...achievement,
    isUnlocked: user.unlockedAchievements.includes(achievement.id)
  }));

  const unlockedCount = user.unlockedAchievements.length;
  const totalCount = achievements.length;
  const progressPercentage = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Başarım Özeti */}
      <div className="bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-500 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Trophy size={32} />
              <h2 className="text-2xl font-bold">Başarımlarım</h2>
            </div>
            <p className="text-amber-100 text-sm mb-4">
              Hedeflerini tamamla, rozetler kazan!
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">{unlockedCount}</span>
              <span className="text-xl text-amber-100">/ {totalCount}</span>
            </div>
            <div className="mt-3 bg-white/20 rounded-full h-2 w-48">
              <div 
                className="bg-white h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          <div className="text-6xl animate-bounce">
            🏆
          </div>
        </div>
      </div>

      {/* Başarım Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievementsWithUserData.map((achievement) => (
          <div
            key={achievement.id}
            className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
              achievement.isUnlocked
                ? 'bg-gradient-to-br from-white to-blue-50 dark:from-dark-card dark:to-blue-900/20 border-blue-400 dark:border-blue-600 shadow-lg hover:shadow-xl hover:scale-105'
                : 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700 opacity-60'
            }`}
          >
            {/* Kilidi açılmış badge */}
            {achievement.isUnlocked && (
              <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1.5 shadow-lg">
                <Award size={18} />
              </div>
            )}

            <div className="flex flex-col items-center text-center gap-3">
              {/* Icon */}
              <div
                className={`text-5xl p-4 rounded-full ${
                  achievement.isUnlocked
                    ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg'
                    : 'bg-gray-300 dark:bg-gray-700 grayscale'
                }`}
              >
                {achievement.icon}
              </div>

              {/* Başlık */}
              <h3
                className={`font-bold text-lg ${
                  achievement.isUnlocked
                    ? 'text-gray-800 dark:text-gray-100'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {achievement.title}
              </h3>

              {/* Açıklama */}
              <p
                className={`text-sm ${
                  achievement.isUnlocked
                    ? 'text-gray-600 dark:text-gray-300'
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {achievement.description}
              </p>

              {/* Kilit durumu */}
              {!achievement.isUnlocked && (
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="text-xl">🔒</span>
                  <span>Henüz kazanılmadı</span>
                </div>
              )}

              {achievement.isUnlocked && (
                <div className="mt-2 flex items-center gap-2 text-xs text-green-600 dark:text-green-400 font-semibold">
                  <span className="text-xl">✓</span>
                  <span>Kazanıldı!</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsView;
