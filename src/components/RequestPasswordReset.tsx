// src/components/RequestPasswordReset.tsx
import React, { useState } from "react";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useLocation, useNavigate } from "react-router-dom";
import { goBackWithState } from "../utils/goBack";

const RequestPasswordReset = () => {
  const stytchClient = useStytchB2BClient();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSendResetEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await stytchClient.passwords.discovery.resetByEmailStart({
        email_address: email,
        reset_password_redirect_url: `${window.location.origin}/reset-password`,
        discovery_redirect_url: `${window.location.origin}/authenticate`,
        reset_password_expiration_minutes: 30,
      });
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="login-card">
          <h2>Check Your Email</h2>
          <p>We've sent a password reset link to {email}.</p>
          <p>Click the link in the email to set your new password.</p>
          <button
            onClick={() => goBackWithState(navigate, location, "/login")}
            className="login-link"
            style={{ marginTop: "20px" }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Set / Reset Password</h2>
        <p>Enter your email to receive a password reset link.</p>

        <form onSubmit={handleSendResetEmail}>
          <div style={{ marginBottom: "15px" }}>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="login-input"
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            type="submit"
            disabled={loading || !email}
            className="login-btn"
            style={{ marginBottom: 10 }}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

          <button
            type="button"
            onClick={() => goBackWithState(navigate, location, "/login")}
            className="login-link"
          >
            Back to Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestPasswordReset;
