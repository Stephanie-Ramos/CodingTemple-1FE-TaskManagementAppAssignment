import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";
import { Link } from "react-router-dom";


function Navbar() {

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg">
      <Container>

        {/* Brand */}
        <BootstrapNavbar.Brand as={Link} to="/">
          Task Manager
        </BootstrapNavbar.Brand>

        {/* Mobile Toggle */}
        <BootstrapNavbar.Toggle aria-controls="task-navbar" />

        {/* Navigation Links */}
        <BootstrapNavbar.Collapse id="task-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Dashboard
            </Nav.Link>

            <Nav.Link as={Link} to="/create">
              Create Task
            </Nav.Link>

            <Nav.Link as={Link} to="/login">
              Login
            </Nav.Link>
          </Nav>

        </BootstrapNavbar.Collapse>

      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;