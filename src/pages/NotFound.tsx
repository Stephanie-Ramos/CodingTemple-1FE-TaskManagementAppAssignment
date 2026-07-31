// Container provides a responsive layout by adding horizontal padding and keeping the 
// content centered on the page
import { Container } from "react-bootstrap";
// Link allows users to navigate between pages in a React application without refreshing 
// the browser
import { Link } from "react-router-dom";

// This component is rendered whenever a user visits a URL that is not defined in your 
// application's routes
function NotFound() {
  return (
    <Container className="text-center mt-5">
      {/* Heading */}
      <h1>404</h1>
      {/* Paragraph */}
      <p>Page not found.</p>
      {/* Link redirects user to the Dashboard */}
      <Link to="/">Return to Dashboard</Link>
    </Container>
  );
}

export default NotFound;

// The NotFound.tsx component provides a custom 404 Page Not Found screen for your 
// application. It uses React Bootstrap's Container to center the content on the page 
// and React Router's Link component to provide a navigation link back to the Dashboard. 
// When a user enters a URL that doesn't match any defined route, React Router renders 
// this component, displaying a friendly error message and allowing the user to easily 
// return to the main page instead of seeing a blank screen or browser error.