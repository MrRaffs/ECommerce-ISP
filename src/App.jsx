// src/App.jsx
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import LogIn from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Home from "./pages/home.jsx";
import Profile from "./pages/profile.jsx";
import Transaction from "./pages/transaction.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProtectedRoutes from "./utils/ProtectedRoutes.jsx";
import PublicRoutes from "./utils/PublicRoutes.jsx";
import { createTheme, ThemeProvider } from "@mui/material";
import { AuthProvider } from "./context/authContext";

import customTheme from "./theme.js";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/home", element: <Home /> },
  {
    path: "/login",
    element: (
      <PublicRoutes>
        <LogIn />
      </PublicRoutes>
    ),
  },
  {
    path: "/register",
    element: (
      <PublicRoutes>
        <Register />
      </PublicRoutes>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoutes>
        <Profile />
      </ProtectedRoutes>
    ),
  },
  {
    path: "/transaction",
    element: (
      <ProtectedRoutes>
        <Transaction />
      </ProtectedRoutes>
    ),
  },
  { path: "*", element: <NotFound /> },
]);

const theme = createTheme(customTheme);

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  );
}
