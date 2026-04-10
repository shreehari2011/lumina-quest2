import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, Zap, User } from 'lucide-react';

const hairStyles = ['Spiky', 'Wavy', 'Buzz', 'Long', 'Mohawk'];
const eyeStyles = ['Sharp', 'Round', 'Narrow', 'Cyber', 'Glowing'];
const outfitColors = ['Purple', 'Blue', 'Red', 'Green', 'Gold'];
const accessories = ['None', 'Headband', 'Glasses', 'Earring', 'Scar'];

const Profile = () => {
  const [hair, setHair] = useState('Spiky');
  const [eyes, setEyes] = useState('Sharp');
  const [outfit, setOutfit] = useState('Purple');
  const [accessory, setAccessory] = useState('None');

  const equippedBadges = [
    { name: 'Early Bird', icon: '🌅' },
    { name: '7 Day Streak', icon: '🔥' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold neon-text">Your Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Avatar Preview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 flex flex-col items-center text-center"
        >
          <div className="w-32 h-32 rounded-full gradient-primary flex items-center justify-center text-6xl mb-4 animate-pulse-glow">
            ⚡
          </div>
          <h2 className="font-display text-xl font-bold">Adventurer</h2>
          <p className="text-primary font-display text-sm mt-1">Level 12 — Seeker</p>

          <div className="grid grid-cols-2 gap-4 mt-6 w-full">
            <div className="glass-card p-3 text-center">
              <Zap className="w-5 h-5 text-neon-purple mx-auto mb-1" />
              <p className="text-lg font-bold">2,450</p>
              <p className="text-[10px] text-muted-foreground">Total XP</p>
            </div>
            <div className="glass-card p-3 text-center">
              <Calendar className="w-5 h-5 text-neon-cyan mx-auto mb-1" />
              <p className="text-sm font-bold">Mar 2026</p>
              <p className="text-[10px] text-muted-foreground">Joined</p>
            </div>
          </div>

          <div className="mt-6 w-full">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Equipped Badges</h3>
            <div className="flex justify-center gap-3">
              {equippedBadges.map(b => (
                <div key={b.name} className="glass-card p-3 badge-unlocked text-center">
                  <span className="text-2xl">{b.icon}</span>
                  <p className="text-[10px] mt-1">{b.name}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Avatar Builder */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 space-y-5"
        >
          <h2 className="font-display text-lg font-bold flex items-center gap-2">
            <User className="w-5 h-5 text-primary" /> Avatar Builder
          </h2>

          {[
            { label: 'Hair Style', options: hairStyles, value: hair, set: setHair },
            { label: 'Eyes', options: eyeStyles, value: eyes, set: setEyes },
            { label: 'Outfit Color', options: outfitColors, value: outfit, set: setOutfit },
            { label: 'Accessory', options: accessories, value: accessory, set: setAccessory },
          ].map(group => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-muted-foreground mb-2">{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => group.set(opt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      group.value === opt
                        ? 'gradient-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm mt-4"
          >
            Save Avatar
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
