// Imports Bootstrap components
import { Container, Card, Button } from "react-bootstrap";
// Imports two React Router features
// Link: Allows users to navigate between pages without refreshing the browser, functioning as a Single Page Application
// useParams: Reads parameters from the URL.
import { Link, useParams } from "react-router-dom";
// Imports your custom Hook: useTasks() allows this component to access the Task Context.
import { useTasks } from "../context/useTasks";

// Component
// Creates the TaskDetails component: Its purpose is to display information about one task
function TaskDetails() {
  // Gets the task ID from the URL
  const { id } = useParams();

  // Access Context
  // Get all tasks array from Context
  const { tasks } = useTasks();

  // Find the Task
  // Searches the tasks array for the task whose ID matches the URL
  // .find(): Loops through every task until it finds a match
  const task = tasks.find((task) => task.id === Number(id));

  // Task Not Found
  // Checks whether a matching task exists
  if (!task) {
    // Returns for the Task Not Found page
    return (
      <Container className="mt-4">
        <h2>Task Not Found</h2>
        {/* creates a link back to the Dashboard */}
        <Link to="/">
          {/* creates a gray Bootstrap btn */}
          <Button variant="secondary">Back to Dashboard</Button>
        </Link>
      </Container>
    );
  }

  // Displays the task details page
  return (
    <Container className="mt-4">
      <Card className="shadow">
        {/* Contains all of the task info */}
        <Card.Body>

          {/* Task Title */}
          <Card.Title>{task.title}</Card.Title>

          {/* Description */}
          <Card.Text>
            <strong>Description:</strong>
            <br />
            {task.description}
          </Card.Text>

          {/* Status */}
          <Card.Text>
            <strong>Status:</strong>{" "}
            {task.completed ? "✅ Completed" : "❌ Incomplete"}
          </Card.Text>

          {/* Button Container */}
          <div className="d-flex gap-2">
            {/* Back Button: Navigates back to the Dashboard */}
            <Link to="/">
              <Button variant="secondary">
                Back
              </Button>
            </Link>

            {/* Edit Button */}
            <Link to={`/edit/${task.id}`}>
              <Button variant="warning">
                Edit Task
              </Button>
            </Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default TaskDetails;

// The TaskDetails component displays the details of a single task. It retrieves the task ID
// from the URL using useParams(), accesses the list of tasks stored in the Context through
// the useTasks() Hook, and uses the find() method to locate the matching task. If the task
// exists, the component displays its title, description, completion status, and provides 
// buttons to return to the Dashboard or navigate to the Edit Task page. If no matching task
// is found, it displays a "Task Not Found" message along with a button to return to the 
// Dashboard.