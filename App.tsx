import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HabitItem from './components/HabitItem';
import AddHabitModal from './components/AddHabitModal';
import EditHabitModal from './components/EditHabitModal';
import ProfileEditModal from './components/ProfileEditModal';
import Login from './components/Login';
import ProgressView from './components/ProgressView';
import AchievementsView from './components/AchievementsView';
import AchievementToast from './components/AchievementToast';
import LevelUpToast from './components/LevelUpToast';
import { Habit, User, Achievement, HabitFrequency } from './types';
import { Plus, Flame, Trophy } from 'lucide-react';

const App: React.FC = () => {
  // --- Initialize State from LocalStorage (Session Cache) ---
  
  // Her açılışta login ekranı göster
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('hq_isDarkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem('hq_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Eski verileri yeni formata güncelle
      return {
        ...parsed,
        unlockedAchievements: parsed.unlockedAchievements || []
      };
    }
    return {
      name: '',
      email: '',
      level: 1,
      currentXP: 0,
      maxXP: 100,
      avatar: '👤',
      unlockedAchievements: []
    };
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('hq_habits');
    if (!saved) return [];
    
    const parsed = JSON.parse(saved);
    // Eski alışkanlıkları yeni formata migrate et
    return parsed.map((habit: any) => ({
      ...habit,
      frequency: habit.frequency || 'daily',
      createdDate: habit.createdDate || new Date().toISOString(),
      lastCompletedDate: habit.lastCompletedDate || undefined
    }));
  });

  // --- UI State ---
  const [activeTab, setActiveTab] = useState<'home' | 'progress' | 'achievements'>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isProfileEditModalOpen, setIsProfileEditModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [achievementToast, setAchievementToast] = useState<Achievement | null>(null);
  const [levelUpToast, setLevelUpToast] = useState<number | null>(null);

  // formatted Date
  const todayDate = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long'
  });

  // --- Effects ---
  
  // 0. Reset habits if needed (weekly/monthly habits that were completed yesterday)
  useEffect(() => {
    if (habits.length > 0) {
      const resetHabits = resetHabitsIfNeeded(habits);
      if (JSON.stringify(resetHabits) !== JSON.stringify(habits)) {
        setHabits(resetHabits);
      }
    }
  }, []);

  // 1. Dark Mode
  useEffect(() => {
    localStorage.setItem('hq_isDarkMode', JSON.stringify(isDarkMode));
    
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // 2. Sync Data to Persistent "Database" (hq_users_db)
  // Whenever user stats or habits change, update the specific user in the DB array
  useEffect(() => {
    if (isAuthenticated && user.email) {
      const dbString = localStorage.getItem('hq_users_db');
      if (dbString) {
        const db = JSON.parse(dbString);
        // Find the index of the current user
        const userIndex = db.findIndex((u: any) => u.email === user.email);
        
        if (userIndex > -1) {
          // Update only this user's data
          db[userIndex] = {
            ...db[userIndex],
            level: user.level,
            currentXP: user.currentXP,
            maxXP: user.maxXP,
            unlockedAchievements: user.unlockedAchievements,
            habits: habits // Save the habits to the user's record
          };
          localStorage.setItem('hq_users_db', JSON.stringify(db));
        }
      }
    }
  }, [user.level, user.currentXP, user.maxXP, user.unlockedAchievements, habits, isAuthenticated, user.email]);

  // 3. Achievement Tracking System
  useEffect(() => {
    if (!isAuthenticated) return;

    const totalXP = (user.level - 1) * 100 + user.currentXP;
    
    // Tüm olası başarımlar
    const allAchievements: Achievement[] = [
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
        isUnlocked: todayHabits.length > 0 && todayHabits.every(h => h.isCompleted),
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

    // Yeni kazanılan başarımları kontrol et
    const newlyUnlocked = allAchievements.filter(
      achievement => achievement.isUnlocked && !user.unlockedAchievements.includes(achievement.id)
    );

    if (newlyUnlocked.length > 0) {
      // İlk yeni başarımı göster
      const newAchievement = newlyUnlocked[0];
      
      // Kullanıcının başarım listesine ekle
      setUser(prev => ({
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, newAchievement.id]
      }));

      // Toast bildirimi göster
      setAchievementToast(newAchievement);
    }
  }, [habits, user.level, user.currentXP, isAuthenticated]);


  // --- Handlers ---

  const handleLogin = (name: string, email: string) => {
    // Determine user data source:
    // Try to find the user in the "Database" to get their saved habits and stats
    const dbString = localStorage.getItem('hq_users_db');
    let loadedUser: User = {
      name,
      email,
      level: 1,
      currentXP: 0,
      maxXP: 100,
      avatar: '👤',
      profileImage: undefined,
      unlockedAchievements: []
    };
    let loadedHabits: Habit[] = [];

    if (dbString) {
      const db = JSON.parse(dbString);
      const foundUser = db.find((u: any) => u.email === email);
      
      if (foundUser) {
        // If user exists in DB, load their specific data
        loadedUser = {
          ...loadedUser,
          name: foundUser.name || name,
          level: foundUser.level || 1,
          currentXP: foundUser.currentXP || 0,
          maxXP: foundUser.maxXP || 100,
          profileImage: foundUser.profileImage || undefined,
          unlockedAchievements: foundUser.unlockedAchievements || [],
        };
        // Migrate old habits format to new format
        loadedHabits = (foundUser.habits || []).map((h: any) => ({
          ...h,
          frequency: h.frequency || 'daily',
          createdDate: h.createdDate || new Date().toISOString(),
          lastCompletedDate: h.lastCompletedDate || undefined
        }));
      }
    }

    setUser(loadedUser);
    setHabits(loadedHabits);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Clear session state
    setHabits([]);
    setUser({
      name: '',
      email: '',
      level: 1,
      currentXP: 0,
      maxXP: 100,
      avatar: '👤',
      unlockedAchievements: []
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleToggleHabit = (id: string) => {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    const isNowCompleted = !habit.isCompleted;
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    setHabits(prev => prev.map(h => 
      h.id === id 
        ? { 
            ...h, 
            isCompleted: isNowCompleted,
            lastCompletedDate: isNowCompleted ? today : h.lastCompletedDate
          } 
        : h
    ));

    setUser(prevUser => {
      let newXP = isNowCompleted 
        ? prevUser.currentXP + habit.xpValue 
        : prevUser.currentXP - habit.xpValue;
      
      let newLevel = prevUser.level;
      let newMaxXP = prevUser.maxXP;

      if (newXP >= prevUser.maxXP) {
        newLevel += 1;
        newXP = newXP - prevUser.maxXP;
        newMaxXP = Math.floor(prevUser.maxXP * 1.2); 
        // Toast bildirimi göster
        setTimeout(() => setLevelUpToast(newLevel), 100);
      } else if (newXP < 0) {
        newXP = 0;
      }

      return {
        ...prevUser,
        level: newLevel,
        currentXP: newXP,
        maxXP: newMaxXP
      };
    });
  };

  const handleAddHabit = (title: string, description: string, xp: number, icon: string, frequency: HabitFrequency) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      title,
      description: description || undefined,
      xpValue: xp,
      isCompleted: false,
      icon,
      frequency,
      createdDate: new Date().toISOString()
    };
    setHabits([...habits, newHabit]);
  };

  const handleDeleteHabit = (id: string) => {
    if (confirm('Bu alışkanlığı silmek istediğine emin misin?')) {
      const habitToRemove = habits.find(h => h.id === id);
      setHabits(habits.filter(h => h.id !== id));
      
      // If the habit was completed, remove the XP gained from it
      if (habitToRemove && habitToRemove.isCompleted) {
        setUser(prevUser => {
          let newXP = prevUser.currentXP - habitToRemove.xpValue;
          if (newXP < 0) newXP = 0;
          return {
            ...prevUser,
            currentXP: newXP
          };
        });
      }
    }
  };

  const handleEditHabit = (id: string, title: string, description: string, xp: number, icon: string, frequency: HabitFrequency) => {
    setHabits(habits.map(habit => 
      habit.id === id 
        ? { ...habit, title, description: description || undefined, xpValue: xp, icon, frequency }
        : habit
    ));
  };

  const handleOpenEditModal = (id: string) => {
    const habit = habits.find(h => h.id === id);
    if (habit) {
      setEditingHabit(habit);
      setIsEditModalOpen(true);
    }
  };

  // Reset Daily habits if not completed today
  const resetHabitsIfNeeded = (habitsToCheck: Habit[]) => {
    const today = new Date();
    const todayISO = today.toISOString().split('T')[0]; // YYYY-MM-DD
    
    return habitsToCheck.map(habit => {
      if (habit.frequency === 'daily' && habit.lastCompletedDate !== todayISO && habit.isCompleted) {
        return { ...habit, isCompleted: false };
      }
      return habit;
    });
  };

  // Get habits to display today (Daily + Weekly/7 days + Monthly/30 days)
  const getHabitsForToday = (): Habit[] => {
    const today = new Date();

    return habits.filter(habit => {
      if (habit.frequency === 'daily') return true;

      if (habit.frequency === 'weekly') {
        const createdDate = new Date(habit.createdDate);
        const daysSinceCreation = Math.floor(
          (today.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        return daysSinceCreation < 7;
      }

      if (habit.frequency === 'monthly') {
        const createdDate = new Date(habit.createdDate);
        const daysSinceCreation = Math.floor(
          (today.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        return daysSinceCreation < 30;
      }

      return false;
    });
  };

  const todayHabits = getHabitsForToday();
  const completedCount = todayHabits.filter(h => h.isCompleted).length;

  if (!isAuthenticated) {
    return (
      <Login 
        onLogin={handleLogin} 
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7f6] dark:bg-dark-bg transition-colors duration-300 font-sans text-gray-800 dark:text-dark-text pb-10">
      
      <Header 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onEditProfile={() => setIsProfileEditModalOpen(true)}
      />

      <div className="w-[90%] max-w-[1100px] mx-auto pt-8">
        
        {/* --- ANA SAYFA GÖRÜNÜMÜ --- */}
        {activeTab === 'home' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in-95 duration-300">
            
            {/* Left Column: Habits List */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-dark-card rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-dark-border min-h-[500px] transition-colors duration-300">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-100">Bugünün Alışkanlıkları</h2>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">{todayDate}</span>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-4 py-2.5 font-semibold text-sm flex items-center transition-all shadow-md hover:shadow-lg active:scale-95"
                  >
                    <Plus size={20} className="mr-1.5" strokeWidth={3} />
                    Yeni Alışkanlık
                  </button>
                </div>

                {habits.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-500 p-6 rounded-full mb-4 text-4xl">
                      ✨
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Listen Boş</h3>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xs mb-6">
                      Henüz hiç alışkanlık eklemedin. Gelişim yolculuğuna başlamak için ilk görevini oluştur!
                    </p>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                      Hemen bir tane ekle
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Günlük Alışkanlıklar (Daily + Weekly + Monthly) */}
                    {todayHabits.length > 0 && (
                      <div>
                        <h3 className="text-sm font-bold text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
                          <span className="text-lg">📅</span> Bugünün Alışkanlıkları
                        </h3>
                        <ul className="space-y-3">
                          {todayHabits.map(habit => (
                            <HabitItem 
                              key={habit.id} 
                              habit={habit} 
                              onToggle={handleToggleHabit} 
                              onDelete={handleDeleteHabit}
                              onEdit={handleOpenEditModal}
                              frequencyBadge={habit.frequency !== 'daily' ? (habit.frequency === 'weekly' ? 'haftalık' : 'aylık') : undefined}
                            />
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Gösterilecek alışkanlık yoksa mesaj */}
                    {todayHabits.length === 0 && (
                      <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                        Bugün için alışkanlık yok! Dinlen ve sana özel günü koru 🌟
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Motivation & Stats */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Motivation Card */}
              <section className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-2xl shadow-blue-200 dark:shadow-none shadow-xl flex justify-between items-center relative overflow-hidden">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-white opacity-10 rounded-full"></div>
                
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-1">
                    {todayHabits.length > 0 && completedCount === todayHabits.length 
                      ? "Muhteşemsin!" 
                      : completedCount > 0 
                        ? "Harika Gidiyorsun!" 
                        : todayHabits.length > 0
                          ? "Hadi Başlayalım!"
                          : "Dinlen"}
                  </h3>
                  <p className="text-blue-100 text-sm opacity-90">
                    {todayHabits.length === 0 
                      ? "Bugün için alışkanlık yok."
                      : `Bugün ${completedCount} / ${todayHabits.length} tamamladın.`}
                  </p>
                </div>
                <div className="text-4xl relative z-10 animate-pulse">
                  <Flame />
                </div>
              </section>

               {/* Stats Summary */}
               <section className="bg-white dark:bg-dark-card dark:border-dark-border p-6 rounded-2xl shadow-sm border border-gray-100 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-lg">
                      <Trophy size={20} />
                    </div>
                    <h3 className="font-bold text-gray-800 dark:text-gray-100">Günlük Özet</h3>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{habits.length}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Hedef</div>
                    </div>
                    <div className="h-10 w-[1px] bg-gray-200 dark:bg-gray-700"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{completedCount}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Biten</div>
                    </div>
                    <div className="h-10 w-[1px] bg-gray-200 dark:bg-gray-700"></div>
                     <div className="text-center">
                      <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                        {habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0}%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Başarım</div>
                    </div>
                  </div>
               </section>
            </div>
          </div>
        )}

        {/* --- İLERLEME GÖRÜNÜMÜ --- */}
        {activeTab === 'progress' && <ProgressView user={user} habits={todayHabits} todayHabits={todayHabits} />}

        {/* --- BAŞARIMLAR GÖRÜNÜMÜ --- */}
        {activeTab === 'achievements' && <AchievementsView user={user} habits={habits} />}

      </div>

      <AddHabitModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddHabit} 
      />

      <EditHabitModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingHabit(null);
        }}
        onEdit={handleEditHabit}
        habit={editingHabit}
      />

      {/* Toast Notifications Container */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-4">
        {/* Level Up Toast Notification - Önce seviye bildirimi */}
        {levelUpToast && (
          <LevelUpToast
            level={levelUpToast}
            onClose={() => setLevelUpToast(null)}
          />
        )}

        {/* Achievement Toast Notification - Sonra badge bildirimi */}
        {achievementToast && (
          <AchievementToast
            title={achievementToast.title}
            description={achievementToast.description}
            icon={achievementToast.icon}
            onClose={() => setAchievementToast(null)}
          />
        )}

        {/* Profile Edit Modal */}
        <ProfileEditModal
          isOpen={isProfileEditModalOpen}
          user={user}
          onClose={() => setIsProfileEditModalOpen(false)}
          onSave={(updatedUser) => {
            setUser(updatedUser);
            
            // Save updated user to localStorage
            const dbString = localStorage.getItem('hq_users_db');
            if (dbString) {
              const db = JSON.parse(dbString);
              const userIndex = db.findIndex((u: any) => u.email === user.email);
              if (userIndex > -1) {
                db[userIndex] = {
                  ...db[userIndex],
                  name: updatedUser.name,
                  profileImage: updatedUser.profileImage,
                };
                localStorage.setItem('hq_users_db', JSON.stringify(db));
              }
            }
            
            setIsProfileEditModalOpen(false);
          }}
        />
      </div>

    </div>
  );
};

export default App;