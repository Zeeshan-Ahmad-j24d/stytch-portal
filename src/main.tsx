// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AuthProvider } from "./contexts/AuthContext";
import { StytchB2BHeadlessClient } from "@stytch/vanilla-js/b2b/headless";
import { StytchB2BProvider } from "@stytch/react/b2b";
import { config } from "./config.ts";

const stytchClient = new StytchB2BHeadlessClient(config.stytchPublicToken);
createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <StytchB2BProvider stytch={stytchClient}>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StytchB2BProvider>
  // </StrictMode>
);
