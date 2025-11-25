/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from "react";

type AnyObj = any;

type AuthContextType = {
  session: AnyObj | null;
  member: AnyObj | null;
  organizations: AnyObj | null;
  setSession: (s: AnyObj | null) => void;
  setMember: (m: AnyObj | null) => void;
  setOrganizations: (o: AnyObj | null) => void;
  clearSession: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_KEY = "app_auth_state_v1";

function readInitialState() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return { session: null, member: null, organizations: null };
    const parsed = JSON.parse(raw);
    return {
      session: parsed.session ?? null,
      member: parsed.member ?? null,
      organizations: parsed.organizations ?? null,
    };
  } catch (e) {
    console.error(e);
    // parsing error — fall back to nulls
    return { session: null, member: null, organizations: null };
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const initial = readInitialState();
  const [session, setSessionState] = useState<AnyObj | null>(initial.session);
  const [member, setMemberState] = useState<AnyObj | null>(initial.member);
  const [organizations, setOrganizationsState] = useState<AnyObj | null>(
    initial.organizations
  );

  // persist on changes (safe — setState is not called synchronously here)
  useEffect(() => {
    try {
      const payload = JSON.stringify({
        session,
        member,
        organizations,
      });
      localStorage.setItem(LOCAL_KEY, payload);
    } catch (e) {
      console.error(e);
      // ignore
    }
  }, [session, member, organizations]);

  const setSession = (s: AnyObj | null) => setSessionState(s);
  const setMember = (m: AnyObj | null) => setMemberState(m);
  const setOrganizations = (o: AnyObj | null) => setOrganizationsState(o);

  const clearSession = () => {
    setSessionState(null);
    setMemberState(null);
    setOrganizationsState(null);
    try {
      localStorage.removeItem(LOCAL_KEY);
    } catch (e) {
      console.error(e); // ignore
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        member,
        organizations,
        setSession,
        setMember,
        setOrganizations,
        clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export default AuthContext;
