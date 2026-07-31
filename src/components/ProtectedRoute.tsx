// Navigate is used to programmatically redirect users to another route.
import { Navigate } from "react-router-dom";
// This hook provides information about the user's authentication status, such as:
// whether they are logged in
// whether Auth0 is still checking their session
// user profile information
// login and logout functions
import { useAuth0 } from "@auth0/auth0-react";
// Imports two React Bootstrap components
// Container creates a responsive layout
// Spinner displays a loading animation while authentication is being checked
import { Container, Spinner } from "react-bootstrap";
// A ReactNode represents anything React can render, including:
// JSX elements
// text
// components
// fragments
// The type keyword tells TypeScript that this import is only needed for type checking and will not be included in the compiled JavaScript
import type { ReactNode } from "react";

// This interface defines the props that the ProtectedRoute component expects
interface ProtectedRouteProps {
  // Defines one property named children.
  children: ReactNode;
}

// The component receives the children prop and uses the ProtectedRouteProps interface to ensure it has the correct type
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const {
    // It extracts two values: checks whether the user is logged in, and checks whether the user has an active session
    isAuthenticated,
    isLoading,
  } = useAuth0();

  // Checks whether Auth0 is still verifying the user's login status
  if (isLoading) {
    return (
      <Container className="text-center mt-5">
        {/* Displays Bootstrap's spinning loading indicator */}
        <Spinner animation="border" />
        {/* Displays a message below the spinner */}
        <p className="mt-3">Loading...</p>
      </Container>
    );
  }

  // Checks whether the user is not authenticated
  if (!isAuthenticated) {
    // Redirects the user to the login page
    return <Navigate to="/login" replace />;
  }
  // If the user is authenticated, the component renders whatever was placed inside ProtectedRoute
  return <>{children}</>;

}

export default ProtectedRoute;

// The ProtectedRoute.tsx component protects pages that require authentication. It uses 
// the useAuth0() hook to determine whether Auth0 is still checking the user's session 
// and whether the user is logged in. While the authentication status is loading, it 
// displays a Bootstrap spinner and a loading message. If the user is not authenticated, 
// it redirects them to the /login page using React Router's Navigate component. If the 
// user is authenticated, it renders the protected page through the children prop. This 
// component provides a reusable way to secure multiple routes in the application without 
// repeating authentication logic on every page.