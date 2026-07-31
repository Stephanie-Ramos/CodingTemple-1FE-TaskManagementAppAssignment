import type { Task } from "../interfaces/Task";

// a constant variable that takes an array of Task objects. 
export const initialTasks: Task [] = [
    {
        // Every object inside the array must match the Task interface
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

// Tasks.ts serves as the starting data for your application, 
// while the Context API manages changes to that data during the 
// app's runtime.