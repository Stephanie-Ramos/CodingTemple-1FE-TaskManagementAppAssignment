// Imports React's useState Hook. useState allows the component to store 
// values that change over time. It stores: task title, task description
// completed status, validation errors
import { useState } from "react";
// imports Bootstrap components
import { Container, Form, Button, Alert } from "react-bootstrap";
// Imports React Router's useNavigate Hook. This Hook allows the application 
// to navigate to another page programmatically
import { useNavigate } from "react-router-dom";
// Imports your validation function
import { validateTask } from "../utils/validation";
// Imports your custom Hook. This Hook provides access to the Task Context
import { useTasks } from "../context/useTasks";
// Imports the Task interface to ensure every new task has the correct properties
import type { Task } from "../interfaces/Task";


// This component displays the form used to create new tasks
function CreateTask() {
  // Creates the navigate function
  const navigate = useNavigate();
  // Calls your custom Hook: It retrieves the addTask function from the Context
  const { addTask } = useTasks();

  // Typed state variables
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  // Error state
  // Stores validation errors in an array of strings 
  const [errors, setErrors] = useState<string[]>([]);

  // Submit Function
  // Creates a function that runs when the form is submitted
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Stops the browser's default behavior on refreshing the page
    event.preventDefault();

    // Calls your validation function: It checks whether the title and description meet your validation rules
    const result = validateTask(title, description);
    
    // Checks whether validation failed 
    if (!result.isValid) {
      // Stores the validation errors in state 
      setErrors(result.errors);
      // Stops the function
      return;
    }
    // If validation passes, clear any previous errors
    setErrors([]);

    // Create new task object
    // The Task interface guarantees the object has the correct structure
    const newTask: Task = {
      // Creates a unique ID: Date.now() returns the current time in milliseconds
      id: Date.now(),
      title,
      description,
      completed,
    };

    // Add task to Context: The task is added to the shared task list 
    addTask(newTask);

    // Return to dashboard after the task is created 
    navigate("/");
  };


  return (
    <Container className="mt-4 text-dark">
      <h1 className="text-dark">Create New Task</h1>

      {/* Error Alert: Checks whether the error array contains any messages */}
      {errors.length > 0 && (
        // If yes, display the Alert
        <Alert variant="danger">
          <ul className="mb-0">
            {/* Loops through every error message */}
            {errors.map((error, index) =>
              // Creates one list item for each error
              <li key={index}>{error}</li> 
            )}
          </ul>
        </Alert>
      )}

      {/* Creates the form when the user clicks Create Task, */}
      <Form onSubmit={handleSubmit}>
        {/* Groups the label and input together. */}
        <Form.Group className="mb-3">
          {/* Displays Task Title */}
          <Form.Label>Task Title</Form.Label>

          {/* Creates the text input */}
          <Form.Control
            // Creates a single-line text field.
            type="text"
            maxLength={100}
            value={title}
            // Updates the state every time the user types.
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter task title"
          />
        </Form.Group>

        {/* Description */}
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>

          <Form.Control
            // Creates a multi-line text area 
            as="textarea"
            rows={3}
            maxLength={500}
            value={description}
            // Updates the description while the user types.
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
            // Updates the completed state whenever the checkbox changes.
            onChange={(event) => setCompleted(event.target.checked)}
          />
        </Form.Group>

        <Button 
          type="submit"
          variant="primary"
          // Disables the button if: the title is empty and the description is empty
          disabled={!title.trim() || !description.trim()}
        >
          Create Task
        </Button>
      </Form>
    </Container>
  );
}

export default CreateTask;

// The CreateTask component displays a form that allows users to create a 
// new task. It uses React state to store the title, description, 
// completion status, and validation errors. When the form is submitted, 
// the input is validated using the validateTask utility function. If the 
// data is valid, a new Task object is created, added to the application's 
// Context using addTask, and the user is redirected back to the Dashboard. 
// If validation fails, the component displays the appropriate error 
// messages without submitting the form.