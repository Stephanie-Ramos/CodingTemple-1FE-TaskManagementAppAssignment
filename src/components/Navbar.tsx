import { Container, Nav, Navbar as BootstrapNavbar, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  const { loginWithRedirect, logout, user, isAuthenticated } = useAuth0();

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>

        {/* Brand */}
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold">Task Manager</BootstrapNavbar.Brand>

        {/* Mobile Toggle */}
        <BootstrapNavbar.Toggle aria-controls="main-navbar"/>

        {/* Navigation Links */}
        <BootstrapNavbar.Collapse id="main-navbar">
          <Nav className="me-auto align-items-center gap-2">
            {isAuthenticated && (
              <>
                <Nav.Link as={Link} to="/">
                  Dashboard
                </Nav.Link>

                <Nav.Link as={Link} to="/create">
                  Create Task
                </Nav.Link>
              </>
            )}
          </Nav>

          <Nav>
            {!isAuthenticated ? (
              <Button
                variant="primary"
                onClick={() => loginWithRedirect()}
              >
                Login
              </Button>

            ) : (
              <>
                <NavbarUser user={user?.name} />
                <Button
                  variant="danger"
                  onClick={() =>
                    logout({
                      logoutParams: {
                        returnTo: window.location.origin,
                      },
                    })
                  }
                >
                  Logout
                </Button>

              </>

            )}

          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}


function NavbarUser({ user }: { user?: string }) {
  return (
    <span className="text-white me-3">
      Welcome, {user}
    </span>
  );

}

export default Navbar;