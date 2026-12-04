import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import StudentDashboard from "./StudentDashboard";
import LandlordDashboard from "./LandlordDashboard";
import AdminDashboard from "./AdminDashboard";
import LandlordVerification from "./LandlordVerification";
import { PendingApprovalScreen } from "./dashboard/PendingApprovalScreen";

export default function Dashboard() {
  const navigate = useNavigate();
  const [role,               setRole] = useState(null);
  const [user,               setUser] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState(null);

  const fetchProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    if (user) {
      const { data } = await supabase
        .from("user_profiles")
        .select("role_id, verification_status")
        .eq("id", user.id)
        .single();
      setRole(data?.role_id ?? 0);
      setVerificationStatus(data?.verification_status ?? "unverified");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // unlocks automatically the moment an admin approves them.
  useEffect(() => {
    if (!user || role !== 2) return;

    const channel = supabase
      .channel("landlord-verification-" + user.id)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "user_profiles",
          filter: `id=eq.${user.id}`,
        },
        (payload) => {
          const newStatus = payload.new?.verification_status;
          if (newStatus) 
            setVerificationStatus(newStatus);
            fetchProfile(); // refresh role/status in case of any other changesfe
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [user, role]);

  /* loading */
  if (role === null) {
    return (
      <div style={loadingWrap}>
        <div style={spinner} />
        <p style={{ color: "#0f766e", fontWeight: 600 }}>Loading dashboard...</p>
      </div>
    );
  }

  /* students and admins go straight through */
  if (role === 1) return <StudentDashboard user={user} />;
  if (role === 3) return <AdminDashboard />;

  /* landlord gate */
  if (role === 2) {
    if (verificationStatus === "unverified" || verificationStatus === "rejected") {
      return (
        <LandlordVerification
          onVerified={(status) => setVerificationStatus(status)}
        />
      );
    }

    if (verificationStatus === "pending") {
      return <PendingApprovalScreen onLogout={async () => { await supabase.auth.signOut(); navigate("/login"); }} />;
    }

    if (verificationStatus === "verified") {
      return <LandlordDashboard user={user} />;
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
      <p style={{ color: "#dc2626", fontWeight: 600 }}>Unknown role. Please contact support.</p>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Waiting screen shown after docs are uploaded
───────────────────────────────────────────────────────────── */

/* styles */
const loadingWrap = {
  display: "flex", flexDirection: "column", alignItems: "center",
  justifyContent: "center", height: "100vh", gap: "16px",
  fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
};

const spinner = {
  width: "36px", height: "36px",
  border: "4px solid #e6f4f1", borderTop: "4px solid #0f766e",
  borderRadius: "50%", animation: "spin 0.8s linear infinite",
};
