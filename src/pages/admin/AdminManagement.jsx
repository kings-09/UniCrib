import { sharedStyles as S } from "../../components/DashboardShared";
import Ico from "../../components/Ico";

export function AdminManagement({ admins, createAdmin, createError, createLoading, createSuccess, newAdminEmail, newAdminName, newAdminPw, removeAdmin, setNewAdminEmail, setNewAdminName, setNewAdminPw }) {
  return (
    <div style={{ padding: "0 32px 32px" }}>
      <h2 style={{ ...S.sectionTitle, marginTop: "8px" }}><Ico e="👑" /> Admin Management</h2>
      <div style={S.adminSearchCard}>
        <p style={S.adminSearchTitle}><Ico e="➕" /> Create New Admin Account</p>
        <p style={S.adminSearchSub}>Creates a brand new UniCrib admin account. The person can log in immediately.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={S.fieldLabel}>Full Name</label>
            <input style={S.fieldInput} placeholder="e.g. Chipo Ndlovu" value={newAdminName} onChange={e => setNewAdminName(e.target.value)} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={S.fieldLabel}>Email Address</label>
            <input style={S.fieldInput} type="email" placeholder="admin@unicrib.co.zw" value={newAdminEmail} onChange={e => setNewAdminEmail(e.target.value)} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={S.fieldLabel}>Temporary Password</label>
            <input style={S.fieldInput} type="password" placeholder="Min. 6 characters" value={newAdminPw} onChange={e => setNewAdminPw(e.target.value)} />
            <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#9ca3af" }}>Share this with the new admin — they should change it after first login.</p>
          </div>
        </div>
        {createError   && <div style={S.createErrorBox}><Ico e="⚠" /> {createError}</div>}
        {createSuccess && <div style={S.createSuccessBox}><Ico e="✅" /> {createSuccess}</div>}
        <button style={{ ...S.approveBtn, width: "100%", padding: "13px", fontSize: "15px", ...(createLoading ? { opacity: 0.65, cursor: "not-allowed" } : {}) }} onClick={createAdmin} disabled={createLoading}>
          {createLoading ? "Creating account…" : "Create Admin Account"}
        </button>
      </div>

      <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#374151", margin: "28px 0 14px" }}>Current Admins ({admins.length})</h3>
      {admins.length === 0 && <p style={{ color: "#9ca3af" }}>No admins found.</p>}
      {admins.map(a => (
        <div key={a.id} style={S.adminRow}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", minWidth: 0 }}>
            <div style={S.adminAvatar}>{a.full_name?.charAt(0)?.toUpperCase() || "?"}</div>
            <div>
              <p style={{ margin: "0 0 3px", fontWeight: 700, fontSize: "15px", color: "#111827" }}>{a.full_name || "No name set"}</p>
              <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>{a.is_super_admin ? "Super Admin" : "Admin"}</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            {a.is_super_admin ? <span style={S.superBadge}><Ico e="⭐" /> Super Admin</span> : <button style={S.removeAdminBtn} onClick={() => removeAdmin(a.id)}>Remove</button>}
          </div>
        </div>
      ))}
    </div>
  );
}
