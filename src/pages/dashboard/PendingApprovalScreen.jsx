import Ico from "../../components/Ico";

export function PendingApprovalScreen({ onLogout }) {
  const handleLogout = onLogout;

  return (
    <div style={pendingPage}>
      <div style={pendingCard}>
        <div style={pendingLogo}><Ico e="🏠" /> <span style={{ color: "#0f766e" }}>UniCrib</span></div>

        <div style={clockWrap}>
          <span style={{ fontSize: "40px" }}><Ico e="🕐" /></span>
        </div>

        <h1 style={pendingTitle}>Verification Under Review</h1>
        <p style={pendingSub}>
          Your documents have been submitted and our team is reviewing them.
          This usually takes <strong>less than 24 hours</strong>.
        </p>

        <div style={stepsWrap}>
          <Step done label="Account created"          />
          <Step done label="Documents uploaded"        />
          <Step wait label="Admin review in progress"  />
          <Step lock label="Dashboard access granted"  />
        </div>

        <div style={infoBox}>
          <span style={{ fontSize: "18px" }}><Ico e="💡" /></span>
          <p style={{ margin: 0, fontSize: "13px", color: "#92400e" }}>
            This page will automatically unlock as soon as your account is approved — no need to refresh.
          </p>
        </div>

        <button style={logoutBtn} onClick={handleLogout}>
          <Ico e="🚪" /> Log out
        </button>
      </div>
    </div>
  );
}

export function Step({ done, wait, lock, label }) {
  const icon   = done ? <Ico e="✅" /> : wait ? <Ico e="⏳" /> : <Ico e="🔒" />;
  const color  = done ? "#16a34a" : wait ? "#d97706" : "#9ca3af";
  const bg     = done ? "#f0fdf4" : wait ? "#fffbeb" : "#f9fafb";
  const border = done ? "#bbf7d0" : wait ? "#fde68a" : "#e5e7eb";
  return (
    <div style={{ ...stepRow, background: bg, border: `1px solid ${border}` }}>
      <span style={{ fontSize: "18px" }}>{icon}</span>
      <span style={{ fontSize: "14px", fontWeight: 600, color }}>{label}</span>
    </div>
  );
}

export const pendingPage = {
  minHeight: "100vh",
  background: "#f4faf8",
  display: "flex", alignItems: "center", justifyContent: "center",
  fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif", padding: "24px",
  boxSizing: "border-box",
};

export const pendingCard = {
  background: "white", borderRadius: "24px",
  boxShadow: "0 8px 40px rgba(15,118,110,0.12)",
  padding: "clamp(24px,5vw,48px)",
  maxWidth: "480px", width: "100%",
  display: "flex", flexDirection: "column", alignItems: "center",
  textAlign: "center", gap: "20px",
};

export const pendingLogo  = { fontSize: "22px", fontWeight: 900, color: "#111827" };

export const clockWrap    = {
  width: "80px", height: "80px", borderRadius: "50%",
  background: "#e6f4f1",
  display: "flex", alignItems: "center", justifyContent: "center",
};

export const pendingTitle = { margin: 0, fontSize: "clamp(20px,4vw,26px)", fontWeight: 900, color: "#111827" };

export const pendingSub   = { margin: 0, fontSize: "15px", color: "#6b7280", lineHeight: 1.6 };

export const stepsWrap    = { display: "flex", flexDirection: "column", gap: "10px", width: "100%" };

export const stepRow      = { display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderRadius: "12px" };

export const infoBox      = {
  display: "flex", gap: "12px", alignItems: "flex-start",
  background: "#fffbeb", border: "1px solid #fde68a",
  borderRadius: "12px", padding: "14px 16px", width: "100%",
  textAlign: "left", boxSizing: "border-box",
};

export const logoutBtn    = {
  background: "#fef2f2", border: "none", borderRadius: "10px",
  padding: "10px 24px", cursor: "pointer", color: "#dc2626",
  fontWeight: 700, fontSize: "14px",
};
