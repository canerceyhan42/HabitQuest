import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, Sun, Moon } from 'lucide-react';

interface LoginProps {
  onLogin: (name: string, email: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, isDarkMode, toggleDarkMode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Lütfen tüm alanları doldurun.');
      return;
    }

    // Local Database Logic
    const storedUsers = localStorage.getItem('hq_users_db');
    const usersDb = storedUsers ? JSON.parse(storedUsers) : [];

    if (isRegistering) {
      if (!name) {
        setError('Lütfen adınızı girin.');
        return;
      }
      
      // Check if email exists
      const userExists = usersDb.find((u: any) => u.email === email);
      if (userExists) {
        setError('Bu e-posta adresi zaten kayıtlı.');
        return;
      }

      // Register new user with default stats
      const newUser = { 
        name, 
        email, 
        password,
        level: 1,
        currentXP: 0,
        maxXP: 100,
        habits: [] // Initialize empty habits for new user
      };
      
      usersDb.push(newUser);
      localStorage.setItem('hq_users_db', JSON.stringify(usersDb));
      
      // Auto login after register
      onLogin(name, email);
    } else {
      // Login Logic
      const foundUser = usersDb.find((u: any) => u.email === email && u.password === password);
      
      if (foundUser) {
        onLogin(foundUser.name, foundUser.email);
      } else {
        setError('E-posta veya şifre hatalı. Kayıtlı değilseniz lütfen kayıt olun.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f7f6] dark:bg-dark-bg p-4 transition-colors duration-300">
      
      <button 
        onClick={toggleDarkMode}
        className="absolute top-4 right-4 p-2 rounded-full bg-white dark:bg-dark-card shadow-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col md:flex-row border border-transparent dark:border-dark-border transition-colors duration-300">
        
        {/* Form Alanı */}
        <div className="w-full p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🎯
            </div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">HabitQuest'e Hoşgeldin</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Alışkanlıklarını oyunlaştırarak takip et.</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-lg border border-red-200 dark:border-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {isRegistering && (
               <div>
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Ad Soyad</label>
               <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <span className="text-gray-400">👤</span>
                 </div>
                 <input
                   type="text"
                   required={isRegistering}
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                   className="pl-10 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                   placeholder="Adınız"
                 />
               </div>
             </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-posta Adresi</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail size={18} className="text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="ornek@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Şifre</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-400" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 group mt-6"
            >
              {isRegistering ? 'Kayıt Ol ve Başla' : 'Giriş Yap'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            {isRegistering ? 'Zaten hesabın var mı? ' : 'Hesabın yok mu? '}
            <button 
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              {isRegistering ? 'Giriş Yap' : 'Kayıt Ol'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;