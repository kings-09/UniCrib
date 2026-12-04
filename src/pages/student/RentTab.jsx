import { EmptyState, sharedStyles as S } from "../../components/DashboardShared";
import Ico from "../../components/Ico";

export function RentTab({ myRequests, navigate, properties }) {
  return (
    <div style={S.section}>
      <h2 style={S.sectionTitle}><Ico e="💰" /> Rent & Payments</h2>
      {myRequests.filter(r => r.status === "confirmed").length === 0
        ? <EmptyState icon={<Ico e="💳" />} text="No active tenancies yet." />
        : myRequests.filter(r => r.status === "confirmed").map(req => (
            <div key={req.id} style={S.requestCard}>
              <div>
                <p style={S.requestProp}>
                  {req.properties?.title}
                  {req.property_rooms?.room_number && (
                    <span style={{ color: "#0f766e", fontWeight: 700 }}> · {req.property_rooms.room_number}</span>
                  )}
                </p>
                <span style={req.payment_status === "paid" ? S.badgeGreen : S.badgeYellow}>
                  {req.payment_status === "paid" ? "PAID " : "UNPAID"}
                </span>
              </div>
              {req.payment_status === "unpaid" && (
                <button style={S.payBtn} onClick={() => navigate(`/payment/${req.id}`)}>Pay Deposit</button>
              )}
            </div>
          ))
      }
    </div>
  );
}
