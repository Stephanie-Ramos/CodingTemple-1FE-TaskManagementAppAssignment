// imports React's useState hook. useState allows your component to
// store data that can change over time 
import { useState, type ReactNode } from "react";
// imports code from other files 
import type { Task } from "../interfaces/Task";
import { TaskContext } from "./TaskContext";
import { initialTasks } from "../data/Tasks";

// This interface defines what props the component receives
interface TaskProviderProps {
  children: ReactNode;
}

// creates the Provider component
export function TaskProvider({ children }: TaskProviderProps) {
  // The current list of tasks updates in the array of Task objects
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  // creates a function that adds a new task 
  const addTask = (task: Task) => {
    // uses the previous state with the spread operator to create a new array 
    setTasks((previousTasks) => [...previousTasks, task]);
  };
  // updates an existing task 
  const updateTask = (updatedTask: Task) => {
    setTasks((previousTasks) =>
      // loops through every tasks 
      previousTasks.map((task) =>
        // checks if this is the task we want, if then otherwise statement 
        task.id === updatedTask.id
          ? updatedTask
          // return task unchanged. 
          : task
      )
    );
  };
  // Deletes one task, parameter must be a number
  const deleteTask = (id: number) => {
    setTasks((previousTasks) =>
      // creates a new array and it keeps only the tasks that satisfy the condition
      previousTasks.filter(
        // Keep every task whose ID is not equal to the one being deleted.
        (task) => task.id !== id
      )
    );
  };

  return (
    // This is the Provider component.
    <TaskContext.Provider
      // This is what gets shared globally.
      value={{
        // Shares the list of tasks.
        tasks,
        // Shares the function for creating tasks.
        addTask,
        // Shares the function for editing tasks.
        updateTask,
        // Shares the function for deleting tasks.
        deleteTask,
      }}
    >
      {/* Renders whatever is inside the Provider. */}
      {children}
    </TaskContext.Provider>
  );
}

// In short, TaskProvider is the central manager for your application's 
// task data. It stores the tasks in state, provides functions to 
// create, update, and delete them, and shares both the data and 
// those functions with every component wrapped by the provider 
// through the Context API.