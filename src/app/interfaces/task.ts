export type Priority = 'low' | 'medium' | 'high';
export interface Task {
    userId?: number;
    id: number;
    title: string; 
    completed: boolean;
    priority: Priority;
}
