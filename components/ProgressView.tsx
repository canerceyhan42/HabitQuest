import React from 'react';
import { BarChart, Calendar, TrendingUp, Activity } from 'lucide-react';
import { Habit, User } from '../types';

interface ProgressViewProps {
  user: User;
  habits: Habit[];
  todayHabits?: Habit[];
}

const ProgressView: React.FC<ProgressViewProps> = ({ user, habits, todayHabits }) => {
  // Bugünkü tamamlanan alışkanlık sayısı
  const habitsToCount = todayHabits || habits;
  const completedToday = habitsToCount.filter(h => h.isCompleted).length;
  const totalHabitsToday = habitsToCount.length;
  
  // Aylık özet hesaplamaları
  const currentDate = new Date();
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const currentDay = currentDate.getDate();
  
  // Aylık hedef: Her gün tüm alışkanlıkları tamamlamak
  const monthlyTarget = daysInMonth * totalHabitsToday;
  const monthlyCompleted = currentDay * completedToday; // Basitleştirilmiş hesaplama
  const monthlyPercentage = monthlyTarget > 0 ? Math.round((monthlyCompleted / monthlyTarget) * 100) : 0;
  
  // Toplam XP (mevcut level'a göre kazanılmış toplam XP)
  const totalXP = (user.level - 1) * 100 + user.currentXP; // Basitleştirilmiş
  
  // Son 30 günde kazanılan XP (user.currentXP'yi kullan)
  const recentXP = user.currentXP;
  
  // Haftalık aktivite verileri
  const today = new Date();
  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - i)); // Son 7 gün
    const dayIndex = date.getDay();
    
    // Sadece bugün için gerçek tamamlanma oranı
    if (i === 6) {
      const completionRate = totalHabitsToday > 0 
        ? Math.round((completedToday / totalHabitsToday) * 100) 
        : 0;
      return { day: dayNames[dayIndex], val: completionRate };
    }
    
    // Geçmiş günler için veri yok (0)
    return { day: dayNames[dayIndex], val: 0 };
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Bugünün Özeti */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
            <Activity size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">📅 Bugünün Özeti</h2>
        </div>
        
        <div className="flex items-center justify-between gap-6">
          <div className="flex-1">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">{Math.round((completedToday / totalHabitsToday) * 100) || 0}%</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {completedToday} / {totalHabitsToday} tamamlandı
            </p>
          </div>
          <div className="w-28 h-28 relative flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-gray-200 dark:text-gray-700" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeDasharray={`${((completedToday / totalHabitsToday) || 0) * 283} 283`}
                className="text-blue-500 dark:text-blue-400 transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-800 dark:text-gray-100">{Math.round((completedToday / totalHabitsToday) * 100) || 0}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Haftalık Aktivite */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
            <TrendingUp size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">📈 Haftalık Aktivite</h2>
        </div>
        
        <div className="h-64 flex items-end justify-around gap-1 px-2">
          {weeklyData.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
              <div className="relative w-full h-full flex items-end">
                {d.val > 0 ? (
                  <div className="relative w-full">
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 text-xs font-semibold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-lg z-10">
                      %{d.val}
                    </div>
                    <div 
                      className="w-full rounded-t-xl transition-all duration-700 ease-out relative overflow-hidden bg-gradient-to-t from-purple-500 to-purple-400 dark:from-purple-600 dark:to-purple-500 group-hover:shadow-2xl group-hover:scale-105"
                      style={{ height: `${d.val * 1.8}px`, minHeight: '8px' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20"></div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-2 rounded-t-lg bg-gray-200 dark:bg-gray-700 opacity-30"></div>
                )}
              </div>
              <span className={`text-xs font-bold ${i === 6 ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'}`}>
                {d.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Aylık Aktivite */}
      <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg">
            <Calendar size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">📊 Aylık Aktivite</h2>
        </div>
        
        <div className="h-64 flex items-end justify-around gap-1 px-2">
          {Array.from({ length: 4 }, (_, week) => {
            const weekStart = 1 + (week * 7);
            const weekEnd = Math.min(weekStart + 6, daysInMonth);
            
            let val = 0;
            if (weekStart <= currentDay) {
              const estimatedCompletion = weekStart <= currentDay && currentDay <= weekEnd ? Math.round((completedToday / totalHabitsToday) * 100) || 0 : 100;
              val = Math.min(estimatedCompletion, 100);
            }
            
            return (
              <div key={week} className="flex flex-col items-center gap-2 flex-1 group">
                <div className="relative w-full h-full flex items-end">
                  {val > 0 ? (
                    <div className="relative w-full">
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 text-xs font-semibold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-lg z-10">
                        %{val}
                      </div>
                      <div 
                        className="w-full rounded-t-xl transition-all duration-700 ease-out relative overflow-hidden bg-gradient-to-t from-green-500 to-green-400 dark:from-green-600 dark:to-green-500 group-hover:shadow-2xl group-hover:scale-105"
                        style={{ height: `${val * 1.8}px`, minHeight: '8px' }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20"></div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-2 rounded-t-lg bg-gray-200 dark:bg-gray-700 opacity-30"></div>
                  )}
                </div>
                <span className="text-xs font-bold text-gray-600 dark:text-gray-400">
                  H{week + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300">
           <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
              <Calendar size={20} />
              <h3 className="font-bold">Aylık Hedef</h3>
           </div>
           <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">{monthlyPercentage}%</div>
           <p className="text-sm text-green-500 dark:text-green-400 font-medium">
             {currentDay} / {daysInMonth} gün
           </p>
        </div>

        <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-dark-border transition-colors duration-300">
           <div className="flex items-center gap-2 mb-4 text-gray-700 dark:text-gray-300">
              <BarChart size={20} />
              <h3 className="font-bold">Toplam XP</h3>
           </div>
           <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-1">{totalXP.toLocaleString('tr-TR')} XP</div>
           <p className="text-sm text-blue-500 dark:text-blue-400 font-medium">
             Seviye {user.level}
           </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressView;