import { createContext, useContext, useState, type ReactNode } from "react";
import type { Task } from "../interfaces/Task";
import { initialTasks } from "../data/tasks";

interface TaskContextType {
    tasks: Task[];
    addTask : (task: Task) => void;
    updateTask: (updatedTask: Task) => void;
    deleteTask: (id: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
    children: ReactNode;
}

export function TaskProvider({ children }: TaskProviderProps) {
    
    const [tasks, setTasks] = useState<Task[]>(initialTasks);

    const addTask = (task: Task) => {
        setTasks((previousTasks) => [...previousTasks, task]);
    };

    const updateTask = (updatedTask: Task) => {
        setTasks((prevTasks) =>
            prevTasks.map((tasks) =>
            tasks.id === updatedTask.id ? updatedTask : tasks
            )
        );
    };

    const deleteTask = (id: number) => {
        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== id)
        );
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                updateTask,
                deleteTask,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const context = useContext(TaskContext);

    if(!context) {
        throw new Error("useTasks must be used inside TaskProvider");
    }
    return context;
}