import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowBigUp, ArrowBigDown, MessageCircle, Plus } from 'lucide-react';

const tags = ['All', 'Study', 'Fitness', 'Coding', 'Mindfulness', 'Productivity'];

const initialPosts = [
  { id: 1, author: 'xNova', avatar: '🧑‍🚀', title: 'How I hit a 30-day streak 🔥', content: 'Started small with just 2 tasks per day. The key is consistency over intensity...', tag: 'Productivity', upvotes: 142, downvotes: 8, comments: 23, time: '2h ago' },
  { id: 2, author: 'zenCoder', avatar: '💻', title: 'Best algorithm resources for leveling Intellect?', content: 'Looking for recommendations to boost my Intellect stat. Currently grinding LeetCode...', tag: 'Coding', upvotes: 89, downvotes: 3, comments: 45, time: '5h ago' },
  { id: 3, author: 'ironMind', avatar: '💪', title: 'Cold showers = free XP', content: 'Seriously underrated for the Physical and Psyche stats. 2 minutes every morning changed everything.', tag: 'Fitness', upvotes: 234, downvotes: 12, comments: 67, time: '8h ago' },
  { id: 4, author: 'bookWorm', avatar: '📚', title: 'Reading habit — 52 books in 52 weeks', content: 'Week 14 update: Currently on "Atomic Habits". Each book gives me +15 XP to Intellect.', tag: 'Study', upvotes: 178, downvotes: 5, comments: 31, time: '12h ago' },
];

const Community = () => {
  const [activeTag, setActiveTag] = useState('All');
  const [posts, setPosts] = useState(initialPosts);

  const filtered = activeTag === 'All' ? posts : posts.filter(p => p.tag === activeTag);

  const vote = (id: number, dir: 'up' | 'down') => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, [dir === 'up' ? 'upvotes' : 'downvotes']: p[dir === 'up' ? 'upvotes' : 'downvotes'] + 1 } : p));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold neon-text">Community</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="gradient-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Create Post
        </motion.button>
      </div>

      {/* Tags */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeTag === tag
                ? 'gradient-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filtered.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card-hover p-5 flex gap-4"
          >
            {/* Vote */}
            <div className="flex flex-col items-center gap-1 shrink-0">
              <button onClick={() => vote(post.id, 'up')} className="text-muted-foreground hover:text-neon-purple transition-colors">
                <ArrowBigUp className="w-6 h-6" />
              </button>
              <span className="text-sm font-bold">{post.upvotes - post.downvotes}</span>
              <button onClick={() => vote(post.id, 'down')} className="text-muted-foreground hover:text-destructive transition-colors">
                <ArrowBigDown className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{post.avatar}</span>
                <span className="text-xs font-semibold text-primary">u/{post.author}</span>
                <span className="text-[10px] text-muted-foreground">• {post.time}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-semibold">{post.tag}</span>
              </div>
              <h3 className="font-semibold mb-1">{post.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
              <button className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors">
                <MessageCircle className="w-4 h-4" /> {post.comments} comments
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Community;
