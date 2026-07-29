import { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import { useTasks } from "../context/useTasks";
import type { Task } from "../interfaces/Task";
import { validateTask } from "../utils/validation";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { tasks, updateTask } = useTasks();

  const existingTask = tasks.find(
    (task) => task.id === Number(id)
  );

  const [formData, setFormData] = useState<Task>({
  id: existingTask?.id ?? Number(id),
  title: existingTask?.title ?? "",
  description: existingTask?.description ?? "",
  completed: existingTask?.completed ?? false,
});

const [errors, setErrors] = useState<string[]>([]);

if (!existingTask) {
  return (
    <Container className="mt-4">
      <Alert variant="danger">
        Task not found.
      </Alert>
    </Container>
  );
}

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const result = validateTask(
      formData.title,
      formData.description
    );

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors([]);

    updateTask(formData);

    navigate("/");
  };

  return (
    <Container className="mt-4">
      <h1 className="text-dark">
        Edit Task
      </h1>

      {errors.length > 0 && (
        <Alert variant="danger">
          <ul className="mb-0">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>
            Task Title
          </Form.Label>

          <Form.Control
            type="text"
            maxLength={100}
            value={formData.title}
            onChange={(event) =>
              setFormData({
                ...formData,
                title: event.target.value,
              })
            }
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>
            Description
          </Form.Label>

          <Form.Control
            as="textarea"
            rows={3}
            maxLength={500}
            value={formData.description}
            onChange={(event) =>
              setFormData({
                ...formData,
                description: event.target.value,
              })
            }
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Check
            type="checkbox"
            label="Task Completed"
            checked={formData.completed}
            onChange={(event) =>
              setFormData({
                ...formData,
                completed: event.target.checked,
              })
            }
          />
        </Form.Group>

        <Button
          type="submit"
          variant="success"
          disabled={
            !formData.title.trim() ||
            !formData.description.trim()
          }
        >
          Save Changes
        </Button>
      </Form>
    </Container>
  );
}

export default EditTask;