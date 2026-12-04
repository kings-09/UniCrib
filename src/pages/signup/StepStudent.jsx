import Ico from "../../components/Ico";
import { S } from "./styles";
import { Field, Toggle } from "./FormParts";
import { INSTITUTIONS } from "./constants";

export function StepStudent({ bio, cleanliness, course, institution, pets, setBio, setCleanliness, setCourse, setInstitution, setPets, setSleepSchedule, setSmoking, setSocialStyle, setStudyYear, sleepSchedule, smoking, socialStyle, studyYear }) {
  return (
    <div style={S.fields}>
      <Field label="Institution">
        <select style={S.input} value={institution} onChange={e => setInstitution(e.target.value)}>
          <option value="">Select your institution…</option>
          {INSTITUTIONS.map(i => <option key={i}>{i}</option>)}
        </select>
      </Field>

      <div style={S.row2}>
        <Field label="Course / Programme">
          <input style={S.input} placeholder="e.g. Software Engineering" value={course} onChange={e => setCourse(e.target.value)} />
        </Field>
        <Field label="Year of study">
          <select style={S.input} value={studyYear} onChange={e => setStudyYear(e.target.value)}>
            <option value="">Select…</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>Year {n}</option>)}
            <option value="postgrad">Postgrad</option>
          </select>
        </Field>
      </div>

      <Field label="Bio (optional)">
        <textarea style={{ ...S.input, minHeight: "72px", resize: "vertical" }} placeholder="Tell potential roommates a bit about yourself…" value={bio} onChange={e => setBio(e.target.value)} />
      </Field>

      <p style={S.prefHeading}><Ico e="🛋" /> Lifestyle preferences <span style={S.prefNote}>(used for roommate matching)</span></p>

      <div style={S.row3}>
        <Field label="Sleep schedule">
          <select style={S.input} value={sleepSchedule} onChange={e => setSleepSchedule(e.target.value)}>
            <option value="">Select…</option>
            <option value="early_bird">Early bird</option>
            <option value="night_owl">Night owl</option>
            <option value="flexible">Flexible</option>
          </select>
        </Field>
        <Field label="Cleanliness">
          <select style={S.input} value={cleanliness} onChange={e => setCleanliness(e.target.value)}>
            <option value="">Select…</option>
            <option value="very_tidy">Very tidy</option>
            <option value="moderate">Moderate</option>
            <option value="relaxed">Relaxed</option>
          </select>
        </Field>
        <Field label="Social style">
          <select style={S.input} value={socialStyle} onChange={e => setSocialStyle(e.target.value)}>
            <option value="">Select…</option>
            <option value="quiet">Quiet / studious</option>
            <option value="sociable">Sociable</option>
            <option value="mixed">Mixed</option>
          </select>
        </Field>
      </div>

      <div style={S.toggleRow}>
        <Toggle label="I smoke" value={smoking} onChange={setSmoking} />
        <Toggle label="I have pets" value={pets} onChange={setPets} />
      </div>
    </div>
  );
}
