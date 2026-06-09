import { useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AccountForm } from './components/features/AccountForm';
import { AccountList } from './components/features/AccountList';
import { SakuraBackground } from './components/effects/SakuraBackground';
import { CustomCursor } from './components/effects/CustomCursor';
import { motion } from 'framer-motion';

interface ChatGPTAccount {
  id: string;
  email: string;
  resetTime: string;
  addedAt: string;
}

/**
 * App Component.
 * Root container for the Meow GPT Tracker.
 */
function App() {
  const [accounts, setAccounts] = useLocalStorage<ChatGPTAccount[]>('meow-gpt-accounts', []);

  const handleAddAccount = useCallback((email: string, resetTime: string) => {
    const newAccount: ChatGPTAccount = {
      id: Math.random().toString(36).substring(2, 9) + Date.now().toString(36),
      email,
      resetTime,
      addedAt: new Date().toISOString(),
    };
    setAccounts((prev) => [newAccount, ...prev]);
  }, [setAccounts]);

  const handleDeleteAccount = useCallback((id: string) => {
    setAccounts((prev) => prev.filter((acc) => acc.id !== id));
  }, [setAccounts]);

  return (
    <div className="min-h-screen paw-pattern flex flex-col relative bg-pink-50/30 text-slate-700 selection:bg-pink-200 selection:text-pink-900 overflow-x-hidden">
      <SakuraBackground />
      <CustomCursor />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 grow flex flex-col justify-between">
        
        <header className="text-center mb-10 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 15 }}
            className="inline-flex flex-col items-center"
          >
            <div
              className="w-20 h-20 bg-linear-to-tr from-pink-400 via-pink-300 to-rose-300 rounded-4xl flex items-center justify-center shadow-[0_8px_30px_rgba(255,123,136,0.3)] mb-5 animate-bounce"
              style={{ animationDuration: '4s' }}
            >
              <svg viewBox="0 0 100 100" className="w-12 h-12 fill-white">
                <path d="M15 40 Q25 10 35 25 L45 25 Q50 20 55 25 L65 25 Q75 10 85 40 Q90 60 75 75 Q50 90 25 75 Q10 60 15 40 Z" />
                <path d="M22 36 L31 27 L27 38 Z" fill="#FFA1AB" />
                <path d="M78 36 L69 27 L73 38 Z" fill="#FFA1AB" />
                <circle cx="38" cy="48" r="4.5" fill="#4A3F41" />
                <circle cx="62" cy="48" r="4.5" fill="#4A3F41" />
                <circle cx="39.5" cy="46.5" r="1.5" fill="white" />
                <circle cx="63.5" cy="46.5" r="1.5" fill="white" />
                <path d="M48 55 L52 55 L50 58 Z" fill="#FFA1AB" />
                <path d="M46 60 Q50 63 50 61 Q50 63 54 60" stroke="#4A3F41" strokeWidth="2" fill="none" strokeLinecap="round" />
                <line x1="10" y1="52" x2="24" y2="54" stroke="#4A3F41" strokeWidth="2" strokeLinecap="round" />
                <line x1="12" y1="59" x2="24" y2="58" stroke="#4A3F41" strokeWidth="2" strokeLinecap="round" />
                <line x1="90" y1="52" x2="76" y2="54" stroke="#4A3F41" strokeWidth="2" strokeLinecap="round" />
                <line x1="88" y1="59" x2="76" y2="58" stroke="#4A3F41" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-pink-500 via-rose-500 to-amber-500 select-none">
              Meow GPT Tracker
            </h1>
            <p className="text-xs font-extrabold text-pink-400/90 mt-2 tracking-widest uppercase">
              Usage Reset Manager
            </p>
            <p className="text-sm font-semibold text-slate-400 mt-4 leading-relaxed max-w-md">
              Hết lượt chat GPT? Nhập email và thời gian hồi để các bé mèo canh chừng giờ giấc giúp bạn nhé meow! 🌸🐈
            </p>
          </motion.div>
        </header>

        <main className="w-full grow">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <AccountForm onAdd={handleAddAccount} />
          </motion.div>
          
          <AccountList accounts={accounts} onDelete={handleDeleteAccount} />
        </main>

        <footer className="text-center text-xs font-extrabold text-slate-400/70 border-t border-pink-100/10 pt-8 mt-12 select-none">
          <p className="flex items-center justify-center gap-1.5">
            Coded with <span className="text-pink-400 animate-pulse">💖</span> & <span className="text-pink-400">🐾</span> by Senior Cat Engineer
          </p>
        </footer>

      </div>
    </div>
  );
}

export default App;
