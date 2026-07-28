import { useEffect, useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import { useTasks } from "../context/TaskContext";
import type { Task } from "../interfaces/Task";

import { validateTask } from "../utils/validation";


function EditTask() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { tasks, updateTask } = useTasks();


  // Find the task that matches the URL id
  const existingTask = tasks.find(
    (task) => task.id === Number(id)
  );


  // Form state
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [completed, setCompleted] = useState<boolean>(false);


  // Error state
  const [error, setError] = useState<string[]>([]);



  // Load existing task data into the form
  useEffect(() => {

    if (existingTask) {
      setTitle(existingTask.title);
      setDescription(existingTask.description);
      setCompleted(existingTask.completed);
    }

  }, [existingTask]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const result = validateTask(title, description);

  if (!result.isValid) {
    setError(result.errors);
    return;
  }

  if (!existingTask) {
    setError(["Task not found."]);
    return;
  }

  setError([]);

  const updatedTask: Task = {
    id: existingTask.id,
    title,
    description,
    completed,
  };

  updateTask(updatedTask);
  navigate("/");
};

  // If task does not exist
  if (!existingTask) {

    return (

      <Container className="mt-4">

        <Alert variant="danger">
          Task not found.
        </Alert>

        <Button
          variant="secondary"
          onClick={() => navigate("/")}
        >
          Back to Dashboard
        </Button>

      </Container>

    );

  }



  return (
    <Container className="mt-4">
      <h1>Edit Task</h1>
      {error.length > 0 && (
        <Alert variant="danger">
          <ul className="mb-0">
            {error.map((message, index) => (
              <li key={index}>{message}</li>
            ))}
          </ul>
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        {/* Title */}
        <Form.Group className="mb-3">
          <Form.Label>Task Title</Form.Label>

          <Form.Control
            type="text"
            maxLength={100}
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)}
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
            onChange={(event) =>
              setDescription(event.target.value)}
          />
        </Form.Group>

        {/* Completed */}
        <Form.Group className="mb-3">
          <Form.Check
            type="checkbox"
            label="Task Completed"
            checked={completed}
            onChange={(event) =>
              setCompleted(event.target.checked)}
          />
        </Form.Group>


        <Button
          type="submit"
          variant="success"
          disabled={!title.trim() || !description.trim()}
        >
          Save Changes
        </Button>
      </Form>
    </Container>
  );
}

export default EditTask;