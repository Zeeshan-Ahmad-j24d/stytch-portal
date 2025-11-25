// src/components/Login.tsx
import React, { useState } from "react";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";

const Login = () => {
  const stytchClient = useStytchB2BClient();
  const navigate = useNavigate();
  const { setSession, setMember } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await stytchClient.passwords.discovery.authenticate({
        email_address: email,
        password: password,
      });

      // if response contains session/member, persist to auth context
      if ((response as any).session) {
        setSession((response as any).session);
      }
      if ((response as any).member) {
        setMember((response as any).member);
      } else {
        // store at least the email as member placeholder
        setMember({ email });
      }

      if (
        response.discovered_organizations &&
        response.discovered_organizations.length > 0
      ) {
        navigate("/select-organization", {
          state: {
            discoveredOrgs: response.discovered_organizations,
            email: email,
          },
        });
      } else {
        setError("No organizations found for this account");
      }
    } catch (err: any) {
      if (err.error_type === "member_password_not_found") {
        setError(
          "No password set for this account. Please click 'Set Password' below or use OAuth."
        );
      } else {
        setError(err.message || "Failed to authenticate");
      }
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

  const handleForgotPassword = () => {
    navigate("/request-password-reset", { state: { email } });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login to AHI Portal</h2>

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

        {/* Password Login Form */}
        <form onSubmit={handlePasswordLogin}>
          <div className="login-form-group">
            <label className="login-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="login-input"
            />
          </div>

          <div className="login-form-group">
            <label className="login-label">Password</label>
            <div className="input-with-icon">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="login-input"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            type="submit"
            disabled={loading || !email || !password}
            className="login-btn"
          >
            {loading ? "Logging in..." : "Login with Password"}
          </button>

          <div style={{ marginTop: 12 }}>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="login-link"
            >
              Set Password / Forgot Password
            </button>
          </div>

          {/* Prominent signup call-to-action */}
          <div className="signup-cta">
            <span>Don't have an account?</span>
            <button
              type="button"
              className="signup-btn"
              onClick={() => navigate("/signup")}
            >
              Create one
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
