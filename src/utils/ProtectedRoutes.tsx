// src/components/ProtectedRoute.tsx
import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  useStytchMemberSession,
  useStytchB2BClient,
  useStytchMember,
} from "@stytch/react/b2b";
import "../App.css";
import { useAuth } from "../contexts/AuthContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { organizations } = useAuth();

  type Org = { id: string; name: string };

  const { session, isInitialized } = useStytchMemberSession();
  const { member } = useStytchMember();
  const stytchClient = useStytchB2BClient();
  const navigate = useNavigate();
  console.log("member info", stytchClient.self.getInfo());
  let selected: Org | null = null;
  if (organizations?.length && session) {
    selected = organizations.find(
      (org: Org) => org.id === session?.organization_id
    );
  }
  const [orgOpen, setOrgOpen] = useState(false);
  const [selectedOrg, setSelectedOrg] = useState<Org | null>(selected);

  const handleLogout = async () => {
    try {
      await stytchClient.session.revoke();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      navigate("/login");
    }
  };

  if (!isInitialized) {
    return <div>Loading...</div>;
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-layout">
      <nav className="app-nav">
        <div className="nav-left">
          <div className="nav-brand" onClick={() => navigate("/dashboard")}>
            AHI Portal
          </div>
          <div className="nav-links">
            {/* add a organization switcher
             */}
            {organizations?.length > 0 && (
              <div className="org-switcher">
                <button
                  type="button"
                  className="org-switcher-button"
                  onClick={() => setOrgOpen((s) => !s)}
                  aria-haspopup="listbox"
                  aria-expanded={orgOpen}
                >
                  {selectedOrg?.name ?? "Switch Organization"}
                  <span className="org-arrow" aria-hidden />
                </button>

                {orgOpen && (
                  <ul className="org-switcher-list" role="listbox">
                    {(organizations as Org[]).map((org: Org) => (
                      <li
                        key={org.id}
                        role="option"
                        aria-selected={selectedOrg?.id === org.id}
                        className={`org-switcher-item ${
                          selectedOrg?.id === org.id ? "selected" : ""
                        }`}
                        onClick={() => {
                          setSelectedOrg(org as Org);
                          setOrgOpen(false);
                        }}
                      >
                        {org.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {/* <Link to="/create-organization" className="nav-link">
              Create Org
            </Link> */}
          </div>
        </div>
        <div className="nav-actions">
          <div
            className="user-info"
            style={{ backgroundColor: "lightblue", padding: "10px 0px" }}
          >
            <span className="user-email">{member?.email_address}</span>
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
