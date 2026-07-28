import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { Task } from "../interfaces/Task";
import { useTasks } from "../context/TaskContext";

interface TaskCardProps {
  task: Task;
}

function TaskCard({ task }: TaskCardProps) {
  const { deleteTask } = useTasks();

  return (
    <Card className="shadow-sm h-100">
      <Card.Body>
        <Card.Title>{task.title}</Card.Title>

        <Card.Text>{task.description}</Card.Text>

        <Card.Text>
          <strong>Status:</strong>{" "}
          {task.completed ? "✅ Completed" : "❌ Incomplete"}
        </Card.Text>

        <div className="d-flex justify-content-between mt-3">
          <Link to={`/task/${task.id}`}>
            <Button variant="primary">View</Button>
          </Link>

          <Link to={`/edit/${task.id}`}>
            <Button variant="warning">Edit</Button>
          </Link>

          <Button
            variant="danger"
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TaskCard;