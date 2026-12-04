

export const S = {
  page: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
    flexWrap: "wrap",
  },

  /* ── Left panel ── */
  leftPanel: {
    width: "100%",
    maxWidth: "420px",
    minWidth: "300px",
    background: "#134e4a",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "48px 32px 0",
    overflow: "hidden",
    position: "relative",
    boxSizing: "border-box",
    flex: "1 1 360px",
  },

  leftContent: {
    position: "relative",
    zIndex: 2,
  },

  leftLogo: {
    fontSize: "22px",
    fontWeight: 900,
    color: "white",
    marginBottom: "48px",
  },

  leftHeading: {
    fontSize: "34px",
    fontWeight: 900,
    color: "white",
    lineHeight: 1.2,
    margin: "0 0 14px",
    letterSpacing: "-0.5px",
  },

  leftSub: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.72)",
    lineHeight: 1.7,
    margin: "0 0 48px",
  },

  testimonial: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: "16px",
    padding: "24px",
  },

  testimonialText: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.9)",
    lineHeight: 1.7,
    margin: "0 0 20px",
    fontStyle: "italic",
  },

  testimonialAuthor: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },

  testimonialAvatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.25)",
    color: "white",
    fontSize: "13px",
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  testimonialName: {
    margin: 0,
    fontSize: "14px",
    fontWeight: 700,
    color: "white",
  },

  testimonialRole: {
    margin: 0,
    fontSize: "12px",
    color: "rgba(255,255,255,0.6)",
  },

  leftImg: {
    height: "200px",
    background:
      "url(https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80) center/cover",
    borderRadius: "16px 16px 0 0",
    marginTop: "40px",
    opacity: 0.5,
  },

  /* ── Right panel ── */
  rightPanel: {
    flex: "1 1 420px",
    minWidth: 0,
    background: "#faf9ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "48px 20px",
    overflowY: "auto",
    boxSizing: "border-box",
  },

  formWrap: {
    width: "100%",
    maxWidth: "440px",
  },

  formHeader: {
    marginBottom: "28px",
  },

  formTitle: {
    fontSize: "28px",
    fontWeight: 900,
    color: "#111827",
    margin: "0 0 8px",
    letterSpacing: "-0.5px",
  },

  formSub: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
    lineHeight: 1.5,
  },

  inlineLink: {
    color: "#0f766e",
    fontWeight: 700,
    textDecoration: "none",
  },

  /* banners */
  successBox: {
    background: "#f0fdf4",
    border: "1px solid #bbf7d0",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#16a34a",
    fontSize: "14px",
    marginBottom: "20px",
  },

  errorBox: {
    background: "#fef2f2",
    border: "1px solid #fecaca",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#dc2626",
    fontSize: "14px",
    marginBottom: "20px",
  },

  /* fields */
  fields: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    marginBottom: "24px",
  },

  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "13px",
    fontWeight: 700,
    color: "#374151",
  },

  labelRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
  },

  forgotBtn: {
    background: "none",
    border: "none",
    color: "#0f766e",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    padding: 0,
  },

  input: {
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1.5px solid #e5e7eb",
    fontSize: "14px",
    outline: "none",
    background: "white",
    color: "#111827",
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },

  pwWrap: {
    position: "relative",
  },

  eyeBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    padding: 0,
  },

  /* login button */
  loginBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "#0f766e",
    color: "white",
    fontWeight: 800,
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "24px",
  },

  loginBtnLoading: {
    opacity: 0.65,
    cursor: "not-allowed",
  },

  spinnerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },

  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255,255,255,0.4)",
    borderTop: "2px solid white",
    borderRadius: "50%",
    display: "inline-block",
    animation: "spin 0.7s linear infinite",
  },

  /* divider */
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  },

  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#e5e7eb",
  },

  dividerText: {
    fontSize: "13px",
    color: "#9ca3af",
    whiteSpace: "nowrap",
  },

  /* signup cta button */
  signupBtn: {
    width: "100%",
    padding: "13px",
    borderRadius: "12px",
    border: "1.5px solid #e5e7eb",
    background: "white",
    color: "#374151",
    fontWeight: 700,
    fontSize: "15px",
    cursor: "pointer",
  },
};
