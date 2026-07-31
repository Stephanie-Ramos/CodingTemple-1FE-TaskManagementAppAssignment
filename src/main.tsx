// React provides the core functionality needed to create React components and JSX
import React from "react";
// ReactDOM is responsible for displaying your React application inside the browser
import ReactDOM from "react-dom/client";
// This provider gives every component in your application access to Auth0 authentication features
import { Auth0Provider } from "@auth0/auth0-react";
// This provides all of Bootstrap's built-in styling, including:
// buttons
// forms
// navigation bars
// cards
// alerts
// spacing utilities
// responsive layouts
import "bootstrap/dist/css/bootstrap.min.css";
// This file contains any custom styles that you want to apply throughout the application
import "./index.css";
// TaskProvider uses React's Context API to manage all task data. It stores:
// tasks
// addTask()
// updateTask()
// deleteTask()
import { TaskProvider } from "./context/TaskProvider";
// App contains all of your routes and displays the application's pages.
import App from "./App.tsx";

// Create the Root
// This line tells React where to display the application
// ReactDOM.createRoot(...): Creates the root of your React application.Everything inside .render() will be displayed inside the HTML element with the id "root".
// (document.getElementById('root'): This element is located inside your index.html file
// The exclamation mark (!) is called the non-null assertion operator 
ReactDOM.createRoot(document.getElementById('root')!).render(
  // Strict Mode is a development tool: It only affects development and does not change how your application behaves in production
  <React.StrictMode>
      {/* Every component inside this provider can use to access authentication features */}
      <Auth0Provider
        // Specifies your Auth0 domain
        domain={import.meta.env.VITE_AUTH0_DOMAIN}
        // Specifies your Auth0 Client ID
        clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
        // Begins an object containing configuration options for authentication
        // redirect_uri: window.location.origin: Sets the redirect URL after a successful login
        authorizationParams={{redirect_uri: window.location.origin,}}
        // localstorage stores the login session inside the browser's Local Storage. This allows the user to remain logged in even after refreshing the page
        cacheLocation="localstorage"
      >
        {/* Wraps the application with your custom Context Provider. */}
        <TaskProvider>
          {/* Renders your application's main component. */}
          <App />
        </TaskProvider>
      </Auth0Provider>
  </React.StrictMode>
);

// The main.tsx file is the entry point of your Task Management application. It imports 
// React, ReactDOM, Bootstrap, and your custom CSS, then renders the application into 
// the HTML element with the id "root". Before rendering the App component, it wraps 
// the application in React.StrictMode for development checks, Auth0Provider to enable 
// authentication across the app, and TaskProvider to provide shared task data through 
// React's Context API. Together, these providers ensure that every component in the 
// application has access to authentication services and task management functionality 
// from the moment the application starts.