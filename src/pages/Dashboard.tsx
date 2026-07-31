// Creates a responsive wrapper around your page content. It automatically 
// adds spacing and centers the content
import { Container, Row, Col, Alert } from "react-bootstrap";
// Imports your custom Hook: This Hook gives the Dashboard access to the 
// shared task data stored in the Context.
import { useTasks } from "../context/useTasks";
// Imports the TaskCard component.
import TaskCard from "../components/TaskCard";

// This component represents your application's home page.
function Dashboard() {
  // Calls your custom Hook. It returns: tasks, addTask, updateTask, deleteTask
  const { tasks } = useTasks();

  return (
    // Wraps the entire page and adds spacing above the dashboard.
    <Container className="mt-4">
      <h1 className="mb-4 text-dark">Task Dashboard</h1>
      {/* a ternary operator to check whether a task in the array contains zero tasks */}
      {tasks.length === 0 ? (
        // if yes, display the alert otherwise display the task cards 
        <Alert variant="info">
          No tasks have been created yet.
        </Alert>
      ) : (
        <Row>
          {/* map loops through every task in the array and creates a TaskCard*/}
          {tasks.map((task) => (
            // Every item created with map() is created with a unique key
            <Col md={6} lg={4} className="mb-4" key={task.id}>
              {/* creates one TaskCard component */}
              <TaskCard task={task} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Dashboard;

// The Dashboard component displays all tasks stored in the application's 
// Context. It retrieves the task list using the useTasks custom Hook and 
// uses Bootstrap's responsive grid system to organize each task into a 
// TaskCard. If there are no tasks, it displays an informational alert 
// instead. By using the map() function, the Dashboard dynamically creates 
// a card for each task, automatically updating whenever tasks are added, 
// edited, or deleted.