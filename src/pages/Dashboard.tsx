import { Container, Row, Col, Alert } from "react-bootstrap";
import { useTasks } from "../context/useTasks";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const { tasks } = useTasks();

  return (
    <Container className="mt-4">
      <h1 className="mb-4 text-dark">Task Dashboard</h1>

      {tasks.length === 0 ? (
        <Alert variant="info">
          No task have been created yet.
        </Alert>
      ) : (
        <Row>
          {tasks.map((task) => (
            <Col md={6} lg={4} className="mb-4" key={task.id}>
              <TaskCard task={task} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Dashboard;