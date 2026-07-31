// imports React's useContext to read data from Context
import { useContext } from "react";
// imports code from the TaskContext file
import { TaskContext } from "./TaskContext";

// creates a custom Hook named useTasks
export function useTasks() {
  // useContext() looks inside the nearest TaskProvider 
  // and retrieves the value it is sharing: tasks, addTask,
  // updateTask, deleteTask
  const context = useContext(TaskContext);

  // Checks whether the Context exists.
  if (!context) {
    // Throws an error with a helpful message.
    throw new Error(
      "useTasks must be used inside TaskProvider"
    );
  }

  return context;
}

// The useTasks file defines a custom React Hook that provides easy access 
// to the application's shared task data and functions stored in the 
// TaskContext. It uses React's useContext Hook to retrieve the Context, 
// checks that the component is wrapped inside a TaskProvider, and returns 
// the task list along with the functions to add, update, and delete tasks. 
// By creating this custom Hook, components can access the Context with a 
// single line of code, making the application cleaner, more reusable, and 
// easier to maintain.