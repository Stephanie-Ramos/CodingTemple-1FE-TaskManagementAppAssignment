// Imports three components from React Router
// BrowserRouter: enables routing throughout the application
// Routes: acts as a container for all of the application's routes
// Route: defines an individual URL path and the component that should be displayed
import { BrowserRouter, Routes, Route } from "react-router-dom";

// components
import Navbar from "./components/Navbar";
// This component protects pages that require the user to be logged in
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
// This page displays all of the user's tasks
import Dashboard from "./pages/Dashboard";
// Imports the page that displays detailed information about a single task
import TaskDetails from "./pages/TaskDetails";
// Imports the page where users create new tasks
import CreateTask from "./pages/CreateTask";
// Imports the page where users can edit an existing task
import EditTask from "./pages/EditTask";
// Imports the custom 404 Page Not Found component
import NotFound from "./pages/NotFound";
// Imports the login page
import Login from "./pages/Login";

// Create the App Component
// Defines the main React functional component named App
// This is the root component of your application
// Every page in your app is rendered inside this component
function App() {
  return (
    // BrowserRouter enables React Router to monitor the browser's URL and display the correct page when the URL changes
    <BrowserRouter>
      {/* Displays the navigation bar */}
      <Navbar />

      {/* Creates a container that holds all of the application's routes */}
      <Routes>
        {/* Creates a route for the login page. */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route
          path="/"
          element={
            // Wraps the Dashboard inside ProtectedRoute: This means the Dashboard cannot be viewed unless the user is logged in
            <ProtectedRoute>
              {/* Displays the Dashboard component */}
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Create Task Route */}
        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreateTask />
            </ProtectedRoute>
          }
        />

        {/* Edit Task Route */}
        <Route
          // The :id portion is called a route parameter
          path="/edit/:id"
          element={
            <ProtectedRoute>
              <EditTask />
            </ProtectedRoute>
          }
        />

        {/* Task Details Route */}
        <Route
          // Each URL displays information for a different task
          path="/task/:id"
          element={
            <ProtectedRoute>
              <TaskDetails />
            </ProtectedRoute>
          }
        />

        {/* Creates the catch-all route: The * wildcard matches every URL that doesn't match another route. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// The App.tsx file is the central routing hub of your Task Management application. 
// It uses BrowserRouter to enable client-side routing, displays the Navbar on every 
// page, and defines all of the application's routes inside the Routes component. 
// Public routes, such as the login page, are accessible to everyone, while the 
// Dashboard, Create Task, Edit Task, and Task Details pages are wrapped in 
// ProtectedRoute to ensure only authenticated users can access them. Finally, a 
// wildcard (*) route displays the NotFound page whenever a user navigates to an 
// invalid URL. This file controls the overall navigation structure of the application 
// and determines which page is rendered based on the current URL.