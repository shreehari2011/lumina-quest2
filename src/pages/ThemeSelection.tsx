import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun, Sparkles } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import ParticlesBackground from '@/components/ParticlesBackground';

const ThemeSelection = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const handleSelect = (t: 'dark' | 'light') => {
    setTheme(t);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4">
      <ParticlesBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center relative z-10 max-w-xl w-full"
      >
        <Sparkles className="w-10 h-10 text-primary mx-auto mb-4" />
        <h1 className="font-display text-3xl md:text-4xl font-bold gradient-text mb-2">
          Choose your vibe 🎨
        </h1>
        <p className="text-muted-foreground mb-10">Pick the look that suits your style</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Dark Mode Card */}
          <motion.button
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect('dark')}
            className={`glass-card p-8 text-center transition-all ${
              theme === 'dark' ? 'ring-2 ring-primary' : ''
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Moon className="w-8 h-8 text-neon-purple" />
            </div>
            <h3 className="font-display text-lg font-bold mb-2">🌙 Dark Mode</h3>
            <p className="text-sm text-muted-foreground">Neon gaming aesthetic with deep cosmic colors</p>
            <div className="flex justify-center gap-2 mt-4">
              <div className="w-6 h-6 rounded-full" style={{ background: '#8b5cf6' }} />
              <div className="w-6 h-6 rounded-full" style={{ background: '#3b82f6' }} />
              <div className="w-6 h-6 rounded-full" style={{ background: '#0ff' }} />
              <div className="w-6 h-6 rounded-full" style={{ background: '#0a0a1b' }} />
            </div>
          </motion.button>

          {/* Light Mode Card */}
          <motion.button
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect('light')}
            className={`glass-card p-8 text-center transition-all ${
              theme === 'light' ? 'ring-2 ring-primary' : ''
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
              <Sun className="w-8 h-8 text-neon-purple" />
            </div>
            <h3 className="font-display text-lg font-bold mb-2">☀️ Light Mode</h3>
            <p className="text-sm text-muted-foreground">Soft pastel tones with minimal, clean vibes</p>
            <div className="flex justify-center gap-2 mt-4">
              <div className="w-6 h-6 rounded-full" style={{ background: '#9333ea' }} />
              <div className="w-6 h-6 rounded-full" style={{ background: '#3b82f6' }} />
              <div className="w-6 h-6 rounded-full" style={{ background: '#2dd4bf' }} />
              <div className="w-6 h-6 rounded-full border border-gray-200" style={{ background: '#f5f3ff' }} />
            </div>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ThemeSelection;
