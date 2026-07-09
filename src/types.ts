export interface Task {
    id: string;
    text: string;
    category: 'social' | 'study' | 'health' | 'other';
    completed: boolean;
    reward: {
        exp: number;
        gems: number;
    };
}

export interface UserStats {
    level: number;
    exp: number;
    maxExp: number;
    gems: number;
}
