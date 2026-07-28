# Task Management App with TypeScript

## Project Description

The **Task Management App with TypeScript** is a React application that allows users to manage tasks through a simple and responsive interface. Users can create, view, edit, and delete tasks while benefiting from TypeScript's type safety and Auth0 authentication.

This project demonstrates the use of React, TypeScript, Context API, and React Router to build a modern single-page application with secure authentication and protected routes.

---

## Features

* View all tasks in a dashboard
* Create new tasks
* Edit existing tasks
* Delete tasks with confirmation
* View task details
* User authentication with Auth0
* Protected routes for authenticated users
* Form validation with TypeScript
* Responsive interface using React Bootstrap
* Global state management with the Context API

---

## Technologies Used

* React
* TypeScript
* React Router
* React Bootstrap
* Context API
* Auth0
* Vite

---

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project folder:

```bash
cd task-manager
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

---

## Environment Variables

Create a `.env` file in the project root and add the following variables:

```env
VITE_AUTH0_DOMAIN=your-auth0-domain
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
```

To obtain these values:

1. Create an application in Auth0.
2. Select **Single Page Application**.
3. Copy your **Domain** and **Client ID** from the Auth0 Dashboard.
4. Paste them into your `.env` file.

---

## Project Structure

```text
src
│
├── components
│   ├── Navbar.tsx
│   ├── ProtectedRoute.tsx
│   └── TaskCard.tsx
│
├── context
│   ├── TaskContext.tsx
│   └── useTasks.ts
│
├── data
│   └── tasks.ts
│
├── interfaces
│   └── Task.ts
│
├── pages
│   ├── Dashboard.tsx
│   ├── TaskDetails.tsx
│   ├── CreateTask.tsx
│   ├── EditTask.tsx
│   └── Login.tsx
│
├── utils
│   └── validation.ts
│
├── App.tsx
└── main.tsx
```

---

## TypeScript Concepts

This project uses TypeScript to improve code quality, readability, and maintainability.

TypeScript features used include:

* Interfaces for task data models
* Typed React props
* Typed `useState` hooks
* Context API typing
* Form validation with typed utility functions
* Type-only imports where appropriate
* Type-safe React components

---

## Context API

The application uses React's Context API to manage global task data.

The `TaskContext` stores:

* Current list of tasks
* Add task functionality
* Update task functionality
* Delete task functionality

Using Context API eliminates the need to pass props through multiple component levels and keeps task management centralized.

---

## Authentication

User authentication is implemented using **Auth0**.

Authentication features include:

* Auth0 Provider
* Secure login
* Logout functionality
* Protected routes
* Authenticated user information displayed in the navigation bar

Only authenticated users can access protected pages such as creating, editing, and viewing tasks.

---

## Future Improvements

Potential enhancements include:

* Add task due dates
* Organize tasks by category
* Search tasks
* Filter tasks by completion status
* Connect to a persistent database
* Drag-and-drop task organization
* Dark mode
* Task priorities
* User-specific task storage

---

## Learning Outcomes

This project demonstrates:

* Building React applications with TypeScript
* Managing application state using the Context API
* Creating reusable React components
* Implementing CRUD functionality
* Using React Router for navigation
* Integrating Auth0 authentication
* Protecting routes with authenticated access
* Validating forms with TypeScript
* Building responsive layouts using React Bootstrap

---
