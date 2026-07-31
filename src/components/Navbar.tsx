// Imports Bootstrap components
import { Container, Nav, Navbar as BootstrapNavbar, Button } from "react-bootstrap";
// Imports React Router's Link component
import { Link } from "react-router-dom";
// Imports the Hook which gives the application access to:
// login
// logout
// current user information
// authentication status
import { useAuth0 } from "@auth0/auth0-react";
// Imports Bootstrap CSS stylesheet
import "bootstrap/dist/css/bootstrap.min.css";


// Navbar Component
// This component is displayed on every page because it is rendered inside App.tsx file
function Navbar() {
  // Auth0 Hook: It returns several authentication-related values
  const { loginWithRedirect, logout, user, isAuthenticated } = useAuth0();

  return (
    // Bootstrap Navbar
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>

        {/* Brand: Creates the application logo/title */}
        {/* as={Link}: Makes the title behave as a React Router Link */}
        {/* to="/" Clicking "Task Manager" takes users to the Dashboard. */}
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold">Task Manager</BootstrapNavbar.Brand>

        {/* Mobile Toggle: Creates the hamburger menu button */}
        <BootstrapNavbar.Toggle aria-controls="main-navbar"/>

        {/* Collapsible Menu */}
        <BootstrapNavbar.Collapse id="main-navbar">
           {/* Navigation Links */}
          <Nav className="me-auto align-items-center gap-2">
            {/* Conditional Rendering: Shows these navigation links only if the user is logged in. */}
            {isAuthenticated && (
              <>
                {/* Dashboard Link */}
                <Nav.Link as={Link} to="/">
                  Dashboard
                </Nav.Link>

                {/* Create Task Link */}
                <Nav.Link as={Link} to="/create">
                  Create Task
                </Nav.Link>
              </>
            )}
          </Nav>
          
          {/* Login Button */}
          <Nav>
            {/* If the user is not logged in, show the Login button */}
            {!isAuthenticated ? (
              <Button
                variant="primary"
                // Starts the Auth0 login process
                onClick={() => loginWithRedirect()}
              >
                Login
              </Button>

            // Logged-in View: if the user is logged in, display a welcome message and Logout button
            ) : (
              <>
                {/* Welcome Message */}
                {/* optional chaining: If user exists, show the user's name. If user is undefined, nothing is displayed instead of causing an error. */}
                <NavbarUser user={user?.name} />

                {/* Logout Button */}
                <Button
                  variant="danger"
                  // Runs code when clicked
                  onClick={() =>
                    // Calls Auth0's logout function
                    logout({
                      // Passes logout configuration
                      logoutParams: {
                        // After logging out, Auth0 redirects the user back to your application.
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

// NavbarUser Component
// Creates a small reusable component
function NavbarUser({ user }: { user?: string }) {
  return (
    // Welcomes the user
    <span className="text-white me-3">
      Welcome, {user}
    </span>
  );

}

export default Navbar;

// The Navbar component creates the application's top navigation bar using React Bootstrap. It uses 
// React Router's Link component for client-side navigation between pages and Auth0's useAuth0() Hook 
// to determine whether a user is authenticated. If the user is not logged in, the navbar displays a 
// Login button that redirects to Auth0. Once authenticated, it displays the Dashboard and Create Task 
// navigation links, a personalized welcome message using the user's name, and a Logout button that 
// signs the user out and returns them to the application. The navbar is also responsive, 
// automatically collapsing into a hamburger menu on smaller screens.