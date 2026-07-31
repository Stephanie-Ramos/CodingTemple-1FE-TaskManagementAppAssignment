// imports React's useState hook: allows the component to store values that can 
// change while the user interacts with the page
import { useState } from "react";
// imports Bootstrap components
import { Container, Form, Button, Alert } from "react-bootstrap";
// imports React Router Hooks 
// useNavigate() allows the application to move the user to another page programmatically after saving the task to return to the dashboard
// useParams reads values from the URL.
import { useNavigate, useParams } from "react-router-dom";
// imports custom Hook to access the TaskContext: tasks and updateTask()
import { useTasks } from "../context/useTasks";
// imports the Task interface and it ensures that every task object contains: id, title, description, completed
import type { Task } from "../interfaces/Task";
// imports the validation fundction
import { validateTask } from "../utils/validation";

// creates the EditTask component to edit an existing task 
function EditTask() {
  // Reads the URL Parameter
  // Gets the task ID from the URL 
  const { id } = useParams();
  // Creates the navigate function
  const navigate = useNavigate();
  
  // Retrieves values from the Task Context
  // tasks: The array containing all tasks
  // updateTask: The function that replaces an existing task with its updated version
  const { tasks, updateTask } = useTasks();
  
  // Find the Existing Task
  // Searches the task array for the task whose ID matches the URL.
  // If existingTask is not found, then it is undefined. 
  const existingTask = tasks.find(
    (task) => task.id === Number(id)
  );

  // Form State
  // Creates one state object that stores the entire form.
  const [formData, setFormData] = useState<Task>({
  // The nullish coalescing operator "??": it uses the value on the left unless it is null or undefined
  id: existingTask?.id ?? Number(id),
  title: existingTask?.title ?? "",
  description: existingTask?.description ?? "",
  completed: existingTask?.completed ?? false,
});

// Error State
// Stores validation errors
const [errors, setErrors] = useState<string[]>([]);

// Task Not Found
// Checks whether the task exists
if (!existingTask) {
  return (
    <Container className="mt-4">
      {/* Prevents the user from editing a task that doesn't exist */}
      <Alert variant="danger">
        Task not found.
      </Alert>
    </Container>
  );
}

  // Submit Function
  const handleSubmit = (
    // Runs when the form is submitted 
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    
    // Validate Input 
    const result = validateTask(
      // Checks whether the title and description are valid
      formData.title,
      formData.description
    );
    // If validation fails, display the errors
    if (!result.isValid) {
      // Stores the validation messages 
      setErrors(result.errors);
      return;
    }

    // Clear Errors
    // removes old validation errors
    setErrors([]);

    // Update Task 
    // The updated task replaces the original task
    updateTask(formData);

    // Navigate by returning to the Dashboard
    navigate("/");
  };

  return (
    // Container
    <Container className="mt-4">
      {/* Heading */}
      <h1 className="text-dark">
        Edit Task
      </h1>

      {/* Error Messages */}
      {/* This only shows the Alert if there are validation errors */}
      {errors.length > 0 && (
        <Alert variant="danger">
          <ul className="mb-0">
            {/* Loop through every error */}
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </Alert>
      )}

      {/* Edit Form */}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>
            Task Title
          </Form.Label>

          {/* Title Field */}
          <Form.Control
            type="text"
            maxLength={100}
            value={formData.title}
            // Updates only the title
            onChange={(event) =>
              setFormData({
                ...formData,
                title: event.target.value,
              })
            }
          />
        </Form.Group>

        {/* Description Field */}
        <Form.Group className="mb-3">
          <Form.Label>
            Description
          </Form.Label>

          <Form.Control
            as="textarea"
            rows={3}
            maxLength={500}
            // Displays the current description
            value={formData.description}
            // Updates only the description
            onChange={(event) =>
              setFormData({
                ...formData,
                description: event.target.value,
              })
            }
          />
        </Form.Group>
        
        {/* Completed Checkbox */}
        <Form.Group className="mb-3">
          <Form.Check
            type="checkbox"
            label="Task Completed"
            // Determines whether the checkbox is checked
            checked={formData.completed}
            // Updates the completed status when the user clicks the checkbox
            onChange={(event) =>
              setFormData({
                ...formData,
                completed: event.target.checked,
              })
            }
          />
        </Form.Group>

        {/* Save Button */}
        <Button
          // Submits the form
          type="submit"
          variant="success"
          // Disables the btn if either field is empty
          // The .trim() prevents users from entering only blank spaces.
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

// The EditTask component allows users to modify an existing task. It reads the task ID 
// from the URL, retrieves the matching task from the Context, and stores its information 
// in a single formData state object. As the user edits the form, formData is updated. 
// When the form is submitted, the input is validated using validateTask. If the data is 
// valid, the updated task is saved by calling updateTask, and the user is redirected back 
// to the Dashboard. If validation fails or the task cannot be found, appropriate error 
// messages are displayed instead.