// src/components/Signup.tsx
import React, { useState } from "react";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useNavigate, useLocation } from "react-router-dom";
import { goBackWithState } from "../utils/goBack";
import { FaGoogle } from "react-icons/fa";

const Signup = () => {
  const stytchClient = useStytchB2BClient();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await stytchClient.magicLinks.email.discovery.send({
        email_address: email,
      });
      console.log(response);

      // On success (or no direct SDK call available) show a success state
      setSuccess(true);
    } catch (err: any) {
      console.error(err?.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = (
    provider: "google" | "microsoft" | "github" | "slack" | "hubspot"
  ) => {
    const discoveryRedirectURL = `${window.location.origin}/authenticate`;

    stytchClient.oauth[provider].discovery.start({
      discovery_redirect_url: discoveryRedirectURL,
    });
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="login-card">
          <h2>Account Created</h2>
          <p>
            Please check your email {email} for a link to verify your account.
          </p>
          <button
            type="button"
            onClick={() => goBackWithState(navigate, location, "/login")}
            className="login-link"
            style={{ marginTop: "12px" }}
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
        <h2>Create Account</h2>
        {/* OAuth Buttons */}
        <div>
          <button
            onClick={() => handleOAuthLogin("google")}
            className="login-oauth-btn"
          >
            <FaGoogle />
            Continue with Google
          </button>
        </div>
        {/* Divider */}
        <div className="login-divider">
          <span>OR</span>
        </div>
        <form onSubmit={handleSignup}>
          <div className="login-form-group">
            <label className="login-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="signup-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !email}
            className="login-btn"
          >
            {loading ? "Creating..." : "Create Account"}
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

export default Signup;
