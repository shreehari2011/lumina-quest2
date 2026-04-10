import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, Gamepad2, Trophy, Brain, Flame } from 'lucide-react';
import ParticlesBackground from '@/components/ParticlesBackground';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ CONNECTED TO BACKEND
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      console.log("✅ Login success:", data);

      // OPTIONAL: store token if backend sends it
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // redirect after login
      navigate("/welcome");

    } catch (error: any) {
      console.error("❌ Login error:", error.message);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative">
      <ParticlesBackground />

      {/* Left — Mascot */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-6 max-w-sm"
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-8xl mb-4"
          >
            🧙‍♂️
          </motion.div>
          <h2 className="font-display text-2xl font-bold gradient-text">
            Your Quest Awaits
          </h2>
          <p className="text-muted-foreground">
            Complete quests, level up stats, and compete with friends.
          </p>
          <div className="flex justify-center gap-4 text-muted-foreground">
            <div className="glass-card p-3 text-center">
              <Trophy className="w-5 h-5 text-neon-purple mx-auto mb-1" />
              <span className="text-xs">Earn XP</span>
            </div>
            <div className="glass-card p-3 text-center">
              <Brain className="w-5 h-5 text-neon-cyan mx-auto mb-1" />
              <span className="text-xs">Level Up</span>
            </div>
            <div className="glass-card p-3 text-center">
              <Flame className="w-5 h-5 text-neon-pink mx-auto mb-1" />
              <span className="text-xs">Streaks</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center relative z-10 p-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 w-full max-w-md space-y-6"
        >
          <div className="text-center">
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-7 h-7 text-primary-foreground" />
            </div>
            <h1 className="font-display text-2xl font-bold gradient-text">LUMINA</h1>
            <p className="text-sm text-muted-foreground mt-1 flex items-center justify-center gap-1">
              Level up your life like a game <Gamepad2 className="w-4 h-4 inline" />
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Email</label>
              <input
                type="email"
                placeholder="adventurer@lumina.gg"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-muted rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-muted rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* ✅ LOGIN BUTTON */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm"
          >
            {loading ? "Logging in..." : "Enter the Arena 🎮"}
          </motion.button>

          <p className="text-center text-sm text-muted-foreground">
            New adventurer?{' '}
            <Link to="/signup" className="text-primary hover:underline font-semibold">
              Create Account →
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;