import { useState, useEffect, useRef } from 'react';
import { Sparkles, User, RefreshCw } from 'lucide-react';
import TaskList from './components/TaskList';
import type { Task, UserStats } from './types';

function App() {
  // State
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('gacha_stats');
    return saved ? JSON.parse(saved) : { level: 1, exp: 0, maxExp: 100, gems: 0 };
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('gacha_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [showLevelUp, setShowLevelUp] = useState(false);
  const prevLevelRef = useRef(stats.level);

  // Persistence
  useEffect(() => {
    localStorage.setItem('gacha_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('gacha_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Level Up Detection
  useEffect(() => {
    if (stats.level > prevLevelRef.current) {
      setShowLevelUp(true);
    }
    prevLevelRef.current = stats.level;
  }, [stats.level]);

  // Logic
  const addTask = (text: string, category: Task['category']) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      category,
      completed: false,
      reward: {
        exp: Math.floor(Math.random() * 20) + 10, // 10-30 EXP
        gems: Math.floor(Math.random() * 10) + 5   // 5-15 Gems
      }
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const completeTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task || task.completed) return;

    // Update Task
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: true } : t));

    // Update Stats
    setStats(prev => {
      let newExp = prev.exp + task.reward.exp;
      let newLevel = prev.level;
      let newMaxExp = prev.maxExp;
      let newGems = prev.gems + task.reward.gems;

      // Level Up Logic
      while (newExp >= newMaxExp) {
        newExp -= newMaxExp;
        newLevel++;
        newMaxExp = Math.floor(newMaxExp * 1.2); // 20% increase per level
        // Bonus gems for leveling up?
        newGems += 50;
      }

      return {
        level: newLevel,
        exp: newExp,
        maxExp: newMaxExp,
        gems: newGems
      };
    });
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const resetDaily = () => {
    // Uncheck all tasks? Or clear them? 
    // "Daily" usually means they reset. Let's uncheck them for re-doing.
    setTasks(prev => prev.map(t => ({ ...t, completed: false })));
  };

  return (
    <div className="container">
      {/* Level Up Overlay */}
      {showLevelUp && (
        <div className="level-up-overlay" onClick={() => setShowLevelUp(false)}>
          <div className="level-up-card" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem', textShadow: '0 0 10px var(--accent-gold)' }}>
              LEVEL UP!
            </h2>
            <div style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              {stats.level}
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Max EXP increased! +50 Gems Bonus!
            </p>
            <button
              className="btn-primary"
              onClick={() => setShowLevelUp(false)}
              style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}
            >
              Claim
            </button>
          </div>
        </div>
      )}

      <header className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <User size={24} color="white" />
            <div style={{ position: 'absolute', bottom: -5, background: 'var(--bg-primary)', padding: '0 5px', borderRadius: '10px', fontSize: '0.7rem', border: '1px solid var(--accent-blue)' }}>
              Lv.{stats.level}
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Traveler</h1>
            {/* EXP Bar */}
            <div style={{ width: '150px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginTop: '5px', overflow: 'hidden' }}>
              <div style={{
                width: `${(stats.exp / stats.maxExp) * 100}%`,
                height: '100%',
                background: 'var(--accent-gold)',
                transition: 'width 0.5s ease'
              }} />
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {stats.exp} / {stats.maxExp} EXP
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontWeight: 'bold' }}>
            <Sparkles size={20} />
            <span>{stats.gems}</span>
          </div>
          <button onClick={resetDaily} title="Reset Daily Tasks" style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
            <RefreshCw size={20} />
          </button>
        </div>
      </header>

      <main>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Daily Objectives</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Complete tasks to earn EXP and Primogems!</p>
        </div>

        <TaskList
          tasks={tasks}
          onAddTask={addTask}
          onComplete={completeTask}
          onDelete={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;
