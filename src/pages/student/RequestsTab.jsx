import { sharedStyles as S } from "../../components/DashboardShared";
import Ico from "../../components/Ico";

export function RequestsTab({ cancelRequest, myRequests, navigate, properties }) {
  return (
    <div style={S.section}>
      <h2 style={S.sectionTitle}><Ico e="📋" /> My Booking Requests</h2>
      {myRequests.length === 0 ? (
        <p style={{ color: "#9ca3af" }}>No booking requests yet. Browse accommodations to request a room.</p>
      ) : (
        myRequests.map(req => {
          const isPaid     = req.payment_status === "paid";
          const isApproved = req.status === "approved";
          const isConfirmed= req.status === "confirmed";
          const isRejected = req.status === "rejected";
          const isPending  = req.status === "pending";
          const needsPay   = (isApproved || isConfirmed) && !isPaid;

          return (
            <div key={req.id} style={{
              ...S.requestCard,
              border: isPaid ? "1.5px solid #bbf7d0" :
                      needsPay ? "1.5px solid #0f766e" :
                      isRejected ? "1.5px solid #fecaca" : "1.5px solid #e5e7eb",
              flexDirection: "column",
              gap: "10px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px" }}>
                <div>
                  <p style={{ ...S.requestProp, marginBottom: "4px" }}>
                    {req.properties?.title}
                    {req.property_rooms?.room_number && (
                      <span style={{ color: "#0f766e", fontWeight: 700 }}> · {req.property_rooms.room_number}</span>
                    )}
                  </p>
                  {isPending  && <span style={S.badgeYellow}>⏳ Awaiting landlord approval</span>}
                  {isApproved && !isPaid && <span style={{ ...S.badgeYellow, background: "#e6f4f1", color: "#0f766e" }}><Ico e="✅" /> Approved — deposit required</span>}
                  {isRejected && <span style={S.badgeRed}><Ico e="❌" /> Request declined</span>}
                  {isPaid     && <span style={S.badgeGreen}><Ico e="🏠" /> Booking confirmed & paid</span>}
                </div>
              </div>

              {needsPay && req.payment_deadline && (
                <p style={{
                  fontSize: "12px", fontWeight: 700, margin: 0,
                  color: new Date(req.payment_deadline) < new Date(Date.now() + 24*60*60*1000) ? "#dc2626" : "#d97706",
                }}>
                  ⏰ Pay by {new Date(req.payment_deadline).toLocaleDateString("en-ZW", { weekday: "short", month: "short", day: "numeric" })}
                  {req.warnings_sent >= 1 && "· Warning sent"}
                  {req.warnings_sent >= 2 && "· Final warning"}
                </p>
              )}

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {needsPay && (
                  <button
                    style={{ ...S.payBtn, flex: 1, padding: "10px", fontWeight: 800, fontSize: "14px" }}
                    onClick={() => navigate(`/payment/${req.id}`)}
                  >
                    <Ico e="💳" /> Pay Deposit
                  </button>
                )}
                {(isPending || isApproved) && !isPaid && (
                  <button
                    style={{ padding: "8px 16px", borderRadius: "8px", border: "1.5px solid #fecaca", background: "white", color: "#dc2626", fontWeight: 700, fontSize: "13px", cursor: "pointer" }}
                    onClick={() => cancelRequest(req.id)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
