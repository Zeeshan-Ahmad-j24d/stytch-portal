// src/App.tsx
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
// auth utils
import PublicRoute from "./utils/PublicRoutes";
import ProtectedRoute from "./utils/ProtectedRoutes";
// components
import Login from "./components/Login";
import RequestPasswordReset from "./components/RequestPasswordReset";
import ResetPassword from "./components/ResetPassword";
import SelectOrganization from "./components/SelectOrganization";
import CreateOrganization from "./components/CreateOrganization";
import Authenticate from "./components/Authenticate";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/request-password-reset"
            element={
              <PublicRoute>
                <RequestPasswordReset />
              </PublicRoute>
            }
          />

          <Route
            path="/reset-password"
            element={
              <PublicRoute>
                <ResetPassword />
              </PublicRoute>
            }
          />
          <Route path="/select-organization" element={<SelectOrganization />} />
          <Route
            path="/create-organization"
            element={
              // <PublicRoute>
              <CreateOrganization />
              // </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />
          <Route path="/authenticate" element={<Authenticate />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
