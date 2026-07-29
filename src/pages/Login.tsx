import { Navigate } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import { useAuth0 } from "@auth0/auth0-react";

function Login() {
  const {
    loginWithRedirect,
    isAuthenticated,
    isLoading,
  } = useAuth0();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Container
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <h1 className="text-dark">Welcome</h1>

      <p className="text-center mb-4">
        Sign in to manage your tasks.
      </p>

      <Button
        size="lg"
        onClick={() => loginWithRedirect()}
      >
        Continue with Auth0
      </Button>
    </Container>
  );
}

export default Login;