import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";


const router = createBrowserRouter([
  { path: "/", element: <App />, children: [
    { index: true, element: <Login /> },
    { path: "dashboard/*", element: <Dashboard /> }
  ]}
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
