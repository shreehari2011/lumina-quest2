import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
} from 'recharts';
import { Zap, CheckCircle2, Flame, TrendingUp, Shield } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [statsData, setStatsData] = useState<any[]>([]);
  const [progress, setProgress] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        // ✅ FETCH TASKS + ANALYTICS
        const [tasksRes, progressRes] = await Promise.all([
          fetch("/api/tasks", { headers }),
          fetch("/api/analytics/progress", { headers }),
        ]);

        const tasksData = await tasksRes.json();
        const progressData = await progressRes.json();

        setTasks(tasksData);
        setProgress(progressData);

        // ✅ convert backend stats → chart
        const chartData = Object.keys(progressData.byArea || {}).map((key) => ({
          stat: key,
          value: progressData.byArea[key].xp,
        }));

        setStatsData(chartData);

      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ✅ COMPLETE TASK
  const handleComplete = async (id: string) => {
    try {
      await fetch(`/api/tasks/${id}/complete`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(prev => prev.filter(t => t._id !== id));

    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !progress) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <motion.div className="space-y-6 max-w-7xl mx-auto">

      {/* 🔥 LEVEL + XP */}
      <div className="glass-card p-6">
        <h1 className="text-2xl font-bold">
          Level {progress.level}
        </h1>

        <div className="h-3 bg-muted rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-purple-500"
            style={{
              width: `${100 - progress.xpToNextLevel}%`,
            }}
          />
        </div>

        <p className="text-sm mt-2">
          {progress.totalXP} XP • {progress.xpToNextLevel} XP to next level
        </p>
      </div>

      {/* 🔥 RADAR */}
      <div className="glass-card p-6">
        <h2 className="mb-4 flex gap-2 items-center">
          <Shield /> Stats
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <RadarChart data={statsData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="stat" />
            <PolarRadiusAxis />
            <Radar dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 TASKS */}
      <div className="glass-card p-6">
        <h2 className="mb-4 flex gap-2 items-center">
          <CheckCircle2 /> Tasks
        </h2>

        {tasks.map(task => (
          <div key={task._id} className="flex justify-between p-3 border rounded mb-2">
            <div>
              <p>{task.title}</p>
              <p className="text-xs text-gray-400">
                +{task.xp} XP • {task.area}
              </p>
            </div>

            <button
              onClick={() => handleComplete(task._id)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Complete
            </button>
          </div>
        ))}
      </div>

      {/* 🔥 DAILY STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <Zap />
          <p>{progress.totalXP}</p>
          <p>XP</p>
        </div>

        <div className="glass-card p-4 text-center">
          <CheckCircle2 />
          <p>{progress.completed}/{progress.total}</p>
          <p>Tasks</p>
        </div>

        <div className="glass-card p-4 text-center">
          <Flame />
          <p>{progress.streak}</p>
          <p>Streak</p>
        </div>

        <div className="glass-card p-4 text-center">
          <TrendingUp />
          <p>{progress.completionRate}%</p>
          <p>Productivity</p>
        </div>
      </div>

    </motion.div>
  );
};

export default Dashboard;