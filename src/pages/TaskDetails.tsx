import { Container, Card, Button } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

function TaskDetails() {
  // Get the id from the URL
  const { id } = useParams();

  // Get all tasks from Context
  const { tasks } = useTasks();

  // Find the matching task
  const task = tasks.find((task) => task.id === Number(id));

  // If task doesn't exist
  if (!task) {
    return (
      <Container className="mt-4">
        <h2>Task Not Found</h2>
        <Link to="/">
          <Button variant="secondary">Back to Dashboard</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card className="shadow">
        <Card.Body>
          <Card.Title>{task.title}</Card.Title>

          <Card.Text>
            <strong>Description:</strong>
            <br />
            {task.description}
          </Card.Text>

          <Card.Text>
            <strong>Status:</strong>{" "}
            {task.completed ? "✅ Completed" : "❌ Incomplete"}
          </Card.Text>

          <div className="d-flex gap-2">
            <Link to="/">
              <Button variant="secondary">
                Back
              </Button>
            </Link>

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