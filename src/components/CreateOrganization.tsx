// src/components/CreateOrganization.tsx
import React, { useState } from "react";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useLocation, useNavigate } from "react-router-dom";

const CreateOrganization = () => {
  const stytchClient = useStytchB2BClient();
  const location = useLocation();
  const navigate = useNavigate();
  const [organizationName, setOrganizationName] = useState("");
  const [organizationSlug, setOrganizationSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { email } = location.state || {};

  const handleCreateOrganization = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await stytchClient.discovery.organizations.create({
        organization_name: organizationName,
        organization_slug: organizationSlug,
        session_duration_minutes: 60,
      });

      // Successfully created organization and logged in
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to create organization");
    } finally {
      setLoading(false);
    }
  };

  const handleSlugChange = (name: string) => {
    // Auto-generate slug from organization name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setOrganizationSlug(slug);
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <h2>Create Your Organization</h2>
        <p>Logged in as: {email}</p>

        <form onSubmit={handleCreateOrganization}>
          <div style={{ marginBottom: "15px" }}>
            <label>Organization Name *</label>
            <input
              type="text"
              value={organizationName}
              onChange={(e) => {
                setOrganizationName(e.target.value);
                handleSlugChange(e.target.value);
              }}
              placeholder="Acme Corporation"
              required
              className="login-input"
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Organization Slug *</label>
            <input
              type="text"
              value={organizationSlug}
              onChange={(e) => setOrganizationSlug(e.target.value)}
              placeholder="acme-corporation"
              required
              pattern="[a-z0-9-]+"
              className="login-input"
            />
            <small style={{ color: "#666" }}>
              Lowercase letters, numbers, and hyphens only. This will be used in
              URLs.
            </small>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            type="submit"
            disabled={loading || !organizationName || !organizationSlug}
            className="login-btn"
            style={{ marginBottom: 10 }}
          >
            {loading ? "Creating..." : "Create Organization"}
          </button>

          <button
            type="button"
            onClick={() =>
              navigate("/select-organization", {
                state: { discoveredOrgs: [], email },
              })
            }
            className="login-link"
          >
            Back
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateOrganization;
