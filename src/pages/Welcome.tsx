import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Rocket, Star, Zap } from 'lucide-react';
import ParticlesBackground from '@/components/ParticlesBackground';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4 overflow-hidden">
      <ParticlesBackground />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center relative z-10 max-w-lg"
      >
        {/* Floating icons */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="flex justify-center gap-6 mb-8"
        >
          <Star className="w-8 h-8 text-neon-cyan opacity-60" />
          <Sparkles className="w-10 h-10 text-primary" />
          <Zap className="w-8 h-8 text-neon-pink opacity-60" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Welcome to Lumina ✨
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Turn your life into a game and start leveling up.
            <br />
            Complete quests, earn XP, and become your best self.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/theme')}
            className="gradient-primary text-primary-foreground px-10 py-4 rounded-2xl font-bold text-lg flex items-center gap-3 mx-auto shadow-lg"
          >
            <Rocket className="w-6 h-6" />
            Start Journey
          </motion.button>

          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">🎮 Gamified tasks</span>
            <span className="flex items-center gap-1">🧠 AI quests</span>
            <span className="flex items-center gap-1">🏆 Compete</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Welcome;
