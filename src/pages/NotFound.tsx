import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <Container className="text-center mt-5">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/">Return to Dashboard</Link>
    </Container>
  );
}

export default NotFound;