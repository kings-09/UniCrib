import Ico from "../../components/Ico";
import { S } from "./styles";
import { PW_RULES } from "./constants";

export function PasswordRequirements({ password }) {
  return (
    <div style={{
      marginTop: "8px",
      padding: "12px 14px",
      background: "#f9fafb",
      borderRadius: "10px",
      border: "1.5px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
    }}>
      <p style={{ margin: 0, fontSize: "11px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Password requirements</p>
      {PW_RULES.map(rule => {
        const ok = rule.test(password);
        return (
          <div key={rule.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "18px", height: "18px", borderRadius: "50%", flexShrink: 0,
              background: ok ? "#dcfce7" : "#f3f4f6",
              border: `1.5px solid ${ok ? "#16a34a" : "#d1d5db"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s",
            }}>
              {ok && <span style={{ fontSize: "10px", color: "#16a34a", fontWeight: 900 }}><Ico e="✓" /></span>}
            </div>
            <span style={{ fontSize: "13px", color: ok ? "#16a34a" : "#6b7280", fontWeight: ok ? 600 : 400, transition: "color 0.2s" }}>
              {rule.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={S.label}>{label}</label>
      {children}
    </div>
  );
}

export function Toggle({ label, value, onChange }) {
  return (
    <button type="button" onClick={() => onChange(v => !v)}
      style={{ ...S.toggleBtn, ...(value ? S.toggleBtnOn : {}) }}>
      <div style={{ ...S.toggleThumb, ...(value ? S.toggleThumbOn : {}) }} />
      <span style={{ fontSize: "13px", fontWeight: 600, color: value ? "#0f766e" : "#6b7280" }}>{label}</span>
    </button>
  );
}
