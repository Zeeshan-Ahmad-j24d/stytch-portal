import {
  useStytchB2BClient,
  useStytchMember,
  useStytchMemberSession,
} from "@stytch/react/b2b";
import { useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";

const Dashboard = () => {
  const { member } = useStytchMember();
  const { session } = useStytchMemberSession();
  const stytchClient = useStytchB2BClient();
  console.log("session", JSON.stringify(session));
  console.log("member", JSON.stringify(member));
  const { setOrganizations, setMember, setSession } = useAuth();
  // Only update context when these values change (avoid setting state during render)
  useEffect(() => {
    if (session) {
      setSession(session);
    }
  }, [session, setSession]);

  useEffect(() => {
    if (member) {
      setMember(member);
    }
  }, [member, setMember]);

  // Fetch organizations once when the client or setter changes. Keep the
  // fetch function inside the effect so it isn't recreated every render.
  const fetchedOrgsRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    const fetchOrgs = async () => {
      if (fetchedOrgsRef.current) return;
      try {
        const { discovered_organizations } =
          await stytchClient.discovery.organizations.list();
        if (!mounted) return;
        if (discovered_organizations) {
          const orgs = discovered_organizations.map((org) => ({
            id: org.organization.organization_id,
            name: org.organization.organization_name,
            slug: org.organization.organization_slug,
          }));
          setOrganizations(orgs);
        }
        fetchedOrgsRef.current = true;
      } catch (err) {
        console.error("Failed to fetch discovered organizations", err);
      }
    };

    fetchOrgs();
    return () => {
      mounted = false;
    };
  }, [stytchClient, setOrganizations]);
  return (
    <div className="grants-page">
      <div className="grants-header">
        <h1 className="grants-title">Dashboard</h1>
        <div className="user-actions">
          <span className="user-welcome">Welcome, {member?.email_address}</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
