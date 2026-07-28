import type { Task } from "../interfaces/Task";

export const initialTasks: Task [] = [
    {
        id: 1,
        title: "Finish Homework",
        description: "Complete TypeScript assignment",
        completed: false,
        
    },
    {
        id: 2,
        title: "Go Shopping",
        description: "Buy groceries",
        completed: true,
    },
];