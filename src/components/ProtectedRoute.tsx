import { Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { Container, Spinner } from "react-bootstrap";
import type { ReactNode } from "react";


interface ProtectedRouteProps {
  children: ReactNode;
}


function ProtectedRoute({
  children,
}: ProtectedRouteProps) {

  const {
    isAuthenticated,
    isLoading,
  } = useAuth0();


  // Wait for Auth0 to finish checking login status
  if (isLoading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p className="mt-3">Loading...</p>
      </Container>
    );
  }


  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }


  // Allow authenticated users
  return children;

}


export default ProtectedRoute;