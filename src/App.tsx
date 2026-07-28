// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import Login from "./pages/Login";

// Components
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Dashboard Page */}
        <Route 
          path="/" 
          element={<Dashboard />} 
        />

        {/* Individual Task Details */}
        <Route
          path="/task/:id"
          element={<TaskDetails />}
        />

        {/* Create New Task */}
        <Route
          path="/create"
          element={<CreateTask />}
        />

        {/* Edit Existing Task */}
        <Route
          path="/edit/:id"
          element={<EditTask />}
        />

        {/* Authentication Page */}
        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;