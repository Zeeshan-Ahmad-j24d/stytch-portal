// src/components/CreateOrganization.tsx
import React, { useState } from "react";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useLocation, useNavigate } from "react-router-dom";
import { goBackWithState } from "../utils/goBack";
import { useAuth } from "../contexts/AuthContext";
import type { B2BDiscoveryOrganizationsCreateResponse } from "@stytch/vanilla-js";

const CreateOrganization = () => {
  const stytchClient = useStytchB2BClient();
  const location = useLocation();
  const navigate = useNavigate();
  const [organizationName, setOrganizationName] = useState("");
  const [organizationSlug, setOrganizationSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { organizations, setOrganizations, setSession, setMember } = useAuth();

  const { email } = location.state || {};

  const handleCreateOrganization = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const resp: B2BDiscoveryOrganizationsCreateResponse<Stytch.DefaultProjectConfiguration> =
        await stytchClient.discovery.organizations.create({
          organization_name: organizationName,
          organization_slug: organizationSlug,
          session_duration_minutes: 60,
        });
      // Check if primary authentication is required
      // if (!resp.member_authenticated && resp.intermediate_session_token) {
      //   // Store the intermediate token and redirect to complete authentication
      //   // Option 1: Send a magic link
      //   await stytchClient.magicLinks.email.discovery.send({
      //     email_address: email,
      //     discovery_redirect_url: `${window.location.origin}/authenticate`,
      //   });

      //   // Show message to user
      //   alert(
      //     "Please check your email to complete authentication for the new organization"
      //   );
      //   navigate("/login");

      //   return;
      // }

      // If response includes session/member, persist into context
      if (resp.member_session) {
        setSession(resp.member_session);
      }
      if (resp.member) {
        setMember(resp.member);
      }

      // Add created org to context list if available
      if (resp.organization) {
        const createdOrg = resp.organization;
        try {
          setOrganizations([...(organizations ?? []), createdOrg]);
        } catch (e) {
          console.error(e);
          // ignore if context is not ready
        }
      }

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
              goBackWithState(navigate, location, "/select-organization")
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
