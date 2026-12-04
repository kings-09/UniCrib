import Ico from "../../components/Ico";
import { S } from "./styles";
import { Field, PasswordRequirements } from "./FormParts";

export function StepAccount({ confirm, email, password, role, setConfirm, setEmail, setPassword, setRole, setShowPw, showPw }) {
  return (
    <div style={S.fields}>
      <Field label="Email address">
        <input style={S.input} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
      </Field>

      <Field label="Password">
        <div style={S.pwWrap}>
          <input style={{ ...S.input, paddingRight: "44px" }} type={showPw ? "text" : "password"} placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} />
          <button style={S.eyeBtn} onClick={() => setShowPw(p => !p)} type="button">{showPw ? <Ico e="🙈" /> : <Ico e="👁" />}</button>
        </div>
        {password.length > 0 && <PasswordRequirements password={password} />}
      </Field>

      <Field label="Confirm password">
        <input style={S.input} type={showPw ? "text" : "password"} placeholder="Repeat password" value={confirm} onChange={e => setConfirm(e.target.value)} />
        {confirm.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
            <span style={{ fontSize: "13px", fontWeight: 600, color: password === confirm ? "#16a34a" : "#dc2626" }}>
              {password === confirm ? "Passwords match" : "Passwords don't match yet"}
            </span>
          </div>
        )}
      </Field>

      <Field label="I am a…">
        <div style={S.roleRow}>
          {["student", "landlord"].map(r => (
            <button key={r} type="button"
              style={{ ...S.roleBtn, ...(role === r ? S.roleBtnActive : {}) }}
              onClick={() => setRole(r)}>
              {r === "student" ? "Student" : "Landlord"}
            </button>
          ))}
        </div>
      </Field>
    </div>
  );
}
