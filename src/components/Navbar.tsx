// src/components/Navbar.tsx
import {
  useStytchMemberSession,
  useStytchB2BClient,
  useStytchMember,
} from "@stytch/react/b2b";
import "../App.css";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import type { B2BSessionExchangeResponse } from "@stytch/vanilla-js";

const Navbar = () => {
  const [switchLoader, setSwitchLoader] = useState<boolean>(false);
  const { organizations, setSession, setMember } = useAuth();
  const [switchingOrgName, setSwitchingOrgName] = useState<string | null>(null);

  const { session } = useStytchMemberSession();
  const { member } = useStytchMember();
  const stytchClient = useStytchB2BClient();
  const navigate = useNavigate();
  console.log("member info", stytchClient.self.getInfo());

  const handleLogout = async () => {
    try {
      await stytchClient.session.revoke();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      navigate("/login");
    }
  };

  const orgSwitchHandler = async (target_organization_id: string) => {
    const org = (organizations as { id: string; name: string }[]).find(
      (o) => o.id === target_organization_id
    );
    setSwitchingOrgName(org?.name ?? "organization");
    setSwitchLoader(true);
    try {
      const response: B2BSessionExchangeResponse<Stytch.DefaultProjectConfiguration> =
        await stytchClient.session.exchange({
          organization_id: target_organization_id,
          session_duration_minutes: 60,
        });
      console.log("exchange response", response);
      if (
        !response.member_authenticated &&
        response.intermediate_session_token
      ) {
        await stytchClient.magicLinks.email.discovery.send({
          email_address: response.member.email_address,
          discovery_redirect_url: `${window.location.origin}/authenticate`,
        });

        // Show message to user
        alert(
          `Sorry! You are not authenticated for the ${org?.name} organization. Please check your email to complete authentication.`
        );
        return;
      }
      if (response?.member_session) {
        setSession(response.member_session);
      }
      if (response.member) {
        setMember(response.member);
      }
      // navigate to dashboard to reflect switched session
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    } finally {
      setSwitchLoader(false);
      setSwitchingOrgName(null);
    }
  };
  return (
    <>
      {switchLoader && (
        <div className="switch-overlay" role="status" aria-live="polite">
          <div className="switch-message">
            Switching to {switchingOrgName ?? "organization"}...
          </div>
        </div>
      )}
      <nav className="app-nav">
        <div className="nav-left">
          <div className="nav-brand" onClick={() => navigate("/dashboard")}>
            AHI Portal
          </div>
          {/* <div className="nav-links">
            <Link
              to="/create-organization"
              className="nav-link"
              state={{ email: member?.email_address }}
            >
              Create Org
            </Link>
          </div> */}
        </div>
        <div className="nav-actions">
          {/* add a organization switcher
           */}
          {switchLoader && <span>Loading...</span>}
          {organizations?.length > 0 && (
            <>
              <span className="org-label">Selected Org</span>
              <select
                className="org-select"
                defaultValue={
                  (session && session.organization_id) || organizations[0]?.id
                }
                onChange={(e) => orgSwitchHandler(e.target.value)}
              >
                {(organizations as { id: string; name: string }[]).map(
                  (org) => (
                    <option key={org.id} value={org.id}>
                      {org.name}
                    </option>
                  )
                )}
              </select>
            </>
          )}

          <div className="user-info">
            <span className="user-email">
              {member?.name || member?.email_address || "Guest User"}
            </span>
            {/* {member?.organization_id && (
            <>
              <span className="user-separator">·</span>
              <span className="user-org" title={member.organization_id}>
                Organization member
              </span>
            </>
          )} */}
          </div>
          <button
            onClick={handleLogout}
            className="logout-button"
            style={{
              background: " red",
              border: " 1px solid #d1d5db",
              padding: " 6px 10px",
              borderRadius: " 6px",
              cursor: " pointer",
              color: " #fff",
            }}
          >
            Logout
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
