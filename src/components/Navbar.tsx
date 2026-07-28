import { Container, Nav, Navbar as BootstrapNavbar, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";


function Navbar() {
  const { loginWithRedirect, logout, user, isAuthenticated } = useAuth0();

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg">
      <Container>

        {/* Brand */}
        <BootstrapNavbar.Brand as={Link} to="/">Task Manager</BootstrapNavbar.Brand>

        {/* Mobile Toggle */}
        <BootstrapNavbar.Toggle />

        {/* Navigation Links */}
        <BootstrapNavbar.Collapse>
          <Nav className="me-auto">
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
                variant="success"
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