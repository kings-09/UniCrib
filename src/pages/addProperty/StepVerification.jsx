import { CameraCapture } from "../verification/CameraCapture";
import Ico from "../../components/Ico";
import { S } from "./styles";

export function StepVerification({ ownershipPhoto, setOwnershipFile, setOwnershipPhoto }) {
  return (
    <div style={S.fields}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <p style={{ margin: 0, fontSize: "14px", color: "#374151" }}>
          Take a <strong>live photo</strong> of one of the following documents:
        </p>
        {[
          "Title deed",
          "Rates bill or utility bill in your name",
          "Agreement of sale",
        ].map(opt => (
          <div key={opt} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "8px", background: "#e6f4f1", fontSize: "13px", color: "#4c1d95" }}>
            <span style={{ fontWeight: 700 }}><Ico e="✓" /></span> {opt}
          </div>
        ))}
      </div>

      <CameraCapture
        label="Proof of Ownership"
        icon={<Ico e="📄" />}
        photo={ownershipPhoto}
        onCapture={(blob, url) => { setOwnershipFile(blob); setOwnershipPhoto(url); }}
        onRetake={() => { setOwnershipFile(null); setOwnershipPhoto(null); }}
        tips={[
          "Lay the document flat in good lighting",
          "All text must be clearly readable",
          "Include all edges of the document",
          "Avoid glare, blur, and shadows",
        ]}
      />

      <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px", padding: "10px 14px", fontSize: "13px", color: "#92400e", fontWeight: 600 }}>
        <Ico e="⚠" /> File uploads not accepted — photo must be taken live using your camera.
      </div>
    </div>
  );
}
