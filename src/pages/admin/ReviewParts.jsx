import { sharedStyles as S } from "../../components/DashboardShared";
import Ico from "../../components/Ico";

export function Section({ title, children }) {
  return <div style={S.section}><h3 style={S.sectionTitle}>{title}</h3>{children}</div>;
}

export function Row({ label, value }) {
  return <div style={S.row}><span style={S.rowLabel}>{label}</span><span style={S.rowValue}>{value}</span></div>;
}

export function CheckItem({ label, ok, warn }) {
  const color = ok ? "#16a34a" : warn ? "#d97706" : "#dc2626";
  const icon  = ok ? <Ico e="✓" /> : warn ? "!" : <Ico e="✕" />;
  return (
    <div style={S.checkItem}>
      <span style={{ ...S.checkIcon, background: ok ? "#dcfce7" : warn ? "#fef3c7" : "#fee2e2", color }}>{icon}</span>
      <span style={{ fontSize: "14px", color: ok ? "#374151" : "#dc2626" }}>{label}</span>
    </div>
  );
}
