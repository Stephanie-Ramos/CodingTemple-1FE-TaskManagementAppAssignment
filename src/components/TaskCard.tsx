import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { Task } from "../interfaces/Task";
import { useTasks } from "../context/TaskContext";

interface TaskCardProps {
  task: Task;
}

function TaskCard({ task }: TaskCardProps) {
  const { deleteTask } = useTasks();

  const handleDelete = (): void => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      try {
        deleteTask(task.id);

      } catch (error) {
        console.error(
          "Unable to delete task:", error
        );
      }
    }
  };

  return (
    <Card className="shadow-sm h-100">
      <Card.Body>
        <Card.Title>{task.title}</Card.Title>

        <Card.Text>{task.description}</Card.Text>

        <Card.Text>
          <strong>Status:</strong>{" "}
          {task.completed ? "✅ Completed" : "❌ Incomplete"}
        </Card.Text>

        <div className="d-flex gap2">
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