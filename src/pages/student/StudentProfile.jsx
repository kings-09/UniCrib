import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import Ico from "../../components/Ico";

export function StudentProfile({ onDeleted }) {
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState(false);
  const [deleting,  setDeleting]  = useState(false);
  const [section,   setSection]   = useState("personal");
  const [saveMsg,   setSaveMsg]   = useState("");
  const [error,     setError]     = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteInput, setDeleteInput] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone,    setPhone]    = useState("");
  const [gender,   setGender]   = useState("");
  const [dob,      setDob]      = useState("");
  const [institution, setInstitution] = useState("");
  const [course,      setCourse]      = useState("");
  const [studyYear,   setStudyYear]   = useState("");
  const [bio,         setBio]         = useState("");
  const [sleepSchedule, setSleepSchedule] = useState("");
  const [cleanliness,   setCleanliness]   = useState("");
  const [socialStyle,   setSocialStyle]   = useState("");
  const [smoking,       setSmoking]       = useState(false);
  const [pets,          setPets]          = useState(false);

  const INSTITUTIONS = [
    "Harare Institute of Technology (HIT)",
    "University of Zimbabwe (UZ)",
    "Belvedere Teachers College (BTTC)",
    "TelOne Centre for Learning",
    "Midlands State University – Harare Campus",
    "Zimbabwe Open University (ZOU)",
    "Other",
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("user_profiles")
        .select("full_name, phone, gender, dob, institution, course, study_year, bio, sleep_schedule, cleanliness, social_style, smoking, pets")
        .eq("id", user.id)
        .single();
      if (data) {
        setFullName(data.full_name || "");
        setPhone(data.phone || "");
        setGender(data.gender || "");
        setDob(data.dob || "");
        setInstitution(data.institution || "");
        setCourse(data.course || "");
        setStudyYear(data.study_year ? String(data.study_year) : "");
        setBio(data.bio || "");
        setSleepSchedule(data.sleep_schedule || "");
        setCleanliness(data.cleanliness || "");
        setSocialStyle(data.social_style || "");
        setSmoking(data.smoking || false);
        setPets(data.pets || false);
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setSaving(true); setError(""); setSaveMsg("");
    if (!fullName.trim()) { setError("Full name is required."); setSaving(false); return; }
    const { data: { user } } = await supabase.auth.getUser();
    const { error: updateError } = await supabase.from("user_profiles").update({
      full_name: fullName.trim(), phone: phone.trim() || null, gender: gender || null,
      dob: dob || null, institution: institution || null, course: course.trim() || null,
      study_year: studyYear ? Number(studyYear) : null, bio: bio.trim() || null,
      sleep_schedule: sleepSchedule || null, cleanliness: cleanliness || null,
      social_style: socialStyle || null, smoking, pets,
    }).eq("id", user.id);
    if (updateError) { setError(updateError.message); } else { setSaveMsg("Profile updated successfully!"); setTimeout(() => setSaveMsg(""), 3000); }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (deleteInput !== "DELETE") { setError("Please type DELETE to confirm."); return; }
    setDeleting(true); setError("");
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("user_profiles").delete().eq("id", user.id);
    await supabase.from("booking_requests").delete().eq("student_id", user.id);
    await supabase.from("reviews").delete().eq("user_id", user.id);
    await supabase.auth.signOut();
    onDeleted();
  };

  const sections = [
    { key: "personal",  icon: <Ico e="👤" />, label: "Personal"  },
    { key: "academic",  icon: <Ico e="🎓" />, label: "Academic"  },
    { key: "lifestyle", icon: <Ico e="🛋" />,  label: "Lifestyle" },
  ];

  const completionFields = [fullName, phone, gender, dob, institution, course, studyYear, sleepSchedule, cleanliness, socialStyle];
  const completionPct = Math.round((completionFields.filter(f => f && String(f).trim()).length / completionFields.length) * 100);

  if (loading) return (
    <div style={PS.loadingWrap}><div style={PS.spinner} /><p style={{ color: "#0f766e", fontWeight: 600, margin: 0 }}>Loading your profile…</p></div>
  );

  return (
    <div style={PS.page}>
      <div style={PS.hero}>
        <div style={PS.heroInner}>
          <div style={PS.avatarWrap}>
            <div style={PS.avatar}>{fullName ? fullName.charAt(0).toUpperCase() : "?"}</div>
            <div style={PS.avatarOnline} />
          </div>
          <div style={PS.heroInfo}>
            <h2 style={PS.heroName}>{fullName || "Your Name"}</h2>
            <p style={PS.heroSub}>{institution || "No institution set"}{studyYear ? ` · Year ${studyYear}` : ""}</p>
            <p style={PS.heroCourse}>{course || "No course set"}</p>
          </div>
          <div style={PS.completionWrap}>
            <div style={PS.completionLabel}>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>Profile completion</span>
              <span style={{ fontSize: "13px", color: "white", fontWeight: 800 }}>{completionPct}%</span>
            </div>
            <div style={PS.completionBg}><div style={{ ...PS.completionFill, width: `${completionPct}%` }} /></div>
            {completionPct < 100 && <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.65)", margin: "6px 0 0" }}>Complete your profile to unlock roommate matching</p>}
          </div>
        </div>
      </div>

      <div style={PS.sectionTabs}>
        {sections.map(s => (
          <button key={s.key} style={{ ...PS.sectionTab, ...(section === s.key ? PS.sectionTabActive : {}) }}
            onClick={() => { setSection(s.key); setError(""); setSaveMsg(""); }}>
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>

      <div style={PS.body}>
        {section === "personal" && (
          <div style={PS.card}>
            <h3 style={PS.cardTitle}><Ico e="👤" /> Personal Details</h3>
            <p style={PS.cardSub}>This information is private and only visible to you and admins.</p>
            <div style={PS.fields}>
              <PField label="Full Name *"><input style={PS.input} value={fullName} onChange={e => setFullName(e.target.value)} placeholder="e.g. Tatenda Moyo" /></PField>
              <PField label="Phone Number"><input style={PS.input} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+263 77 …" /></PField>
              <div style={PS.row2}>
                <PField label="Gender">
                  <select style={PS.input} value={gender} onChange={e => setGender(e.target.value)}>
                    <option value="">Select…</option>
                    <option value="male">Male</option><option value="female">Female</option>
                    <option value="other">Other</option><option value="prefer_not">Prefer not to say</option>
                  </select>
                </PField>
                <PField label="Date of Birth"><input style={PS.input} type="date" value={dob} onChange={e => setDob(e.target.value)} /></PField>
              </div>
            </div>
            {error   && <div style={PS.errorBox}><Ico e="⚠" /> {error}</div>}
            {saveMsg && <div style={PS.successBox}><Ico e="✅" /> {saveMsg}</div>}
            <button style={{ ...PS.saveBtn, ...(saving ? PS.saveBtnLoading : {}) }} onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
          </div>
        )}

        {section === "academic" && (
          <div style={PS.card}>
            <h3 style={PS.cardTitle}><Ico e="🎓" /> Academic Details</h3>
            <p style={PS.cardSub}>Used to match nearby accommodation and for your profile.</p>
            <div style={PS.fields}>
              <PField label="Institution">
                <select style={PS.input} value={institution} onChange={e => setInstitution(e.target.value)}>
                  <option value="">Select your institution…</option>
                  {INSTITUTIONS.map(i => <option key={i}>{i}</option>)}
                </select>
              </PField>
              <div style={PS.row2}>
                <PField label="Course / Programme"><input style={PS.input} value={course} onChange={e => setCourse(e.target.value)} placeholder="e.g. Software Engineering" /></PField>
                <PField label="Year of Study">
                  <select style={PS.input} value={studyYear} onChange={e => setStudyYear(e.target.value)}>
                    <option value="">Select…</option>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>Year {n}</option>)}
                    <option value="postgrad">Postgrad</option>
                  </select>
                </PField>
              </div>
              <PField label="Bio">
                <textarea style={{ ...PS.input, minHeight: "100px", resize: "vertical" }} value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell potential roommates about yourself…" />
              </PField>
            </div>
            {error   && <div style={PS.errorBox}><Ico e="⚠" /> {error}</div>}
            {saveMsg && <div style={PS.successBox}><Ico e="✅" /> {saveMsg}</div>}
            <button style={{ ...PS.saveBtn, ...(saving ? PS.saveBtnLoading : {}) }} onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
          </div>
        )}

        {section === "lifestyle" && (
          <div style={PS.card}>
            <h3 style={PS.cardTitle}><Ico e="🛋" /> Lifestyle Preferences</h3>
            <p style={PS.cardSub}>Used exclusively for roommate matching.</p>
            <div style={PS.fields}>
              <PField label="Sleep Schedule">
                <div style={PS.optionRow}>
                  {[{v:"early_bird",label:"Early Bird"},{v:"night_owl",label:"Night Owl"},{v:"flexible",label:"Flexible"}].map(o => (
                    <button key={o.v} type="button" style={{ ...PS.optionBtn, ...(sleepSchedule === o.v ? PS.optionBtnActive : {}) }} onClick={() => setSleepSchedule(o.v)}>{o.label}</button>
                  ))}
                </div>
              </PField>
              <PField label="Cleanliness Level">
                <div style={PS.optionRow}>
                  {[{v:"very_tidy",label:"Very Tidy"},{v:"moderate",label:"Moderate"},{v:"relaxed",label:"Relaxed"}].map(o => (
                    <button key={o.v} type="button" style={{ ...PS.optionBtn, ...(cleanliness === o.v ? PS.optionBtnActive : {}) }} onClick={() => setCleanliness(o.v)}>{o.label}</button>
                  ))}
                </div>
              </PField>
              <PField label="Social Style">
                <div style={PS.optionRow}>
                  {[{v:"quiet",label:"Quiet / Studious"},{v:"sociable",label:"Sociable"},{v:"mixed",label:"Mixed"}].map(o => (
                    <button key={o.v} type="button" style={{ ...PS.optionBtn, ...(socialStyle === o.v ? PS.optionBtnActive : {}) }} onClick={() => setSocialStyle(o.v)}>{o.label}</button>
                  ))}
                </div>
              </PField>
              <div style={PS.toggleRow}>
                <PToggle label="I smoke"     emoji={<Ico e="🚬" />} value={smoking} onChange={setSmoking} />
                <PToggle label="I have pets" emoji={<Ico e="🐾" />} value={pets}    onChange={setPets}    />
              </div>
            </div>
            {error   && <div style={PS.errorBox}><Ico e="⚠" /> {error}</div>}
            {saveMsg && <div style={PS.successBox}><Ico e="✅" /> {saveMsg}</div>}
            <button style={{ ...PS.saveBtn, ...(saving ? PS.saveBtnLoading : {}) }} onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
          </div>
        )}

        <div style={PS.dangerCard}>
          <h3 style={PS.dangerTitle}><Ico e="⚠" /> Danger Zone</h3>
          <p style={PS.dangerSub}>Deleting your account is permanent and cannot be undone. All your booking requests, reviews, and profile data will be removed immediately.</p>
          {!showDeleteConfirm ? (
            <button style={PS.deleteBtn} onClick={() => setShowDeleteConfirm(true)}><Ico e="🗑" /> Delete My Account</button>
          ) : (
            <div style={PS.deleteConfirmBox}>
              <p style={PS.deleteConfirmTitle}>Are you absolutely sure? Type <strong>DELETE</strong> to confirm.</p>
              <input style={{ ...PS.input, border: "1.5px solid #fecaca", marginBottom: "12px" }} placeholder="Type DELETE here" value={deleteInput} onChange={e => setDeleteInput(e.target.value)} />
              {error && <div style={{ ...PS.errorBox, marginBottom: "12px" }}><Ico e="⚠" /> {error}</div>}
              <div style={{ display: "flex", gap: "10px" }}>
                <button style={PS.cancelDeleteBtn} onClick={() => { setShowDeleteConfirm(false); setDeleteInput(""); setError(""); }}>Cancel</button>
                <button style={{ ...PS.confirmDeleteBtn, ...(deleting ? { opacity: 0.6 } : {}) }} onClick={handleDelete} disabled={deleting}>{deleting ? "Deleting…" : "Yes, Delete My Account"}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PField({ label, children }) {
  return <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}><label style={PS.fieldLabel}>{label}</label>{children}</div>;
}

export function PToggle({ label, emoji, value, onChange }) {
  return (
    <button type="button" style={{ ...PS.toggleBtn, ...(value ? PS.toggleBtnOn : {}) }} onClick={() => onChange(v => !v)}>
      <div style={{ ...PS.toggleTrack, ...(value ? PS.toggleTrackOn : {}) }}>
        <div style={{ ...PS.toggleThumb, ...(value ? PS.toggleThumbOn : {}) }} />
      </div>
      <span style={{ fontSize: "14px" }}>{emoji} {label}</span>
    </button>
  );
}

/* ── Student profile styles ── */
export const PS = {
  page: { display: "flex", flexDirection: "column", minHeight: "100%" },
  hero: { background: "#0f766e", padding: "32px 32px 48px" },
  heroInner: { display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" },
  avatarWrap: { position: "relative", flexShrink: 0 },
  avatar: { width: "72px", height: "72px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", border: "3px solid rgba(255,255,255,0.5)", color: "white", fontSize: "28px", fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" },
  avatarOnline: { position: "absolute", bottom: "4px", right: "4px", width: "14px", height: "14px", borderRadius: "50%", background: "#34d399", border: "2px solid white" },
  heroInfo: { flex: 1 },
  heroName: { margin: "0 0 4px", fontSize: "22px", fontWeight: 900, color: "white" },
  heroSub: { margin: "0 0 2px", fontSize: "14px", color: "rgba(255,255,255,0.8)", fontWeight: 600 },
  heroCourse: { margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.65)" },
  completionWrap: { minWidth: "200px" },
  completionLabel: { display: "flex", justifyContent: "space-between", marginBottom: "6px" },
  completionBg: { height: "8px", background: "rgba(255,255,255,0.2)", borderRadius: "4px", overflow: "hidden" },
  completionFill: { height: "100%", background: "white", borderRadius: "4px", transition: "width 0.5s ease" },
  sectionTabs: { display: "flex", background: "white", borderBottom: "1px solid #e5e7eb", padding: "0 32px", marginTop: "-1px" },
  sectionTab: { padding: "14px 20px", border: "none", background: "transparent", cursor: "pointer", fontSize: "14px", color: "#6b7280", fontWeight: 600, borderBottom: "2px solid transparent", display: "flex", alignItems: "center", gap: "6px" },
  sectionTabActive: { color: "#0f766e", borderBottom: "2px solid #0f766e" },
  body: { padding: "28px 32px", display: "flex", flexDirection: "column", gap: "24px" },
  card: { background: "white", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "28px" },
  cardTitle: { fontSize: "17px", fontWeight: 800, color: "#111827", margin: "0 0 4px" },
  cardSub: { fontSize: "13px", color: "#9ca3af", margin: "0 0 24px" },
  fields: { display: "flex", flexDirection: "column", gap: "18px", marginBottom: "24px" },
  fieldLabel: { fontSize: "13px", fontWeight: 700, color: "#374151" },
  input: { padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e5e7eb", fontSize: "14px", outline: "none", background: "white", color: "#111827", width: "100%", boxSizing: "border-box", fontFamily: "inherit" },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  optionRow: { display: "flex", gap: "8px", flexWrap: "wrap" },
  optionBtn: { padding: "10px 16px", borderRadius: "10px", border: "1.5px solid #e5e7eb", background: "white", fontSize: "14px", fontWeight: 600, color: "#374151", cursor: "pointer" },
  optionBtnActive: { border: "1.5px solid #0f766e", background: "#f4faf8", color: "#0f766e" },
  toggleRow: { display: "flex", gap: "12px", flexWrap: "wrap" },
  toggleBtn: { display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", borderRadius: "10px", border: "1.5px solid #e5e7eb", background: "white", cursor: "pointer" },
  toggleBtnOn: { border: "1.5px solid #e6f4f1", background: "#f4faf8", color: "#0f766e" },
  toggleTrack: { width: "36px", height: "20px", borderRadius: "10px", background: "#d1d5db", position: "relative", transition: "background 0.2s", flexShrink: 0 },
  toggleTrackOn: { background: "#0f766e" },
  toggleThumb: { position: "absolute", top: "2px", left: "2px", width: "16px", height: "16px", borderRadius: "50%", background: "white", transition: "left 0.2s" },
  toggleThumbOn: { left: "18px" },
  saveBtn: { width: "100%", padding: "13px", borderRadius: "12px", border: "none", background: "#0f766e", color: "white", fontWeight: 800, fontSize: "15px", cursor: "pointer" },
  saveBtnLoading: { opacity: 0.65, cursor: "not-allowed" },
  errorBox: { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "12px 16px", color: "#dc2626", fontSize: "14px", marginBottom: "16px" },
  successBox: { background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "12px 16px", color: "#16a34a", fontSize: "14px", marginBottom: "16px" },
  dangerCard: { background: "white", borderRadius: "16px", border: "1.5px solid #fecaca", padding: "28px" },
  dangerTitle: { fontSize: "16px", fontWeight: 800, color: "#dc2626", margin: "0 0 6px" },
  dangerSub: { fontSize: "14px", color: "#6b7280", lineHeight: 1.6, margin: "0 0 20px" },
  deleteBtn: { padding: "11px 24px", borderRadius: "10px", border: "1.5px solid #fecaca", background: "#fef2f2", color: "#dc2626", fontWeight: 700, fontSize: "14px", cursor: "pointer" },
  deleteConfirmBox: { background: "#fef2f2", borderRadius: "12px", padding: "20px", display: "flex", flexDirection: "column" },
  deleteConfirmTitle: { fontSize: "14px", color: "#374151", margin: "0 0 14px", lineHeight: 1.6 },
  cancelDeleteBtn: { flex: 1, padding: "11px", borderRadius: "10px", border: "1.5px solid #e5e7eb", background: "white", color: "#374151", fontWeight: 700, fontSize: "14px", cursor: "pointer" },
  confirmDeleteBtn: { flex: 2, padding: "11px", borderRadius: "10px", border: "none", background: "#dc2626", color: "white", fontWeight: 800, fontSize: "14px", cursor: "pointer" },
  loadingWrap: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "400px", gap: "16px" },
  spinner: { width: "32px", height: "32px", border: "3px solid #e6f4f1", borderTop: "3px solid #0f766e", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
};
