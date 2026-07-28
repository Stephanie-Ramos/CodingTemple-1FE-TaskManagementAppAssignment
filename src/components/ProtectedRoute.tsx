import { Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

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
    return <h2>Loading...</h2>;
  }


  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }


  // Allow authenticated users
  return children;

}


export default ProtectedRoute;