export type HabitFrequency = 'daily' | 'weekly' | 'monthly';

export interface Habit {
  id: string;
  title: string;
  description?: string;
  xpValue: number;
  isCompleted: boolean;
  icon: string;
  frequency: HabitFrequency;
  createdDate: string; // ISO string
  lastCompletedDate?: string; // ISO string - en son tamamlanılan tarih
}

export interface User {
  name: string;
  email: string;
  level: number;
  currentXP: number;
  maxXP: number;
  avatar: string;
  profileImage?: string; // Base64 veya URL formatında profil resmi
  unlockedAchievements: string[]; // Kullanıcının kazandığı achievement ID'leri
}

export interface NavItem {
  label: string;
  icon: string;
  id: 'home' | 'progress' | 'achievements';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: number;
  requirementType: 'streak' | 'total_habits' | 'level' | 'xp';
  isUnlocked: boolean;
  unlockedAt?: string;
}