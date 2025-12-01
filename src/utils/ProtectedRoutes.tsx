// src/components/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useStytchMemberSession } from "@stytch/react/b2b";
import "../App.css";
import Navbar from "../components/Navbar";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { session, isInitialized } = useStytchMemberSession();

  if (!isInitialized) {
    return <div>Loading...</div>;
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-layout">
      <Navbar />
      <main
        className="main-container"
        style={{
          flex: " 1 1 auto",
          background: " var(--bg)",
          padding: " 18px 24px",
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default ProtectedRoute;
