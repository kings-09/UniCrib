

export const S = {
  page: {
    minHeight: "100vh",
    background: "#f4faf8",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif", padding: "24px",
    boxSizing: "border-box",
  },
  centred: {
    display: "flex", flexDirection: "column",
    alignItems: "center", gap: "16px",
  },
  spinner: {
    width: "36px", height: "36px",
    border: "4px solid #e6f4f1", borderTop: "4px solid #0f766e",
    borderRadius: "50%", animation: "spin 0.8s linear infinite",
  },
  card: {
    background: "white", borderRadius: "24px",
    boxShadow: "0 8px 40px rgba(15,118,110,0.12)",
    padding: "clamp(20px,5vw,36px)",
    maxWidth: "440px", width: "100%",
    display: "flex", flexDirection: "column", gap: "16px",
  },
  header: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", marginBottom: "4px",
  },
  backBtn: {
    background: "none", border: "none",
    color: "#0f766e", fontWeight: 700, fontSize: "14px",
    cursor: "pointer", padding: "4px 0",
  },
  logo: { fontSize: "16px", fontWeight: 900, color: "#1a1a2e" },
  cardTitle: {
    margin: 0, fontSize: "22px", fontWeight: 900,
    color: "#1a1a2e", textAlign: "center",
  },
  cardSub: {
    margin: 0, fontSize: "14px", color: "#6b7280",
    textAlign: "center", lineHeight: 1.5,
  },

  summaryBox: {
    background: "#f4faf8",
    border: "1px solid #e6f4f1",
    borderRadius: "14px",
    padding: "16px",
    display: "flex", flexDirection: "column", gap: "8px",
  },
  summaryRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
  },
  summaryLabel: { fontSize: "13px", color: "#6b7280", fontWeight: 500 },
  summaryValue: { fontSize: "14px", fontWeight: 700, color: "#374151" },

  sectionLabel: {
    margin: 0, fontSize: "13px", fontWeight: 700, color: "#374151",
  },
  methodGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px",
  },
  methodBtn: {
    display: "flex", flexDirection: "column",
    alignItems: "center", gap: "8px",
    padding: "16px 12px",
    borderRadius: "14px",
    border: "2px solid",
    cursor: "pointer",
    transition: "all 0.15s",
  },
  methodLabel: {
    fontSize: "14px", fontWeight: 800,
  },

  fieldWrap: {
    display: "flex", flexDirection: "column", gap: "7px",
  },
  fieldLabel: {
    fontSize: "13px", fontWeight: 700, color: "#374151",
  },
  phoneWrap: {
    display: "flex", alignItems: "center",
    border: "1.5px solid #e5e7eb", borderRadius: "10px",
    overflow: "hidden",
  },
  phonePrefix: {
    padding: "11px 12px",
    background: "#f9fafb",
    borderRight: "1.5px solid #e5e7eb",
    fontSize: "14px", fontWeight: 700, color: "#374151",
    flexShrink: 0,
  },
  phoneInput: {
    flex: 1, padding: "11px 14px",
    border: "none", outline: "none",
    fontSize: "15px", fontFamily: "inherit",
    color: "#111827",
  },
  input: {
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1.5px solid #e5e7eb",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "inherit",
    color: "#111827",
    outline: "none",
  },

  errorBox: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "13px", color: "#dc2626", fontWeight: 600,
  },

  primaryBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "#0f766e",
    color: "white",
    fontWeight: 800, fontSize: "15px",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(15,118,110,0.3)",
  },
  disabledBtn: {
    opacity: 0.55, cursor: "not-allowed",
    boxShadow: "none",
  },
  ghostBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: "1.5px solid #e5e7eb",
    background: "white",
    color: "#374151",
    fontWeight: 700, fontSize: "14px",
    cursor: "pointer",
  },
  secureNote: {
    margin: 0, textAlign: "center",
    fontSize: "12px", color: "#9ca3af",
  },

  // Awaiting stage
  awaitingIcon: {
    fontSize: "52px", textAlign: "center",
    animation: "pulse 2s ease-in-out infinite",
  },
  instructionBox: {
    background: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: "12px",
    padding: "14px 16px",
  },
  instructionTitle: {
    margin: "0 0 6px",
    fontSize: "13px", fontWeight: 800, color: "#92400e",
  },
  instructionText: {
    margin: 0, fontSize: "13px", color: "#78350f", lineHeight: 1.6,
  },
  pollingRow: {
    display: "flex", alignItems: "center", gap: "10px",
    justifyContent: "center",
  },
  pollDot: {
    width: "10px", height: "10px",
    borderRadius: "50%",
    background: "#0f766e",
    animation: "pulse 1s ease-in-out infinite",
  },
  pollText: {
    fontSize: "13px", color: "#0f766e", fontWeight: 600,
  },
  timerBar: {
    height: "6px", background: "#f3f4f6",
    borderRadius: "3px", overflow: "hidden",
  },
  timerFill: {
    height: "100%", borderRadius: "3px",
    transition: "width 0.5s ease, background 0.5s ease",
  },
  timerHint: {
    margin: 0, fontSize: "12px",
    color: "#9ca3af", textAlign: "center",
  },

  // Success stage
  successIcon: { fontSize: "52px", textAlign: "center" },
  successDetails: {
    background: "#f9fafb",
    borderRadius: "12px",
    padding: "12px 16px",
  },
  successNote: {
    margin: 0, fontSize: "13px",
    color: "#6b7280", textAlign: "center", lineHeight: 1.6,
  },

  // Failed stage
  failIcon: { fontSize: "52px", textAlign: "center" },
};
