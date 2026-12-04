import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import Ico from "../../components/Ico";

/* ─── VERIFICATION REVIEW (Admin) ─── */
export function VerificationReview() {
  const [pending,   setPending]   = useState([]);
  const [verified,  setVerified]  = useState([]);
  const [rejected,  setRejected]  = useState([]);
  const [selected,  setSelected]  = useState(null);
  const [note,      setNote]      = useState("");
  const [loading,   setLoading]   = useState(false);
  const [activeTab, setActiveTab] = useState("pending");

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    const { data: pend} = await supabase
      .from("landlord_verifications")
      .select("*")
      .eq("status", "pending");

    const { data: ver } = await supabase
      .from("landlord_verifications")
      .select("*")
      .eq("status", "approved");

    const { data: rej } = await supabase
      .from("landlord_verifications")
      .select("*")
      .eq("status", "rejected");


    // Enrich each record with profile info + fresh signed URLs
    const freshen = async (list) => Promise.all((list || []).map(async (l) => {
      // Get profile info
      const { data: profile } = await supabase
        .from("user_profiles")
        .select("full_name, phone, landlord_company, landlord_area")
        .eq("id", l.user_id)
        .single();

      // Generate fresh signed URLs
      const sign = async (path) => {
        if (!path) return null;
        const cleanPath = path.startsWith("http")
          ? decodeURIComponent(path.split("/verification-docs/")[1]?.split("?")[0] || "")
          : path;
        if (!cleanPath) return null;
        const { data } = await supabase.storage
          .from("verification-docs")
          .createSignedUrl(cleanPath, 7200);
        return data?.signedUrl || null;
      };

      return {
        ...l,
        full_name:             profile?.full_name,
        phone:                 profile?.phone,
        landlord_company:      profile?.landlord_company,
        landlord_area:         profile?.landlord_area,
        national_id_url:       await sign(l.id_front_url),
        proof_of_residence_url: await sign(l.id_back_url),
        verification_status:   l.status,
      };
    }));

    setPending(await freshen(pend));
    setVerified(await freshen(ver));
    setRejected(await freshen(rej));
  };

  const handleVerify = async (id) => {
    setLoading(true);
    // Update verifications table
    await supabase.from("landlord_verifications")
      .update({ status: "approved", reviewed_at: new Date().toISOString() })
      .eq("id", id);
    // Keep user_profiles in sync
    const item = pending.find(p => p.id === id);
    if (item?.user_id) {
      await supabase.from("user_profiles")
        .update({ verification_status: "verified", verified_at: new Date().toISOString() })
        .eq("id", item.user_id);
    }
    await fetchAll(); setSelected(null); setLoading(false);
  };

  const handleReject = async (id) => {
    if (!note.trim()) { alert("Please provide a rejection reason."); return; }
    setLoading(true);
    const item = pending.find(p => p.id === id);
    await supabase.from("landlord_verifications")
      .update({ status: "rejected", rejection_note: note.trim(), reviewed_at: new Date().toISOString() })
      .eq("id", id);
    if (item?.user_id) {
      await supabase.from("user_profiles")
        .update({ verification_status: "rejected", verification_note: note.trim() })
        .eq("id", item.user_id);
    }
    await fetchAll(); setSelected(null); setNote(""); setLoading(false);
  };

  const list = activeTab === "pending" ? pending : activeTab === "verified" ? verified : rejected;

  return (
    <div style={VR.wrap}>
      <div style={VR.tabs}>
        {[{ key: "pending", label: "⏳ Pending", count: pending.length }, { key: "verified", label: "Verified", count: verified.length }, { key: "rejected", label: "Rejected", count: rejected.length }].map(t => (
          <button key={t.key} style={{ ...VR.tab, ...(activeTab === t.key ? VR.tabActive : {}) }} onClick={() => { setActiveTab(t.key); setSelected(null); }}>
            {t.label} <span style={VR.tabCount}>{t.count}</span>
          </button>
        ))}
      </div>

      <div style={VR.layout} className="vr-layout">
        <div style={VR.list} className="vr-list">
          {list.length === 0 && <div style={VR.empty}><p style={{ fontSize: "36px", margin: "0 0 8px" }}>{activeTab === "pending" ? <Ico e="🎉" /> : <Ico e="📋" />}</p><p style={{ color: "#9ca3af" }}>No {activeTab} verifications.</p></div>}
          {list.map(l => (
            <div key={l.id} style={{ ...VR.listItem, ...(selected?.id === l.id ? VR.listItemActive : {}) }} onClick={() => { setSelected(l); setNote(""); }}>
              <div style={VR.listAvatar}>{l.full_name?.charAt(0)?.toUpperCase() || "?"}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={VR.listName}>{l.full_name || "No name"}</p>
                <p style={VR.listSub}>{l.phone || "No phone"}</p>
              </div>
                <span style={l.status === "approved" ? VR.badgeGreen : l.status === "rejected" ? VR.badgeRed : VR.badgeOrange}>
                  {l.status === "approved" ? "verified" : l.status}
                </span>
            </div>
          ))}
        </div>

        {selected ? (
          <div style={VR.reviewPanel}>
            <div style={VR.reviewHeader}>
              <h3 style={VR.reviewName}>{selected.full_name}</h3>
              <button style={VR.closeBtn} onClick={() => setSelected(null)}><Ico e="✕" /></button>
            </div>
            <div style={VR.infoGrid}>
              <InfoRow label="Phone"   value={selected.phone || "—"} />
              <InfoRow label="Company" value={selected.landlord_company || "—"} />
              <InfoRow label="Area"    value={selected.landlord_area || "—"} />
            </div>
            <div style={VR.docsSection}>
              <h4 style={VR.docsTitle}><Ico e="📋" /> Submitted Documents</h4>
              <div style={VR.docsGrid} className="admin-docs-grid">
                <DocViewer title="National ID" url={selected.national_id_url} hint="Check: name, ID number, photo visible" />
                <DocViewer title="Proof of Residence" url={selected.proof_of_residence_url} hint="Check: name matches ID, address visible, recent date" />
              </div>
              <div style={VR.matchCheck}>
                <p style={VR.matchCheckTitle}><Ico e="✅" /> What to verify:</p>
                <div style={VR.checkList}>
                  {["Full name on National ID matches proof of residence", "ID photo matches landlord's profile name", "Address on proof of residence is in Zimbabwe", "Documents are clear and unaltered", "Proof of residence is recent (within 3 months)"].map((t, i) => (
                    <div key={i} style={VR.checkRow}><span style={VR.checkBox}><Ico e="☐" /></span><span style={{ fontSize: "13px", color: "#374151" }}>{t}</span></div>
                  ))}
                </div>
              </div>
            </div>
            {selected.verification_status === "pending" && (
              <div style={VR.actions}>
                <div style={VR.noteWrap}>
                  <label style={VR.noteLabel}>Rejection reason (required if rejecting)</label>
                  <textarea style={VR.noteArea} placeholder="e.g. Name on ID does not match proof of residence…" value={note} onChange={e => setNote(e.target.value)} />
                </div>
                <div style={VR.actionBtns}>
                  <button style={{ ...VR.rejectBtn,  ...(loading ? { opacity: 0.6 } : {}) }} onClick={() => handleReject(selected.id)} disabled={loading}><Ico e="❌" /> Reject</button>
                  <button style={{ ...VR.approveBtn, ...(loading ? { opacity: 0.6 } : {}) }} onClick={() => handleVerify(selected.id)} disabled={loading}><Ico e="✅" /> Verify Landlord</button>
                </div>
              </div>
            )}
            {selected.verification_status === "verified"  && <div style={VR.alreadyVerified}><Ico e="✅" /> This landlord is verified.</div>}
            {selected.verification_status === "rejected"  && <div style={VR.alreadyRejected}><p style={{ margin: "0 0 4px", fontWeight: 700 }}>Rejection reason:</p><p style={{ margin: 0 }}>{selected.verification_note}</p></div>}
          </div>
        ) : (
          <div style={VR.emptyPanel}>
            <p style={{ fontSize: "40px", margin: "0 0 12px" }}><Ico e="👈" /></p>
            <p style={{ fontWeight: 700, color: "#374151" }}>Select a landlord to review</p>
            <p style={{ fontSize: "13px", color: "#9ca3af" }}>Compare their National ID with their proof of residence</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DocViewer({ title, url, hint }) {
  const [enlarged, setEnlarged] = useState(false);
  return (
    <div style={VR.docCard}>
      <p style={VR.docTitle}>{title}</p>
      {url ? (
        <>
          <div style={VR.docImgWrap} onClick={() => setEnlarged(true)}>
            <img src={url} alt={title} style={VR.docImg} />
            <div style={VR.docZoomHint}><Ico e="🔍" /> Tap to enlarge</div>
          </div>
          <p style={VR.docHint}>{hint}</p>
          {enlarged && (
            <div style={VR.lightbox} onClick={() => setEnlarged(false)}>
              <img src={url} alt={title} style={VR.lightboxImg} />
              <p style={VR.lightboxClose}>Tap anywhere to close</p>
            </div>
          )}
        </>
      ) : (
        <div style={VR.docMissing}><Ico e="⚠" /> Not uploaded</div>
      )}
    </div>
  );
}

export function InfoRow({ label, value }) {
  return <div style={VR.infoRow}><span style={VR.infoLabel}>{label}</span><span style={VR.infoValue}>{value}</span></div>;
}

export const VR = {
  wrap:        { display: "flex", flexDirection: "column" },
  tabs:        { display: "flex", borderBottom: "1px solid #e5e7eb", overflowX: "auto" },
  tab:         { padding: "11px 16px", border: "none", background: "transparent", cursor: "pointer", fontSize: "13px", color: "#6b7280", fontWeight: 600, borderBottom: "2px solid transparent", whiteSpace: "nowrap" },
  tabActive:   { color: "#0f766e", borderBottom: "2px solid #0f766e" },
  tabCount:    { background: "#f3f4f6", color: "#6b7280", borderRadius: "20px", padding: "1px 7px", fontSize: "11px", marginLeft: "5px" },
  layout:      { display: "flex", alignItems: "flex-start", minHeight: "400px" },
  list:        { width: "260px", minWidth: "220px", borderRight: "1px solid #e5e7eb", padding: "14px" },
  listItem:    { display: "flex", alignItems: "center", gap: "10px", padding: "10px", borderRadius: "10px", cursor: "pointer", marginBottom: "6px", border: "1px solid transparent" },
  listItemActive: { background: "#f4faf8", border: "1px solid #e6f4f1" },
  listAvatar:  { width: "38px", height: "38px", borderRadius: "50%", background: "#0f766e", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "15px", flexShrink: 0 },
  listName:    { margin: "0 0 2px", fontWeight: 700, fontSize: "13px", color: "#111827" },
  listSub:     { margin: 0, fontSize: "11px", color: "#9ca3af" },
  badgeGreen:  { background: "#dcfce7", color: "#16a34a", padding: "2px 7px", borderRadius: "20px", fontSize: "10px", fontWeight: 700, whiteSpace: "nowrap" },
  badgeRed:    { background: "#fee2e2", color: "#dc2626", padding: "2px 7px", borderRadius: "20px", fontSize: "10px", fontWeight: 700, whiteSpace: "nowrap" },
  badgeOrange: { background: "#fef3c7", color: "#d97706", padding: "2px 7px", borderRadius: "20px", fontSize: "10px", fontWeight: 700, whiteSpace: "nowrap" },
  reviewPanel: { flex: 1, padding: "18px 20px", overflowY: "auto", minWidth: 0 },
  reviewHeader:{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" },
  reviewName:  { margin: 0, fontSize: "17px", fontWeight: 800, color: "#111827" },
  closeBtn:    { background: "#f3f4f6", border: "none", width: "28px", height: "28px", borderRadius: "50%", cursor: "pointer" },
  infoGrid:    { display: "flex", flexDirection: "column", gap: "6px", background: "#f9fafb", borderRadius: "10px", padding: "12px", marginBottom: "16px" },
  infoRow:     { display: "flex", justifyContent: "space-between", gap: "8px" },
  infoLabel:   { fontSize: "11px", color: "#9ca3af", fontWeight: 600 },
  infoValue:   { fontSize: "12px", color: "#111827", fontWeight: 600, textAlign: "right" },
  docsSection: { marginBottom: "16px" },
  docsTitle:   { fontSize: "14px", fontWeight: 800, color: "#374151", margin: "0 0 12px" },
  docsGrid:    { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "14px" },
  docCard:     { background: "#f9fafb", borderRadius: "10px", border: "1px solid #e5e7eb", overflow: "hidden" },
  docTitle:    { margin: 0, padding: "8px 10px", fontSize: "12px", fontWeight: 700, color: "#374151", borderBottom: "1px solid #e5e7eb" },
  docImgWrap:  { position: "relative", cursor: "zoom-in" },
  docImg:      { width: "100%", display: "block", maxHeight: "160px", objectFit: "cover" },
  docZoomHint: { position: "absolute", bottom: "4px", right: "4px", background: "rgba(0,0,0,0.6)", color: "white", fontSize: "10px", padding: "2px 6px", borderRadius: "4px" },
  docHint:     { fontSize: "10px", color: "#9ca3af", padding: "6px 10px", margin: 0 },
  docMissing:  { padding: "24px", textAlign: "center", color: "#dc2626", fontWeight: 700, fontSize: "13px" },
  lightbox:    { position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 9999, cursor: "zoom-out", padding: "16px" },
  lightboxImg: { maxWidth: "100%", maxHeight: "85vh", borderRadius: "10px", objectFit: "contain" },
  lightboxClose: { color: "rgba(255,255,255,0.6)", fontSize: "12px", marginTop: "10px" },
  matchCheck:  { background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "12px 14px" },
  matchCheckTitle: { margin: "0 0 8px", fontSize: "12px", fontWeight: 800, color: "#16a34a" },
  checkList:   { display: "flex", flexDirection: "column", gap: "6px" },
  checkRow:    { display: "flex", alignItems: "flex-start", gap: "8px" },
  checkBox:    { fontSize: "14px", color: "#9ca3af", flexShrink: 0 },
  actions:     { borderTop: "1px solid #e5e7eb", paddingTop: "14px" },
  noteWrap:    { marginBottom: "12px" },
  noteLabel:   { fontSize: "12px", fontWeight: 700, color: "#374151", display: "block", marginBottom: "5px" },
  noteArea:    { width: "100%", minHeight: "70px", borderRadius: "9px", border: "1.5px solid #e5e7eb", padding: "9px", fontSize: "13px", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit" },
  actionBtns:  { display: "flex", gap: "8px" },
  rejectBtn:   { flex: 1, padding: "11px", borderRadius: "10px", border: "none", background: "#fee2e2", color: "#dc2626", fontWeight: 800, fontSize: "13px", cursor: "pointer" },
  approveBtn:  { flex: 2, padding: "11px", borderRadius: "10px", border: "none", background: "#15803d", color: "white", fontWeight: 800, fontSize: "13px", cursor: "pointer" },
  alreadyVerified: { background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "14px", color: "#16a34a", fontWeight: 700, textAlign: "center", fontSize: "14px" },
  alreadyRejected: { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "14px", color: "#dc2626", fontSize: "13px" },
  empty:       { textAlign: "center", padding: "32px 16px" },
  emptyPanel:  { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 20px", textAlign: "center" },
};
