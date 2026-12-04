import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import Ico from "../components/Ico";
import { CameraCapture } from "./verification/CameraCapture";

export default function LandlordVerification({ onVerified }) {
  const [status,    setStatus]    = useState(null);
  const [note,      setNote]      = useState("");
  const [loading,   setLoading]   = useState(true);
  const [step,      setStep]      = useState(1);
  const [idPhoto,   setIdPhoto]   = useState(null);
  const [porPhoto,  setPorPhoto]  = useState(null);
  const [idFile,    setIdFile]    = useState(null);
  const [porFile,   setPorFile]   = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error,     setError]     = useState("");

  useEffect(() => { fetchStatus(); }, []);

  const fetchStatus = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("user_profiles")
      .select("verification_status, verification_note")
      .eq("id", user.id)
      .single();
    setStatus(data?.verification_status || "unverified");
    setNote(data?.verification_note || "");
    setLoading(false);
  };

  const handleSubmit = async () => {
    if (!idFile || !porFile) { setError("Both photos are required."); return; }
    setUploading(true); setError("");

    const { data: { user } } = await supabase.auth.getUser();
    const idName  = `${user.id}/national_id_${Date.now()}.jpg`;
    const porName = `${user.id}/proof_of_residence_${Date.now()}.jpg`;

    const { error: idErr } = await supabase.storage.from("verification-docs").upload(idName, idFile, { upsert: true });
    if (idErr) { setError(idErr.message); setUploading(false); return; }

    const { error: porErr } = await supabase.storage.from("verification-docs").upload(porName, porFile, { upsert: true });
    if (porErr) { setError(porErr.message); setUploading(false); return; }

    // Store paths (not signed URLs) — fresh URLs generated at review time
    const { error: profileErr } = await supabase.from("user_profiles").update({
      national_id_url:        idName,
      proof_of_residence_url: porName,
      verification_status:    "pending",
      verification_note:      null,
    }).eq("id", user.id);

    if (profileErr) { setError(profileErr.message); setUploading(false); return; }

    // Also insert into landlord_verifications for admin review panel
    const { error: verErr } = await supabase.from("landlord_verifications").upsert({
      user_id:      user.id,
      status:       "pending",
      id_front_url: idName,
      id_back_url:  porName,
    }, { onConflict: "user_id" });

    if (verErr) { setError(verErr.message); setUploading(false); return; }

    setStatus("pending"); setStep(4); setUploading(false);
    if (onVerified) onVerified("pending");
  };

  if (loading) return (
    <div style={V.centered}><div style={V.spinner} /><p style={{ color: "#0f766e", fontWeight: 600 }}>Loading…</p></div>
  );

  if (status === "verified") return (
    <div style={V.page}>
      <div style={V.successCard}>
        <div style={V.successBadge}><Ico e="✅" /></div>
        <h2 style={V.successTitle}>Identity Verified</h2>
        <p style={V.successSub}>Your identity has been verified. You can list properties and accept bookings.</p>
        <div style={V.verifiedPill}><Ico e="🛡" /> Verified Landlord</div>
      </div>
    </div>
  );

  if (status === "pending") return (
    <div style={V.page}>
      <div style={V.pendingCard}>
        <div style={{ fontSize: "52px", marginBottom: "16px" }}><Ico e="🕐" /></div>
        <h2 style={V.pendingTitle}>Documents Under Review</h2>
        <p style={V.pendingSub}>Our team will review your documents within 24 hours.</p>
        <div style={V.pendingSteps}>
          <div style={V.pendingStep}><span style={V.stepDone}><Ico e="✓" /></span> National ID uploaded</div>
          <div style={V.pendingStep}><span style={V.stepDone}><Ico e="✓" /></span> Proof of residence uploaded</div>
          <div style={V.pendingStep}><span style={V.stepPending}>⏳</span> Admin review in progress</div>
        </div>
      </div>
    </div>
  );

  if (status === "rejected") return (
    <div style={V.page}>
      <div style={V.rejectedCard}>
        <div style={{ fontSize: "52px", marginBottom: "16px" }}><Ico e="❌" /></div>
        <h2 style={V.rejectedTitle}>Verification Rejected</h2>
        {note && <div style={V.rejectionNote}><p style={{ margin: "0 0 4px", fontWeight: 700, color: "#dc2626" }}>Reason:</p><p style={{ margin: 0, color: "#374151" }}>{note}</p></div>}
        <p style={V.pendingSub}>Please retake your photos and resubmit.</p>
        <button style={V.retryBtn} onClick={() => { setStatus("unverified"); setStep(1); setIdPhoto(null); setPorPhoto(null); }}><Ico e="🔄" /> Resubmit Documents</button>
      </div>
    </div>
  );

  return (
    <div style={V.page}>
      {/* Progress */}
      <div style={V.progressRow} className="verify-progress-row">
        {["Intro", "National ID", "Proof of Residence", "Done"].map((label, i) => {
          const n = i + 1;
          return (
            <div key={label} style={V.progressItem}>
              <div style={{ ...V.progressCircle, ...(step > n ? V.progressDone : step === n ? V.progressActive : {}) }}>
                {step > n ? <Ico e="✓" /> : n}
              </div>
              <span className="verify-progress-label" style={{ ...V.progressLabel, ...(step === n ? { color: "#0f766e" } : {}) }}>{label}</span>
              {i < 3 && <div style={{ ...V.progressLine, ...(step > n ? V.progressLineDone : {}) }} />}
            </div>
          );
        })}
      </div>

      {step === 1 && (
        <div style={V.card}>
          <div style={V.introIcon}><Ico e="🛡" /></div>
          <h2 style={V.cardTitle}>Identity Verification Required</h2>
          <p style={V.cardSub}>To protect students and maintain trust, all landlords must verify their identity before listing properties. Takes about 2 minutes.</p>
          <div style={V.requirementList}>
            <div style={V.requirement}><div style={V.reqIcon}><Ico e="🪪" /></div><div><p style={V.reqTitle}>National ID</p><p style={V.reqSub}>Your Zimbabwe National ID card — visible, well-lit, no blur</p></div></div>
            <div style={V.requirement}><div style={V.reqIcon}><Ico e="📄" /></div><div><p style={V.reqTitle}>Proof of Residence</p><p style={V.reqSub}>ZESA bill, water bill, or title deed — name and address must be visible</p></div></div>
          </div>
          <div style={V.warningBox}>
            <span style={{ fontSize: "20px" }}><Ico e="📸" /></span>
            <p style={{ margin: 0, fontSize: "14px", color: "#92400e" }}><strong>Camera only</strong> — live photos required. No uploads from storage.</p>
          </div>
          <button style={V.primaryBtn} onClick={() => setStep(2)}>Start Verification →</button>
        </div>
      )}

      {step === 2 && (
        <div style={V.card}>
          <h2 style={V.cardTitle}><Ico e="📷" /> Take a Photo of Your National ID</h2>
          <p style={V.cardSub}>Place your National ID on a flat surface in good lighting. All text must be clearly visible.</p>
          <CameraCapture
            label="National ID" icon={<Ico e="🪪" />} photo={idPhoto}
            onCapture={(blob, url) => { setIdFile(blob); setIdPhoto(url); }}
            onRetake={() => { setIdFile(null); setIdPhoto(null); }}
            tips={["Lay ID flat on a dark surface", "Ensure all text is readable", "Avoid glare and shadows", "Include all 4 corners"]}
          />
          {error && <div style={V.errorBox}><Ico e="⚠" /> {error}</div>}
          <div style={V.btnRow}>
            <button style={V.backBtn} onClick={() => setStep(1)}>← Back</button>
            <button style={{ ...V.primaryBtn, flex: 1, ...(idPhoto ? {} : V.disabledBtn) }} disabled={!idPhoto} onClick={() => { setError(""); setStep(3); }}>Continue →</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={V.card}>
          <h2 style={V.cardTitle}><Ico e="📷" /> Take a Photo of Proof of Residence</h2>
          <p style={V.cardSub}>Use a ZESA bill, water bill, or title deed. Your <strong>full name and address</strong> must match your National ID.</p>
          <CameraCapture
            label="Proof of Residence" icon={<Ico e="📄" />} photo={porPhoto}
            onCapture={(blob, url) => { setPorFile(blob); setPorPhoto(url); }}
            onRetake={() => { setPorFile(null); setPorPhoto(null); }}
            tips={["Full document must be visible", "Name and address must be readable", "Accepted: ZESA, water bill, title deed", "Must be issued within 3 months"]}
          />
          {error && <div style={V.errorBox}><Ico e="⚠" /> {error}</div>}
          <div style={V.btnRow}>
            <button style={V.backBtn} onClick={() => setStep(2)}>← Back</button>
            <button style={{ ...V.primaryBtn, flex: 1, ...(porPhoto && !uploading ? {} : V.disabledBtn) }} disabled={!porPhoto || uploading} onClick={handleSubmit}>
              {uploading ? "Uploading…" : "Submit for Review "}
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={V.card}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "56px", marginBottom: "16px" }}><Ico e="🎉" /></div>
            <h2 style={V.cardTitle}>Documents Submitted!</h2>
            <p style={V.cardSub}>Your documents have been sent for review. You'll be able to list properties once verified — usually within 24 hours.</p>
            <div style={V.pendingSteps}>
              <div style={V.pendingStep}><span style={V.stepDone}><Ico e="✓" /></span> National ID photo taken</div>
              <div style={V.pendingStep}><span style={V.stepDone}><Ico e="✓" /></span> Proof of residence photo taken</div>
              <div style={V.pendingStep}><span style={V.stepPending}>⏳</span> Awaiting admin review</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── STYLES ─── */
const V = {
  page:       { padding: "clamp(16px, 4vw, 28px) clamp(16px, 4vw, 32px)", display: "flex", flexDirection: "column", gap: "20px", maxWidth: "680px", margin: "0 auto", width: "100%" },
  centered:   { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "300px", gap: "16px" },
  spinner:    { width: "32px", height: "32px", border: "3px solid #e6f4f1", borderTop: "3px solid #0f766e", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
  progressRow: { display: "flex", alignItems: "center" },
  progressItem: { display: "flex", alignItems: "center", gap: "6px", flex: 1, minWidth: 0 },
  progressCircle: { width: "28px", height: "28px", borderRadius: "50%", background: "#e5e7eb", color: "#9ca3af", fontSize: "12px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  progressActive: { background: "#0f766e", color: "white" },
  progressDone:   { background: "#0f766e", color: "white" },
  progressLabel:  { fontSize: "11px", color: "#9ca3af", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  progressLine:   { flex: 1, height: "2px", background: "#e5e7eb", margin: "0 4px", minWidth: "8px" },
  progressLineDone: { background: "#0f766e" },
  card:         { background: "white", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "clamp(20px, 4vw, 32px)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" },
  cardTitle:    { fontSize: "clamp(16px, 3vw, 20px)", fontWeight: 900, color: "#111827", margin: "0 0 8px" },
  cardSub:      { fontSize: "14px", color: "#6b7280", lineHeight: 1.6, margin: "0 0 20px" },
  introIcon:    { fontSize: "44px", marginBottom: "12px" },
  requirementList: { display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" },
  requirement:  { display: "flex", alignItems: "flex-start", gap: "12px", padding: "14px", background: "#f7f9f8", borderRadius: "12px", border: "1px solid #e6f4f1" },
  reqIcon:      { fontSize: "24px", flexShrink: 0 },
  reqTitle:     { margin: "0 0 4px", fontWeight: 700, fontSize: "14px", color: "#111827" },
  reqSub:       { margin: 0, fontSize: "12px", color: "#6b7280" },
  warningBox:   { display: "flex", alignItems: "flex-start", gap: "10px", background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "12px", padding: "12px 14px", marginBottom: "20px" },
  primaryBtn:   { width: "100%", padding: "13px", borderRadius: "12px", border: "none", background: "#0f766e", color: "white", fontWeight: 800, fontSize: "15px", cursor: "pointer" },
  disabledBtn:  { background: "#d1d5db", cursor: "not-allowed" },
  backBtn:      { padding: "12px 18px", borderRadius: "12px", border: "1.5px solid #e5e7eb", background: "white", color: "#374151", fontWeight: 700, fontSize: "14px", cursor: "pointer" },
  btnRow:       { display: "flex", gap: "10px", marginTop: "20px" },
  errorBox:     { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "12px 14px", color: "#dc2626", fontSize: "13px", margin: "12px 0" },
  retryBtn:     { padding: "11px 22px", borderRadius: "12px", border: "none", background: "#0f766e", color: "white", fontWeight: 700, fontSize: "14px", cursor: "pointer", marginTop: "16px" },
  successCard:  { background: "white", borderRadius: "16px", border: "1px solid #bbf7d0", padding: "clamp(28px, 6vw, 48px) clamp(20px, 4vw, 32px)", textAlign: "center" },
  successBadge: { fontSize: "52px", marginBottom: "14px" },
  successTitle: { fontSize: "clamp(18px, 4vw, 24px)", fontWeight: 900, color: "#111827", margin: "0 0 10px" },
  successSub:   { fontSize: "14px", color: "#6b7280", lineHeight: 1.6, margin: "0 0 20px" },
  verifiedPill: { display: "inline-block", background: "#dcfce7", color: "#16a34a", padding: "10px 22px", borderRadius: "100px", fontWeight: 800, fontSize: "14px" },
  pendingCard:  { background: "white", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "clamp(28px, 6vw, 48px) clamp(20px, 4vw, 32px)", textAlign: "center" },
  pendingTitle: { fontSize: "clamp(16px, 3vw, 22px)", fontWeight: 900, color: "#111827", margin: "0 0 10px" },
  pendingSub:   { fontSize: "14px", color: "#6b7280", lineHeight: 1.6, margin: "0 0 24px" },
  pendingSteps: { display: "flex", flexDirection: "column", gap: "12px", textAlign: "left", maxWidth: "320px", margin: "0 auto" },
  pendingStep:  { display: "flex", alignItems: "center", gap: "12px", fontSize: "14px", color: "#374151" },
  stepDone:     { width: "24px", height: "24px", borderRadius: "50%", background: "#dcfce7", color: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 800, flexShrink: 0 },
  stepPending:  { width: "24px", height: "24px", borderRadius: "50%", background: "#fef3c7", color: "#d97706", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: 0 },
  rejectedCard: { background: "white", borderRadius: "16px", border: "1.5px solid #fecaca", padding: "clamp(28px, 6vw, 48px) clamp(20px, 4vw, 32px)", textAlign: "center" },
  rejectedTitle:{ fontSize: "clamp(16px, 3vw, 22px)", fontWeight: 900, color: "#dc2626", margin: "0 0 10px" },
  rejectionNote:{ background: "#fef2f2", borderRadius: "12px", padding: "14px", margin: "0 0 14px", textAlign: "left" },
};
