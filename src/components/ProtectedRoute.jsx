import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

/**
 * Guards a route behind login and, optionally, a role.
 *
 * allowedRoles: array of role_ids (1 = student, 2 = landlord, 3 = admin).
 * Note: this is a UX guard only. Real enforcement must be done with
 * Row Level Security policies in Supabase.
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const [user, setUser] = useState(undefined); // undefined = still checking
  const [role, setRole] = useState(undefined); // undefined = still checking

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!allowedRoles || !user) return;
    let cancelled = false;
    supabase
      .from("user_profiles")
      .select("role_id")
      .eq("id", user.id)
      .single()
      .then(({ data }) => {
        if (!cancelled) setRole(data?.role_id ?? null);
      });
    return () => {
      cancelled = true;
    };
  }, [user, allowedRoles]);

  if (user === undefined || (allowedRoles && user && role === undefined)) {
    return (
      <div style={styles.wrap} role="status" aria-label="Loading">
        <div style={styles.spinner} />
        <style>{`@keyframes unicrib-spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

const styles = {
  wrap: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    width: 40,
    height: 40,
    border: "4px solid #e5e7eb",
    borderTopColor: "#115e59",
    borderRadius: "50%",
    animation: "unicrib-spin 0.8s linear infinite",
  },
};
