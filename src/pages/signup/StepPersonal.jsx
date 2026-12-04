import { S } from "./styles";
import { Field } from "./FormParts";

export function StepPersonal({ dob, fullName, gender, phone, setDob, setFullName, setGender, setPhone }) {
  return (
    <div style={S.fields}>
      <Field label="Full name">
        <input style={S.input} placeholder="e.g. Tatenda Moyo" value={fullName} onChange={e => setFullName(e.target.value)} />
      </Field>

      <Field label="Phone number (optional)">
        <input style={S.input} placeholder="+263 77 …" value={phone} onChange={e => setPhone(e.target.value)} />
      </Field>

      <div style={S.row2}>
        <Field label="Gender">
          <select style={S.input} value={gender} onChange={e => setGender(e.target.value)}>
            <option value="">Select…</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not">Prefer not to say</option>
          </select>
        </Field>
        <Field label="Date of birth (optional)">
          <input style={S.input} type="date" value={dob} onChange={e => setDob(e.target.value)} />
        </Field>
      </div>
    </div>
  );
}
