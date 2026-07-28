import { useState } from "react";

const [tasks, setTasks] = useState<Task[]>(initialTasks);

// The context will store: 
// all tasks
// add task
// delete task
// update task