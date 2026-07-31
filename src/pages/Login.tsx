// Imports React Router's Navigate component: used to automatically redirect users to Dashboard
import { Navigate } from "react-router-dom";
// Imports Bootstrap components
import { Container, Button } from "react-bootstrap";
// Imports the useAuth0() Hook from the Auth0 React SDK. It allows your application to:
// check whether a user is logged in
// start the login process
// log users out
// access user profile information
import { useAuth0 } from "@auth0/auth0-react";

// Component
// Create the Login component: Its purpose is to display the login page.
function Login() {
  // Auth0 Hook
  const {
    // This function starts the Auth0 login process
    loginWithRedirect,
    // It indicates whether the user is currently logged in
    isAuthenticated,
    // It tells React whether Auth0 is still checking the user's login status
    isLoading,
  } = useAuth0();

  
  // Loading State
  // Checks whether Auth0 is still loading
  if (isLoading) {
    // If Auth0 hasn't finished
    // This prevents the login page from appearing before Auth0 knows whether the user is already logged in.
    return <p>Loading...</p>;
  }

  // Checks whether the user is already logged in.
  if (isAuthenticated) {
    // If the user is authenticated, then redirect to Dashboard
    // replace: prevents users from pressing the Back button and returning to the Login page after signing in
    return <Navigate to="/" replace />;
  }

  return (
    <Container
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      {/* Heading */}
      <h1 className="text-dark">Welcome</h1>

      {/* Paragraph */}
      <p className="text-center mb-4">
        Sign in to manage your tasks.
      </p>

      {/* Login Button */}
      <Button
        size="lg"
        // This redirects the user to Auth0's Universal Login page
        onClick={() => loginWithRedirect()}
      >
        Continue with Auth0
      </Button>
    </Container>
  );
}

export default Login;

// The Login component manages user authentication using Auth0. It retrieves the authentication state 
// and login function from the useAuth0() Hook. If Auth0 is still checking the user's session, it 
// displays a loading message. If the user is already authenticated, it automatically redirects them 
// to the Dashboard using React Router's Navigate component. Otherwise, it displays a centered login 
// page with a button that calls loginWithRedirect(), sending the user to Auth0's Universal Login 
// page to sign in. Once authentication is complete, Auth0 returns the user to the application, where 
// they can access the protected routes.