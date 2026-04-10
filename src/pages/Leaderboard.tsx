import { motion } from 'framer-motion';
import { Crown, Medal, Award } from 'lucide-react';

const players = [
  { rank: 1, username: 'xNova', level: 28, xp: 14200, avatar: '🧑‍🚀', isMe: false },
  { rank: 2, username: 'ironMind', level: 25, xp: 12800, avatar: '💪', isMe: false },
  { rank: 3, username: 'zenCoder', level: 23, xp: 11500, avatar: '💻', isMe: false },
  { rank: 4, username: 'bookWorm', level: 21, xp: 10200, avatar: '📚', isMe: false },
  { rank: 5, username: 'You', level: 12, xp: 2450, avatar: '⚡', isMe: true },
  { rank: 6, username: 'nightOwl', level: 11, xp: 2100, avatar: '🦉', isMe: false },
  { rank: 7, username: 'fitQueen', level: 10, xp: 1800, avatar: '👑', isMe: false },
  { rank: 8, username: 'deepThinker', level: 9, xp: 1500, avatar: '🧠', isMe: false },
];

const rankIcon = (rank: number) => {
  if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
  if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
  if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
  return <span className="text-sm font-bold text-muted-foreground w-5 text-center">{rank}</span>;
};

const Leaderboard = () => (
  <div className="max-w-3xl mx-auto space-y-6">
    <h1 className="font-display text-2xl font-bold neon-text">Leaderboard</h1>

    {/* Top 3 podium */}
    <div className="grid grid-cols-3 gap-4 mb-2">
      {[players[1], players[0], players[2]].map((p, i) => (
        <motion.div
          key={p.rank}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`glass-card p-5 text-center ${i === 1 ? 'ring-2 ring-yellow-400/50 -mt-4' : ''}`}
        >
          <span className="text-3xl block mb-2">{p.avatar}</span>
          <div className="mb-1">{rankIcon(p.rank)}</div>
          <p className="font-semibold text-sm">{p.username}</p>
          <p className="text-xs text-primary font-display">Lv. {p.level}</p>
          <p className="text-xs text-muted-foreground">{p.xp.toLocaleString()} XP</p>
        </motion.div>
      ))}
    </div>

    {/* Full table */}
    <div className="glass-card overflow-hidden">
      <div className="grid grid-cols-[60px_1fr_80px_100px] gap-2 px-5 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border/50">
        <span>Rank</span>
        <span>Player</span>
        <span className="text-center">Level</span>
        <span className="text-right">Total XP</span>
      </div>
      {players.map((p, i) => (
        <motion.div
          key={p.rank}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className={`grid grid-cols-[60px_1fr_80px_100px] gap-2 px-5 py-3.5 items-center text-sm transition-colors ${
            p.isMe ? 'bg-primary/10 border-l-2 border-primary' : 'hover:bg-muted/30'
          }`}
        >
          <div className="flex items-center justify-center">{rankIcon(p.rank)}</div>
          <div className="flex items-center gap-2">
            <span className="text-lg">{p.avatar}</span>
            <span className={`font-medium ${p.isMe ? 'text-primary' : ''}`}>{p.username}</span>
          </div>
          <span className="text-center font-display text-xs">{p.level}</span>
          <span className="text-right font-semibold">{p.xp.toLocaleString()}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Leaderboard;
