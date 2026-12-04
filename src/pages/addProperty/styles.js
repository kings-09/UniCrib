

/* ── Styles ── */
export const PURPLE = "#0f766e";
export const DARK   = "#1a1a2e";

export const S = {
  page: {
    minHeight: "100vh",
    background: "#f4f3fb",
    fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
  },

  /* top bar */
  topBar: {
    background: "white",
    borderBottom: "1px solid #e5e7eb",
    padding: "0 20px",
    height: "58px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
  },
  backLink: {
    background: "none", border: "none",
    color: PURPLE, fontWeight: 700, fontSize: "14px",
    cursor: "pointer", display: "flex", alignItems: "center", gap: "6px",
    padding: "6px 10px", borderRadius: "8px",
    transition: "background 0.15s",
  },
  backArrow: { fontSize: "16px" },
  topBarLogo: { fontSize: "18px", fontWeight: 900, color: DARK },
  topBarRight: { minWidth: "80px", display: "flex", justifyContent: "flex-end" },
  stepCounter: {
    background: "#e6f4f1", color: PURPLE,
    padding: "4px 12px", borderRadius: "20px",
    fontSize: "12px", fontWeight: 800,
  },

  /* progress */
  progressTrack: {
    height: "3px", background: "#e5e7eb", position: "relative",
  },
  progressFill: {
    height: "100%",
    background: `${PURPLE}`,
    transition: "width 0.4s ease",
  },

  /* layout */
  layout: {
    display: "flex",
    flexWrap: "wrap",
    flex: 1,
    maxWidth: "1060px",
    margin: "0 auto",
    width: "100%",
    padding: "28px 16px",
    gap: "24px",
    alignItems: "flex-start",
    boxSizing: "border-box",
  },

  /* sidebar */
  sidebar: {
    flex: "0 0 240px",
    width: "240px",
    position: "sticky",
    top: "80px",
  },
  sidebarInner: {
    background: "white",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
    border: "1px solid #f0eeff",
  },
  sidebarHeading: {
    margin: "0 0 20px",
    fontSize: "11px",
    fontWeight: 800,
    color: "#9ca3af",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  stepItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "18px",
    position: "relative",
  },
  stepDot: {
    width: "26px", height: "26px",
    borderRadius: "50%",
    background: "#f3f4f6",
    color: "#9ca3af",
    fontSize: "11px", fontWeight: 800,
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0,
    border: "2px solid #e5e7eb",
  },
  stepDotActive: {
    background: `${PURPLE}`,
    color: "white",
    border: `2px solid ${PURPLE}`,
    boxShadow: `0 0 0 3px rgba(108,43,217,0.15)`,
  },
  stepDotDone: {
    background: "#f0fdf4",
    color: "#16a34a",
    border: "2px solid #bbf7d0",
  },
  stepName: {
    margin: "0 0 2px",
    fontSize: "13px", fontWeight: 700,
    color: "#9ca3af",
  },
  stepHint: {
    margin: 0,
    fontSize: "11px", color: "#8cc5bb",
  },
  stepConnector: {
    position: "absolute",
    left: "12px", top: "30px",
    width: "2px", height: "14px",
    background: "#f3f4f6",
  },
  tipBox: {
    marginTop: "8px",
    background: "#f4faf8",
    border: "1px solid #e6f4f1",
    borderRadius: "12px",
    padding: "14px",
  },
  tipHead: {
    margin: "0 0 10px",
    fontSize: "12px", fontWeight: 800,
    color: PURPLE,
  },
  tipItem: {
    margin: "0 0 6px",
    fontSize: "12px", color: "#6b7280",
  },

  /* main */
  main: {
    flex: "1 1 480px",
    minWidth: 0,
  },

  /* card */
  card: {
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
    overflow: "hidden",
    border: "1px solid #f0eeff",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "24px 24px 0",
    flexWrap: "wrap",
    gap: "10px",
  },
  cardTitle: {
    margin: "0 0 4px",
    fontSize: "22px", fontWeight: 900, color: DARK,
    letterSpacing: "-0.3px",
  },
  cardSub: {
    margin: 0,
    fontSize: "13px", color: "#9ca3af",
  },
  stepPill: {
    background: "#e6f4f1",
    color: PURPLE,
    padding: "5px 14px", borderRadius: "20px",
    fontSize: "12px", fontWeight: 800,
    whiteSpace: "nowrap",
  },

  /* fields */
  fields: {
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },
  label: {
    fontSize: "13px", fontWeight: 700,
    color: "#374151",
  },
  input: {
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1.5px solid #e5e7eb",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "inherit",
    color: DARK,
    outline: "none",
    transition: "border-color 0.15s",
  },
  row2: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "14px",
  },
  currencySymbol: {
    position: "absolute",
    left: "12px", top: "50%",
    transform: "translateY(-50%)",
    color: "#9ca3af", fontWeight: 700,
    pointerEvents: "none",
  },
  charHint: {
    margin: "4px 0 0",
    fontSize: "12px", color: "#f59e0b",
    fontWeight: 600,
  },

  /* type chips */
  typeGrid: {
    display: "flex", flexWrap: "wrap", gap: "8px",
  },
  typeChip: {
    padding: "8px 14px",
    borderRadius: "20px",
    border: "1.5px solid #e5e7eb",
    background: "white",
    fontSize: "13px", fontWeight: 600,
    cursor: "pointer", color: "#374151",
    transition: "all 0.15s",
  },
  typeChipActive: {
    border: `1.5px solid ${PURPLE}`,
    background: "#f4faf8",
    color: PURPLE,
  },

  /* amenities */
  amenitiesHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  amenitiesIntro: {
    margin: 0,
    fontSize: "14px", color: "#6b7280",
  },
  amenityCount: {
    background: "#e6f4f1", color: PURPLE,
    padding: "3px 10px", borderRadius: "20px",
    fontSize: "12px", fontWeight: 800,
  },
  amenitiesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
    gap: "10px",
  },
  amenityBtn: {
    display: "flex", flexDirection: "column",
    alignItems: "center", gap: "6px",
    padding: "14px 8px",
    borderRadius: "12px",
    border: "1.5px solid #e5e7eb",
    background: "white",
    cursor: "pointer",
    position: "relative",
    transition: "all 0.15s",
  },
  amenityBtnOn: {
    border: `1.5px solid ${PURPLE}`,
    background: "#f4faf8",
    boxShadow: `0 0 0 3px rgba(108,43,217,0.08)`,
  },
  amenityIcon: { fontSize: "22px" },
  amenityLabel: {
    fontSize: "12px", fontWeight: 600,
    color: "#6b7280", textAlign: "center",
  },
  amenityTick: {
    position: "absolute", top: "6px", right: "8px",
    fontSize: "10px", fontWeight: 900,
    color: PURPLE,
  },
  amenityWarning: {
    background: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: "10px",
    padding: "10px 14px",
    fontSize: "13px", color: "#92400e", fontWeight: 600,
  },

  /* location */
  addressRow: {
    display: "flex", flexWrap: "wrap", gap: "10px",
  },
  findBtn: {
    padding: "11px 18px",
    borderRadius: "10px", border: "none",
    background: `${PURPLE}`,
    color: "white", fontWeight: 700,
    cursor: "pointer", fontSize: "14px",
    whiteSpace: "nowrap",
  },
  mapHint: {
    margin: "4px 0 0",
    fontSize: "12px", color: "#9ca3af",
  },
  mapWrap: {
    borderRadius: "14px",
    overflow: "hidden",
    border: "1.5px solid #e5e7eb",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },
  pinConfirm: {
    display: "flex", alignItems: "center", gap: "12px",
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "14px",
  },
  pinMissing: {
    background: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "13px", color: "#92400e", fontWeight: 600,
    display: "flex", alignItems: "center", gap: "8px",
  },

  /* photos */
  photosHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "12px",
  },
  photosIntro: {
    margin: "0 0 4px",
    fontSize: "14px", color: "#374151",
  },
  photosSub: {
    margin: 0,
    fontSize: "12px", color: "#9ca3af",
  },
  photoCounter: {
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "13px", fontWeight: 800,
    flexShrink: 0,
  },
  photoCounterGood: { background: "#f0fdf4", color: "#16a34a" },
  photoCounterBad:  { background: "#fef2f2", color: "#dc2626" },
  uploadZone: {
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    gap: "8px",
    border: `2px dashed ${PURPLE}`,
    borderRadius: "14px",
    padding: "32px 20px",
    cursor: "pointer",
    background: "#f4faf8",
    transition: "background 0.15s",
  },
  uploadZoneSmall: {
    padding: "16px",
  },
  uploadLabel: {
    fontWeight: 700, fontSize: "15px", color: DARK,
  },
  uploadSub: {
    fontSize: "12px", color: "#9ca3af",
  },
  previewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
    gap: "10px",
  },
  previewItem: {
    position: "relative",
    borderRadius: "10px",
    overflow: "hidden",
    aspectRatio: "1",
    border: "1.5px solid #e5e7eb",
  },
  previewImg: {
    width: "100%", height: "100%",
    objectFit: "cover", display: "block",
  },
  removeBtn: {
    position: "absolute", top: "5px", right: "5px",
    background: "rgba(0,0,0,0.65)",
    border: "none", borderRadius: "50%",
    width: "22px", height: "22px",
    color: "white", fontSize: "10px",
    cursor: "pointer", fontWeight: 900,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  coverBadge: {
    position: "absolute", bottom: "5px", left: "5px",
    background: PURPLE, color: "white",
    fontSize: "10px", fontWeight: 800,
    padding: "2px 8px", borderRadius: "20px",
  },
  photoWarning: {
    background: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: "10px",
    padding: "10px 14px",
    fontSize: "13px", color: "#92400e", fontWeight: 600,
  },

  /* error */
  errorBox: {
    margin: "0 24px 16px",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#dc2626", fontSize: "14px",
    display: "flex", gap: "8px", alignItems: "center",
  },

  /* buttons */
  btnRow: {
    display: "flex", flexWrap: "wrap", gap: "10px",
    padding: "0 24px 24px",
  },
  backBtn: {
    padding: "13px 20px",
    borderRadius: "12px",
    border: "1.5px solid #e5e7eb",
    background: "white",
    fontWeight: 700, fontSize: "14px",
    cursor: "pointer", color: "#374151",
  },
  nextBtn: {
    flex: 1,
    padding: "13px",
    borderRadius: "12px",
    border: "none",
    background: `${PURPLE}`,
    color: "white",
    fontWeight: 800, fontSize: "15px",
    cursor: "pointer",
    boxShadow: `0 4px 14px rgba(108,43,217,0.3)`,
  },
  nextBtnLoading: {
    opacity: 0.6, cursor: "not-allowed",
  },

  /* success */
  successPage: {
    minHeight: "100vh",
    background: "#f4faf8",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif", padding: "24px",
    boxSizing: "border-box",
  },
  successCard: {
    background: "white", borderRadius: "24px",
    boxShadow: "0 8px 40px rgba(108,43,217,0.12)",
    padding: "40px 32px",
    maxWidth: "460px", width: "100%",
    textAlign: "center",
    display: "flex", flexDirection: "column", alignItems: "center", gap: "16px",
  },
  successIcon: {
    width: "72px", height: "72px",
    borderRadius: "50%",
    background: "#e6f4f1",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "36px",
  },
  successTitle: {
    margin: 0, fontSize: "26px",
    fontWeight: 900, color: DARK,
  },
  successSub: {
    margin: 0, fontSize: "15px",
    color: "#6b7280", lineHeight: 1.6,
  },
  successChecks: {
    display: "flex", flexDirection: "column",
    gap: "10px", width: "100%",
  },
  successCheck: {
    display: "flex", alignItems: "center", gap: "12px",
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: "10px",
    padding: "12px 16px",
  },
  successCheckIcon: {
    width: "22px", height: "22px",
    borderRadius: "50%",
    background: "#16a34a",
    color: "white",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "11px", fontWeight: 900,
    flexShrink: 0,
  },
  successBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: `${PURPLE}`,
    color: "white",
    fontWeight: 800, fontSize: "15px",
    cursor: "pointer",
    boxShadow: `0 4px 14px rgba(108,43,217,0.3)`,
  },
};
