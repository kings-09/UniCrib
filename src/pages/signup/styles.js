

/* ── styles ── */
export const S = {
  page: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif", flexWrap: "wrap" },

  /* left */
  leftPanel: {
    width: "400px",
    maxWidth: "400px",
    minWidth: "300px",
    background: "#134e4a",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "48px 32px 0",
    position: "relative",
    overflow: "hidden",
    boxSizing: "border-box",
    flex: "1 1 360px",
  },
  leftContent: { position: "relative", zIndex: 2 },
  leftLogo: { fontSize: "22px", fontWeight: 900, color: "white", marginBottom: "40px" },
  leftHeading: { fontSize: "30px", fontWeight: 900, color: "white", lineHeight: 1.25, marginBottom: "12px" },
  leftSub: { fontSize: "15px", color: "rgba(255,255,255,0.7)", marginBottom: "36px" },
  leftBullets: { display: "flex", flexDirection: "column", gap: "14px" },
  leftBullet: { display: "flex", alignItems: "center", gap: "12px", color: "rgba(255,255,255,0.9)", fontSize: "15px" },
  leftBulletDot: { width: "22px", height: "22px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: 0 },
  leftImg: { height: "220px", background: `url(https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80) center/cover`, borderRadius: "16px 16px 0 0", marginTop: "32px", opacity: 0.55 },

  /* right */
  rightPanel: {
    flex: "1 1 420px",
    minWidth: 0,
    overflowY: "auto",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "48px 20px",
    background: "#faf9ff",
    boxSizing: "border-box",
  },
  formWrap: { width: "100%", maxWidth: "520px" },

  /* progress */
  progressRow: {
    display: "flex",
    alignItems: "center",
    marginBottom: "36px",
    flexWrap: "wrap",
    gap: "8px",
  },
  progressItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flex: "1 1 100px",
    minWidth: "100px",
  },
  progressCircle: { width: "30px", height: "30px", borderRadius: "50%", background: "#e5e7eb", color: "#9ca3af", fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  progressActive: { background: "#0f766e", color: "white" },
  progressDone: { background: "#0f766e", color: "white" },
  progressLabel: { fontSize: "12px", color: "#9ca3af", fontWeight: 600, whiteSpace: "nowrap" },
  progressLabelActive: { color: "#0f766e" },
  progressLine: { flex: 1, height: "2px", background: "#e5e7eb", margin: "0 4px" },
  progressLineDone: { background: "#0f766e" },

  /* form header */
  formHeader: { marginBottom: "28px" },
  formTitle: { fontSize: "26px", fontWeight: 900, color: "#111827", margin: "0 0 4px", letterSpacing: "-0.5px" },
  formSub: { fontSize: "14px", color: "#9ca3af", margin: 0 },

  /* fields */
  fields: { display: "flex", flexDirection: "column", gap: "18px", marginBottom: "24px" },
  label: { fontSize: "13px", fontWeight: 700, color: "#374151" },
  input: { padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none", background: "white", color: "#111827", width: "100%", boxSizing: "border-box", fontFamily: "inherit" },

  row2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "14px",
  },
  row3: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "12px",
  },

  /* password */
  pwWrap: { position: "relative" },
  eyeBtn: { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "16px" },

  /* role toggle */
  roleRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  roleBtn: { padding: "14px", borderRadius: "12px", border: "2px solid #e5e7eb", background: "white", cursor: "pointer", fontSize: "15px", fontWeight: 700, color: "#6b7280", transition: "all 0.15s" },
  roleBtnActive: { border: "2px solid #0f766e", color: "#0f766e", background: "#f4faf8" },

  /* lifestyle prefs */
  prefHeading: { fontSize: "14px", fontWeight: 800, color: "#374151", margin: "4px 0 0" },
  prefNote: { fontWeight: 500, color: "#9ca3af", fontSize: "12px" },

  /* toggles */
  toggleRow: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  toggleBtn: { display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", borderRadius: "10px", border: "1.5px solid #e5e7eb", background: "white", cursor: "pointer" },
  toggleBtnOn: { border: "1.5px solid #e6f4f1", background: "#f4faf8" },
  toggleThumb: { width: "32px", height: "18px", borderRadius: "9px", background: "#d1d5db", position: "relative", transition: "background 0.2s", flexShrink: 0 },
  toggleThumbOn: { background: "#0f766e" },

  /* error */
  errorBox: { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "12px 16px", color: "#dc2626", fontSize: "14px", marginBottom: "16px" },

  /* buttons */
  btnRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  backBtn: { padding: "13px 20px", borderRadius: "12px", border: "1.5px solid #e5e7eb", background: "white", color: "#374151", fontWeight: 700, fontSize: "15px", cursor: "pointer" },
  nextBtn: { flex: 1, padding: "13px", borderRadius: "12px", border: "none", background: "#0f766e", color: "white", fontWeight: 800, fontSize: "15px", cursor: "pointer" },
  nextBtnLoading: { opacity: 0.6, cursor: "not-allowed" },

  loginPrompt: { textAlign: "center", fontSize: "14px", color: "#6b7280" },
  loginLink: { color: "#0f766e", fontWeight: 700, textDecoration: "none" },
};
