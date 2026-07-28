import { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import { useTasks } from "../context/TaskContext";
import type { Task } from "../interfaces/Task";

function CreateTask() {

  const navigate = useNavigate();

  const { addTask } = useTasks();

  // Typed state variables
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [completed, setCompleted] = useState<boolean>(false);

  // Error state
  const [error, setError] = useState<string>("");


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Validation
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }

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
    <Container className="mt-4">

      <h1>Create New Task</h1>


      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}


      <Form onSubmit={handleSubmit}>


        {/* Task Title */}
        <Form.Group className="mb-3">

          <Form.Label>
            Task Title
          </Form.Label>

          <Form.Control
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter task title"
          />

        </Form.Group>



        {/* Description */}
        <Form.Group className="mb-3">

          <Form.Label>
            Description
          </Form.Label>

          <Form.Control
            as="textarea"
            rows={3}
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
            onChange={(event) =>
              setCompleted(event.target.checked)
            }
          />

        </Form.Group>



        <Button 
          type="submit"
          variant="primary"
        >
          Create Task
        </Button>


      </Form>

    </Container>
  );
}

export default CreateTask;