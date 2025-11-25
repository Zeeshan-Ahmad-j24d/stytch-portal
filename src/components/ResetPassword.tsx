// src/components/ResetPassword.tsx
import React, { useState, useEffect } from "react";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const ResetPassword = () => {
  const stytchClient = useStytchB2BClient();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const tokenParam = searchParams.get("token");
    if (tokenParam) {
      setToken(tokenParam);
    } else {
      setError("Invalid or missing reset token");
    }
  }, [searchParams]);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await stytchClient.passwords.discovery.resetByEmail({
        password_reset_token: token,
        password: password,
      });

      navigate("/select-organization", {
        state: {
          discoveredOrgs: response.discovered_organizations || [],
          email: response.email_address,
        },
      });
    } catch (err: any) {
      if (err.error_type === "weak_password") {
        setError("Password is too weak. Please use a stronger password.");
      } else if (err.error_type === "breached_password") {
        setError(
          "This password has been found in a data breach. Please use a different password."
        );
      } else {
        setError(err.message || "Failed to reset password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Set Your Password</h2>

        <form onSubmit={handleResetPassword}>
          <div style={{ marginBottom: "15px" }}>
            <label>New Password</label>
            <div className="input-with-icon" style={{ marginTop: "5px" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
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

          <div style={{ marginBottom: "15px" }}>
            <label>Confirm Password</label>
            <div className="input-with-icon" style={{ marginTop: "5px" }}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
                className="login-input"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword((s) => !s)}
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            type="submit"
            disabled={loading || !password || !confirmPassword || !token}
            className="login-btn"
          >
            {loading ? "Resetting..." : "Set Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
