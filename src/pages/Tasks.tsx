import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Calendar, Sparkles } from 'lucide-react';

const columns = [
  { key: 'todo', label: 'To Do' },
  { key: 'completed', label: 'Completed' },
];

const Tasks = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    lifeArea: 'General',
    xp: 10,
    dueDate: '',
  });

  const token = localStorage.getItem("token");

  // ✅ FETCH TASKS
  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setTasks(data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ CREATE TASK
  const addTask = async () => {
    if (!newTask.title) return alert("Title required");

    try {
      const res = await fetch("/api/tasks/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: newTask.title,
          xp: newTask.xp,
          dueDate: newTask.dueDate,
          area: newTask.lifeArea,
        }),
      });

      const data = await res.json();

      setTasks(prev => [data, ...prev]);

      setShowModal(false);
      setNewTask({
        title: '',
        description: '',
        lifeArea: 'General',
        xp: 10,
        dueDate: '',
      });

    } catch (err) {
      console.error(err);
    }
  };

  // ✅ COMPLETE TASK
  const completeTask = async (id: string) => {
    try {
      await fetch(`/api/tasks/${id}/complete`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchTasks(); // refresh

    } catch (err) {
      console.error(err);
    }
  };

  // ✅ DELETE TASK
  const deleteTask = async (id: string) => {
    try {
      await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(prev => prev.filter(t => t._id !== id));

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">

      {/* HEADER */}
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Quest Board</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-500 text-white px-4 py-2 rounded flex gap-2"
        >
          <Plus size={16} /> New
        </button>
      </div>

      {/* TASK COLUMNS */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* TODO */}
        <div className="p-4 border rounded">
          <h3>To Do</h3>

          {tasks.filter(t => !t.completed).map(task => (
            <div key={task._id} className="p-3 border rounded mt-2">
              <p>{task.title}</p>
              <p className="text-xs text-gray-400">+{task.xp} XP</p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => completeTask(task._id)}
                  className="bg-green-500 text-white px-2 py-1 rounded"
                >
                  Complete
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* COMPLETED */}
        <div className="p-4 border rounded">
          <h3>Completed</h3>

          {tasks.filter(t => t.completed).map(task => (
            <div key={task._id} className="p-3 border rounded mt-2 opacity-60">
              <p>{task.title}</p>
              <p className="text-xs">+{task.xp} XP</p>
            </div>
          ))}
        </div>

      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded w-80 space-y-3">

              <input
                placeholder="Title"
                value={newTask.title}
                onChange={e => setNewTask(p => ({ ...p, title: e.target.value }))}
                className="w-full border p-2"
              />

              <input
                type="number"
                placeholder="XP"
                value={newTask.xp}
                onChange={e => setNewTask(p => ({ ...p, xp: Number(e.target.value) }))}
                className="w-full border p-2"
              />

              <input
                type="date"
                value={newTask.dueDate}
                onChange={e => setNewTask(p => ({ ...p, dueDate: e.target.value }))}
                className="w-full border p-2"
              />

              <div className="flex gap-2">
                <button onClick={addTask} className="bg-purple-500 text-white px-3 py-1 rounded">
                  Create
                </button>

                <button onClick={() => setShowModal(false)} className="border px-3 py-1 rounded">
                  Cancel
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI BUTTON */}
      <button className="fixed bottom-6 right-6 bg-purple-500 text-white w-12 h-12 rounded-full">
        <Sparkles />
      </button>

    </div>
  );
};

export default Tasks;