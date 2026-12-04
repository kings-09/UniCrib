import { sharedStyles as S } from "../../components/DashboardShared";

export function RequestsTab({ properties, requests, updateRequestStatus }) {
  return (
    <div style={S.section}>
      <h2 style={S.sectionTitle}>Booking Requests</h2>
      {requests.length === 0 && <p style={{ color: "#9ca3af" }}>No booking requests yet.</p>}
      {requests.map(req => (
        <div key={req.id} style={S.requestCard}>
          <div>
            <p style={S.requestProp}>
              {req.properties?.title}
              {req.property_rooms?.room_number && (
                <span style={{ color: "#0f766e", fontWeight: 700 }}> · {req.property_rooms.room_number}</span>
              )}
            </p>
            <span style={req.status === "approved" ? S.badgeGreen : req.status === "rejected" ? S.badgeRed : S.badgeYellow}>
              {req.status.toUpperCase()}
            </span>
          </div>
          {req.status === "pending" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <button style={S.acceptBtn} onClick={() => updateRequestStatus(req.id, "approved")}>Accept</button>
              <button style={S.rejectBtn} onClick={() => updateRequestStatus(req.id, "rejected")}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
