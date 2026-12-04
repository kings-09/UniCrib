import { useMapEvents, useMap } from "react-leaflet";
import Ico from "../../components/Ico";
import { S } from "./styles";

/* ── Map helpers ── */
export function LocationPicker({ setLocation }) {
  useMapEvents({ click(e) { setLocation(e.latlng); } });
  return null;
}

export function RecenterMap({ location }) {
  const map = useMap();
  if (location) map.setView([location.lat, location.lng], 17);
  return null;
}

/* ── Success screen ── */
export function SuccessScreen({ isEdit, onBack }) {
  return (
    <div style={S.successPage}>
      <div style={S.successCard}>
        <div style={S.successIcon}><Ico e="🏠" /></div>
        <h2 style={S.successTitle}>{isEdit ? "Changes Saved!" : "Listing Submitted!"}</h2>
        <p style={S.successSub}>
          {isEdit
            ? "Your property has been updated and resubmitted for review. It will go live once approved by our team."
            : "Your property has been submitted for review. Our team will approve it within 24 hours — students will be able to see it right away once approved."
          }
        </p>
        <div style={S.successChecks}>
          {(isEdit
            ? ["Changes saved successfully", "Photos updated", "Resubmitted for admin review"]
            : ["Property details saved", "Photos uploaded successfully", "Pending admin approval"]
          ).map(item => (
            <div key={item} style={S.successCheck}>
              <span style={S.successCheckIcon}><Ico e="✓" /></span>
              <span style={{ fontSize: "14px", color: "#374151" }}>{item}</span>
            </div>
          ))}
        </div>
        <button style={S.successBtn} onClick={onBack}>← Back to Dashboard</button>
      </div>
    </div>
  );
}

/* ── Field wrapper ── */
export function Field({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
      <label style={S.label}>{label}</label>
      {children}
    </div>
  );
}
