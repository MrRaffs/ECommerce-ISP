// src/App.jsx
import "./App.css";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Home from "./pages/home.jsx";
import Profile from "./pages/profile.jsx";
import Packages from "./pages/packages.jsx";
import Credit from "./pages/credit.jsx";
import Transaction from "./pages/transaction.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProtectedRoutes from "./utils/ProtectedRoutes.jsx";
import { createTheme, ThemeProvider } from "@mui/material";

import customTheme from "./theme.js";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/home", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    path: "/profile",
    element: (
      <ProtectedRoutes>
        <Profile />
      </ProtectedRoutes>
    ),
  },
  { path: "/packages", element: <Packages /> },
  { path: "/credit", element: <Credit /> },
  {
    path: "/transaction",
    element: (
      <ProtectedRoutes>
        <Transaction />
      </ProtectedRoutes>
    ),
  },
  // {path: "/transaction:id", element: <TransactionDetails />},
  { path: "*", element: <NotFound /> },
]);

const theme = createTheme(customTheme);

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
