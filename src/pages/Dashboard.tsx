import { Container, Row, Col } from "react-bootstrap";
import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const { tasks } = useTasks();

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Task Dashboard</h1>

      {tasks.length === 0 ? (
        <p>No tasks available. Create your first task!</p>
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