import { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import { validateTask } from "../utils/validation";
import { useTasks } from "../context/useTasks";
import type { Task } from "../interfaces/Task";

function CreateTask() {
  const navigate = useNavigate();
  const { addTask } = useTasks();

  // Typed state variables
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  // Error state
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = validateTask(title, description);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors([]);

    // Create new task object
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      completed,
    };

    // Add task to Context
    addTask(newTask);

    // Return to dashboard
    navigate("/");
  };


  return (
    <Container className="mt-4 text dark">
      <h1 className="text-dark">Create New Task</h1>

      {errors.length > 0 && (
        <Alert variant="danger">
          <ul className="mb-0">
            {errors.map((error, index) =>
              <li key={index}>{error}</li> 
            )}
          </ul>
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        {/* Task Title */}
        <Form.Group className="mb-3">
          <Form.Label>Task Title</Form.Label>

          <Form.Control
            type="text"
            maxLength={100}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter task title"
          />
        </Form.Group>

        {/* Description */}
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>

          <Form.Control
            as="textarea"
            rows={3}
            maxLength={500}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter task description"
          />
        </Form.Group>

        {/* Completed Checkbox */}
        <Form.Group className="mb-3">
          <Form.Check
            type="checkbox"
            label="Task Completed"
            checked={completed}
            onChange={(event) => setCompleted(event.target.checked)}
          />
        </Form.Group>

        <Button 
          type="submit"
          variant="primary"
          disabled={!title.trim() || !description.trim()}
        >
          Create Task
        </Button>
      </Form>
    </Container>
  );
}

export default CreateTask;