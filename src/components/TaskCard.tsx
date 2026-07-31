// Imports Bootstrap components to create a Bootstrap card and styled-btns to display each task
import { Card, Button } from "react-bootstrap";
// Link allows users to navigate between pages without refreshing the browser
import { Link } from "react-router-dom";
// Imports the Task interface
import type { Task } from "../interfaces/Task";
// Imports your custom Hook: This allows the TaskCard to access the Context.
import { useTasks } from "../context/useTasks";

interface TaskCardProps {
  // The component receives one prop named
  task: Task;
}

// creates the component
function TaskCard({ task }: TaskCardProps) {
  // calls the custom hook to access context 
  const { deleteTask } = useTasks();
  // creates a function that runs when the Delete button is clicked.
  const handleDelete = (): void => {
    // Displays a browser confirmation box.
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    // Only continues if the user clicks OK 
    if (confirmDelete) {
      // Begins error handling
      try {
        // Calls the Context function
        deleteTask(task.id);
        // Runs only if an error occurs
      } catch (error) {
        // Prints the error to the browser console
        console.error(
          "Unable to delete task:", error
        );
      }
    }
  };

  return (
    // Creates a Bootstrap card.
    // h-100: Makes every card the same height
    <Card className="shadow-sm h-100">
      {/* Contains all of the card's content */}
      <Card.Body>
        {/* Displays the task title */}
        <Card.Title>{task.title}</Card.Title>
        {/* Displays the task description */}
        <Card.Text>{task.description}</Card.Text>
        {/* Displays whether the task is completed */}
        <Card.Text>
          {/* Makes the word Status bold */}
          <strong>Status:</strong>{" "}
          {/* Uses a ternary operator. */}
          {task.completed ? "✅ Completed" : "❌ Incomplete"}
        </Card.Text>

        {/* Button Container and uses flexbox */}
        <div className="d-flex gap-2">
          {/* View Task */}
          <Link to={`/task/${task.id}`}>
            <Button variant="primary">View</Button>
          </Link>

          {/* Edit Task */}
          <Link to={`/edit/${task.id}`}>
            <Button variant="warning">Edit</Button>
          </Link>

          {/* Delete Task */}
          <Button
            variant="danger"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TaskCard;

// The TaskCard component displays the information for a single task 
// using a Bootstrap card. It receives a Task object as a prop and shows 
// the task's title, description, and completion status. The component 
// also provides View, Edit, and Delete buttons. The View and Edit buttons 
// use React Router to navigate to the appropriate pages, while the Delete 
// button calls the deleteTask function from the Context API after 
// confirming the user's choice. Because the tasks are stored in Context, 
// deleting a task automatically updates the Dashboard without refreshing 
// the page.