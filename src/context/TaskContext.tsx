// This imports React's createContext() function. A Context is a 
// way to share data across your application without prop drilling 
import { createContext } from "react";
// Imports the Task interface
import type { Task } from "../interfaces/Task";

// This interface describes everything your Context will provide.
export interface TaskContextType {
  // stores an array of Task objects
  tasks: Task[];
  // a function that accepts one task object added to your list
  addTask: (task: Task) => void;
  // a function receives an updated Task object to the Context 
  updateTask: (updatedTask: Task) => void;
  // a function that deletes a task and it removes by task ID
  deleteTask: (id: number) => void;
}

// Creates the Context:
// Context containes either a TaskContextType or undefined
export const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

// The TaskContext creates a shared space where the application's 
// task data and task management functions can be accessed by any 
// component. It defines the structure of the shared data—including 
// the list of tasks and the functions to add, update, and delete 
// tasks—and works with the TaskProvider to make this information 
// available throughout the application. Using the Context API 
// eliminates the need to pass task data through multiple levels 
// of components (known as prop drilling), making the code more 
// organized and easier to maintain.