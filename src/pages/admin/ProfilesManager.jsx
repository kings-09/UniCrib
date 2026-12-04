import { sharedStyles as S } from "../../components/DashboardShared";
import Ico from "../../components/Ico";

export function ProfilesManager({ deleteProfile, deletingProfile, pending, profileFilter, profileSearch, profiles, setProfileFilter, setProfileSearch }) {
  return (
    <div style={{ padding: "0 32px 32px" }}>
      <h2 style={{ ...S.sectionTitle, marginTop: "8px" }}><Ico e="👥" /> Manage Profiles</h2>

      {/* Search + filter bar */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
        <input
          style={{ flex: 1, minWidth: "200px", padding: "10px 14px", borderRadius: "10px", border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none", fontFamily: "inherit" }}
          placeholder="Search by name or phone…"
          value={profileSearch}
          onChange={e => setProfileSearch(e.target.value)}
        />
        <select
          style={{ padding: "10px 14px", borderRadius: "10px", border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none", fontFamily: "inherit", background: "white" }}
          value={profileFilter}
          onChange={e => setProfileFilter(e.target.value)}
        >
          <option value="all">All Users</option>
          <option value="1">Students only</option>
          <option value="2">Landlords only</option>
        </select>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
        {[
          { label: "Total Users",  value: profiles.length,                              color: "#e6f4f1" },
          { label: "Students",     value: profiles.filter(p => p.role_id === 1).length, color: "#dbeafe" },
          { label: "Landlords",    value: profiles.filter(p => p.role_id === 2).length, color: "#fef3c7" },
          { label: "Verified",     value: profiles.filter(p => p.verification_status === "verified").length, color: "#dcfce7" },
        ].map(stat => (
          <div key={stat.label} style={{ background: stat.color, borderRadius: "12px", padding: "14px 20px", flex: "1 1 120px", minWidth: "100px" }}>
            <p style={{ margin: "0 0 4px", fontSize: "11px", fontWeight: 800, color: "#374151", textTransform: "uppercase", letterSpacing: "0.06em" }}>{stat.label}</p>
            <p style={{ margin: 0, fontSize: "24px", fontWeight: 900, color: "#111827" }}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Profile list */}
      {profiles
        .filter(p => {
          const matchesRole   = profileFilter === "all" || String(p.role_id) === profileFilter;
          const matchesSearch = !profileSearch ||
            p.full_name?.toLowerCase().includes(profileSearch.toLowerCase()) ||
            p.phone?.includes(profileSearch);
          return matchesRole && matchesSearch;
        })
        .map(p => (
          <div key={p.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: "12px", flexWrap: "wrap",
            background: "white", border: "1px solid #e5e7eb", borderRadius: "12px",
            padding: "14px 18px", marginBottom: "10px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
              {/* Avatar */}
              <div style={{
                width: "40px", height: "40px", borderRadius: "50%", flexShrink: 0,
                background: p.role_id === 2 ? "#d97706" : "#0f766e",
                color: "white", fontWeight: 800, fontSize: "16px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {p.full_name?.charAt(0)?.toUpperCase() || "?"}
              </div>

              {/* Info */}
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: "0 0 3px", fontWeight: 700, fontSize: "14px", color: "#111827" }}>
                  {p.full_name || "No name set"}
                </p>
                <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af" }}>
                  {p.phone || "No phone"} · Joined {new Date(p.created_at).toLocaleDateString("en-ZW", { month: "short", year: "numeric" })}
                </p>
              </div>
            </div>

            {/* Badges + delete */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{
                padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                background: p.role_id === 2 ? "#fef3c7" : "#e6f4f1",
                color:      p.role_id === 2 ? "#d97706"  : "#0f766e",
              }}>
                {p.role_id === 2 ? "Landlord" : "Student"}
              </span>

              {p.role_id === 2 && (
                <span style={{
                  padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                  background: p.verification_status === "verified" ? "#dcfce7" : p.verification_status === "pending" ? "#fef3c7" : "#f3f4f6",
                  color:      p.verification_status === "verified" ? "#16a34a" : p.verification_status === "pending" ? "#d97706" : "#9ca3af",
                }}>
                  {p.verification_status === "verified" ? "Verified" : p.verification_status === "pending" ? "⏳ Pending" : "Unverified"}
                </span>
              )}

              <button
                style={{
                  padding: "7px 14px", borderRadius: "8px",
                  border: "1.5px solid #fecaca", background: "#fef2f2",
                  color: "#dc2626", fontWeight: 700, fontSize: "12px",
                  cursor: "pointer", opacity: deletingProfile === p.id ? 0.6 : 1,
                }}
                disabled={deletingProfile === p.id}
                onClick={() => deleteProfile(p.id, p.role_id)}
              >
                {deletingProfile === p.id ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        ))
      }

      {profiles.filter(p => {
        const matchesRole   = profileFilter === "all" || String(p.role_id) === profileFilter;
        const matchesSearch = !profileSearch ||
          p.full_name?.toLowerCase().includes(profileSearch.toLowerCase()) ||
          p.phone?.includes(profileSearch);
        return matchesRole && matchesSearch;
      }).length === 0 && (
        <div style={{ textAlign: "center", padding: "48px 20px", color: "#9ca3af" }}>
          <p style={{ fontSize: "36px", margin: "0 0 12px" }}><Ico e="🔍" /></p>
          <p style={{ fontWeight: 700 }}>No profiles found</p>
        </div>
      )}
    </div>
  );
}
