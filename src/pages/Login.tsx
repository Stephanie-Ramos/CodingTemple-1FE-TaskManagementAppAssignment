import { Container, Button } from "react-bootstrap";
import { useAuth0 } from "@auth0/auth0-react";

function Login() {
  const { loginWithRedirect, isAuthenticated} = useAuth0();

  return (
    <Container className="mt-5 text-center">
      
      {isAuthenticated ? ( <h2>You are already logged in!</h2>) : (<><h1>Login</h1>

          <Button variant="primary" onClick={() => loginWithRedirect()}>Login with Auth0
          </Button>
        </>
      )}
    </Container>
  );
}


export default Login;