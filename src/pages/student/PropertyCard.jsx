import { sharedStyles as S } from "../../components/DashboardShared";
import Ico, { Stars } from "../../components/Ico";

export function PropertyCard({ property, selectedInstitution, calculateDistance, onClick }) {
  const avgRating = property.reviews?.length
    ? Math.round(property.reviews.reduce((a, r) => a + r.rating, 0) / property.reviews.length)
    : 0;
  return (
    <div style={S.card} onClick={onClick}>
      {property.image_urls?.length > 0 && (
        <div style={S.imgWrap}>
          <img src={property.image_urls[0]} alt="Property" style={S.cardImg} />
          <span style={property.is_full ? S.overlayBadgeRed : S.overlayBadgeGreen}>{property.is_full ? "FULL" : "AVAILABLE"}</span>
        </div>
      )}
      <div style={{ padding: "12px" }}>
        <h4 style={{ margin: "0 0 4px", fontSize: "15px", color: "#111827" }}>{property.title}</h4>
        {property.gender_policy && (
          <span style={{
            display: "inline-block", padding: "3px 10px", borderRadius: "20px", fontSize: "11px",
            fontWeight: 700, marginBottom: "6px",
            background: property.gender_policy === "girls_only" ? "#fce7f3" : property.gender_policy === "boys_only" ? "#eff6ff" : "#f0fdf4",
            color:      property.gender_policy === "girls_only" ? "#9d174d" : property.gender_policy === "boys_only" ? "#1e40af" : "#166534",
          }}>
            {property.gender_policy === "girls_only" ? "Girls Only" : property.gender_policy === "boys_only" ? "Boys Only" : "Mixed"}
          </span>
        )}
        <p style={{ color: "#0f766e", fontWeight: 700, margin: "0 0 6px" }}>
          ${property.price}<span style={{ fontSize: "12px", color: "#9ca3af", fontWeight: 400 }}>/mo</span>
        </p>
        {selectedInstitution && (
          <p style={{ fontSize: "12px", color: "#2563eb", margin: "0 0 4px" }}>
            <Ico e="📍" /> {calculateDistance(selectedInstitution.lat, selectedInstitution.lng, property.latitude, property.longitude).toFixed(2)} km from {selectedInstitution.name}
          </p>
        )}
        {avgRating > 0 && <p style={{ fontSize: "12px", color: "#f59e0b", margin: 0 }}><Stars n={avgRating} /> ({property.reviews.length})</p>}
      </div>
    </div>
  );
}
