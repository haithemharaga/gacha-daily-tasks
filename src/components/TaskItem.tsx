import React, { useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import type { Task } from '../types';

interface TaskItemProps {
    task: Task;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onComplete, onDelete }) => {
    const [isClaiming, setIsClaiming] = useState(false);

    const handleComplete = () => {
        if (task.completed || isClaiming) return;
        setIsClaiming(true);

        // Wait for animation to finish before actual completion
        setTimeout(() => {
            onComplete(task.id);
            setIsClaiming(false);
        }, 800); // 800ms animation
    };

    return (
        <div
            className={`glass-panel ${isClaiming ? 'claiming-animation' : ''}`}
            style={{
                padding: '1rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderLeft: `4px solid ${task.category === 'social' ? 'var(--accent-blue)' :
                    task.category === 'study' ? 'var(--accent-purple)' :
                        'var(--success)'
                    }`,
                opacity: task.completed ? 0.6 : 1,
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Flash effect overlay */}
            {isClaiming && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.8), transparent)',
                    zIndex: 10,
                    animation: 'flash-sweep 0.8s ease-out forwards'
                }} />
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, zIndex: 1 }}>
                <button
                    onClick={handleComplete}
                    disabled={task.completed || isClaiming}
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        border: '2px solid var(--text-secondary)',
                        background: task.completed ? 'var(--success)' : isClaiming ? 'var(--accent-gold)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        transition: 'all 0.2s ease',
                        cursor: task.completed || isClaiming ? 'default' : 'pointer'
                    }}
                >
                    {task.completed && <Check size={18} />}
                    {isClaiming && <div className="spinner" style={{ width: 16, height: 16, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />}
                </button>

                <div style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                    <div style={{ fontWeight: 500 }}>{task.text}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem' }}>
                        <span style={{ textTransform: 'capitalize' }}>{task.category}</span>
                        <span>•</span>
                        <span style={{ color: 'var(--accent-gold)' }}>+{task.reward.exp} EXP</span>
                        <span style={{ color: 'var(--accent-blue)' }}>+{task.reward.gems} Gems</span>
                    </div>
                </div>
            </div>

            <button
                onClick={() => onDelete(task.id)}
                disabled={isClaiming}
                style={{
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    padding: '0.5rem',
                    opacity: 0.5,
                    zIndex: 1
                }}
                className="hover-danger"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};

export default TaskItem;
