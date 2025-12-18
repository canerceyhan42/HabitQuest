import React, { useState, useRef, useEffect } from 'react';
import { User, NavItem } from '../types';
import ProgressBar from './ProgressBar';
import { Settings, LogOut, Moon, Sun, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: 'home' | 'progress' | 'achievements') => void;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onEditProfile: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  user, 
  activeTab, 
  setActiveTab, 
  onLogout,
  isDarkMode,
  toggleDarkMode,
  onEditProfile
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navItems: NavItem[] = [
    { label: 'Ana Sayfa', icon: '🏠', id: 'home' },
    { label: 'İlerleme', icon: '📅', id: 'progress' },
    { label: 'Başarımlar', icon: '🏆', id: 'achievements' },
  ];

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border shadow-sm sticky top-0 z-20 transition-colors duration-300">
      <div className="w-[90%] max-w-[1100px] mx-auto py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left Side: User Profile & Stats */}
        <div className="flex items-center w-full md:w-auto">
          <div className="relative">
            {user.profileImage ? (
              <img
                src={user.profileImage}
                alt={user.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-gray-300 dark:border-gray-600 mr-4"
              />
            ) : (
              <div className="text-4xl mr-4 bg-gray-100 dark:bg-gray-700 rounded-full p-2">{user.avatar}</div>
            )}
          </div>
          <div className="flex flex-col w-full md:w-[300px]">
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">
              {user.name} 
              <span className="text-xs font-normal text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded ml-2">
                Seviye {user.level}
              </span>
            </span>
            <ProgressBar current={user.currentXP} max={user.maxXP} className="bg-gray-200 dark:bg-gray-700" />
            <div className="text-xs text-gray-500 dark:text-gray-400 text-right mt-1 font-medium">
              {user.currentXP} / {user.maxXP} TP
            </div>
          </div>
        </div>

        {/* Right Side: Navigation */}
        <nav className="flex items-center w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center mr-6 text-base font-medium transition-colors duration-200 
                  ${activeTab === item.id 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
              >
                <span className="mr-2 text-xl">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
          
          {/* Settings Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className="text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 ml-2 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              <Settings size={24} />
            </button>

            {isSettingsOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-card rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                <button
                  onClick={() => {
                    onEditProfile();
                    setIsSettingsOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <UserIcon size={16} />
                  Profil Düzenle
                </button>
                <div className="h-[1px] bg-gray-100 dark:bg-gray-700 my-1"></div>
                <button
                  onClick={toggleDarkMode}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                  {isDarkMode ? 'Açık Tema' : 'Koyu Tema'}
                </button>
                <div className="h-[1px] bg-gray-100 dark:bg-gray-700 my-1"></div>
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Çıkış Yap
                </button>
              </div>
            )}
          </div>
        </nav>

      </div>
    </header>
  );
};

export default Header;