import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
    tasks: Task[];
    onAddTask: (text: string, category: Task['category']) => void;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onAddTask, onComplete, onDelete }) => {
    const [newTaskText, setNewTaskText] = useState('');
    const [category, setCategory] = useState<Task['category']>('other');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;
        onAddTask(newTaskText, category);
        setNewTaskText('');
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="New Objective..."
                    style={{
                        flex: 1,
                        background: 'transparent',
                        border: 'none',
                        color: 'white',
                        fontSize: '1rem',
                        outline: 'none'
                    }}
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Task['category'])}
                    style={{
                        background: 'rgba(0,0,0,0.3)',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        borderRadius: '4px',
                        padding: '0.5rem'
                    }}
                >
                    <option value="social">Social</option>
                    <option value="study">Study</option>
                    <option value="health">Health</option>
                    <option value="other">Other</option>
                </select>
                <button type="submit" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>
                    <Plus size={20} />
                </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onComplete={onComplete}
                        onDelete={onDelete}
                    />
                ))}
                {tasks.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                        No active objectives. Time to rest?
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskList;
