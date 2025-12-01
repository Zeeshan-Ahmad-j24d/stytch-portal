import { useState } from "react";
import { goBackWithState } from "../utils/goBack";
import { useStytchB2BClient } from "@stytch/react/b2b";
import { useLocation, useNavigate } from "react-router-dom";

const SelectOrganization = () => {
  const stytchClient = useStytchB2BClient();
  const location = useLocation();
  const navigate = useNavigate();
  const [joiningOrgId, setJoiningOrgId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const { discoveredOrgs, email } = location.state || {};

  const handleSelectOrganization = async (orgId: string) => {
    setJoiningOrgId(orgId);
    setError("");

    try {
      await stytchClient.discovery.intermediateSessions.exchange({
        organization_id: orgId,
        session_duration_minutes: 60,
      });

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to join organization");
    } finally {
      setJoiningOrgId(null);
    }
  };

  const handleCreateOrganization = () => {
    navigate("/create-organization", { state: { email } });
  };

  // If no organizations found at all
  if (!discoveredOrgs || discoveredOrgs.length === 0) {
    return (
      <div className="auth-page">
        <div className="login-card" style={{ maxWidth: 600 }}>
          <h2>Welcome to AHI Portal!</h2>
          <p>Logged in as: {email}</p>
          <p>You don't have access to any organizations yet.</p>

          {error && <div className="login-error">{error}</div>}

          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button onClick={handleCreateOrganization} className="login-btn">
              Create New Organization
            </button>

            <button
              onClick={() => goBackWithState(navigate, location, "/login")}
              className="login-link"
              style={{ alignSelf: "center" }}
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="login-card" style={{ maxWidth: 600 }}>
        <h2>Select Organization</h2>
        <p>Logged in as: {email}</p>

        {error && <div className="login-error">{error}</div>}

        <div style={{ marginTop: 20 }}>
          {discoveredOrgs.map((org: any) => (
            <div
              key={org.organization.organization_id}
              style={{
                border: "1px solid rgba(0,0,0,0.06)",
                padding: 15,
                marginBottom: 10,
                borderRadius: 8,
                background: "var(--card-bg)",
              }}
            >
              <h3 style={{ margin: 0 }}>
                {org.organization.organization_name}
              </h3>
              <p style={{ margin: "6px 0 10px 0", color: "var(--muted)" }}>
                Status: {org.membership.type}
              </p>
              <button
                onClick={() =>
                  handleSelectOrganization(org.organization.organization_id)
                }
                disabled={joiningOrgId === org.organization.organization_id}
                className="login-btn"
                style={{ width: "auto", padding: "8px 16px" }}
              >
                {joiningOrgId === org.organization.organization_id
                  ? "Joining..."
                  : "Select Organization"}
              </button>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 30,
            paddingTop: 20,
            borderTop: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <p>Don't see your organization?</p>
          <button onClick={handleCreateOrganization} className="login-btn">
            Create New Organization
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectOrganization;
