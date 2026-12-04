import { S } from "./styles";
import { Field } from "./FormParts";

export function StepLandlord({ area, company, setArea, setCompany, setWaNumber, waNumber }) {
  return (
    <div style={S.fields}>
      <Field label="Company / Trading name (optional)">
        <input style={S.input} placeholder="e.g. Moyo Properties" value={company} onChange={e => setCompany(e.target.value)} />
      </Field>
      <Field label="WhatsApp number">
        <input style={S.input} placeholder="+263 77 …" value={waNumber} onChange={e => setWaNumber(e.target.value)} />
      </Field>
      <Field label="Primary area of operation">
        <input style={S.input} placeholder="e.g. Avondale, Belgravia, Hatfield…" value={area} onChange={e => setArea(e.target.value)} />
      </Field>
    </div>
  );
}
