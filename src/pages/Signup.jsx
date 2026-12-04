import { useEffect, useRef, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, Link } from "react-router-dom";
import Ico from "../components/Ico";
import { S } from "./signup/styles";
import { STEPS_LANDLORD, STEPS_STUDENT } from "./signup/constants";
import { StepLandlord } from "./signup/StepLandlord";
import { StepStudent } from "./signup/StepStudent";
import { StepPersonal } from "./signup/StepPersonal";
import { StepAccount } from "./signup/StepAccount";

export default function Signup() {
  const navigate = useNavigate();

  /* ── step & role ── */
  const [step, setStep]   = useState(1);
  const [role, setRole]   = useState("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //  FIX 1: Guard against React StrictMode double-invocation
  const submitting = useRef(false);

  /* ── step 1 ── */
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [showPw, setShowPw]     = useState(false);

  /* ── step 2 – personal ── */
  const [fullName, setFullName] = useState("");
  const [phone, setPhone]       = useState("");
  const [gender, setGender]     = useState("");
  const [dob, setDob]           = useState("");

  /* ── step 3 – student ── */
  const [institution, setInstitution] = useState("");
  const [course, setCourse]           = useState("");
  const [studyYear, setStudyYear]     = useState("");
  const [bio, setBio]                 = useState("");
  const [sleepSchedule, setSleepSchedule] = useState("");
  const [cleanliness, setCleanliness]     = useState("");
  const [socialStyle, setSocialStyle]     = useState("");
  const [smoking, setSmoking] = useState(false);
  const [pets, setPets]       = useState(false);

  /* ── step 3 – landlord ── */
  const [company, setCompany]   = useState("");
  const [waNumber, setWaNumber] = useState("");
  const [area, setArea]         = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate("/dashboard");
    });
  }, [navigate]);

  /* ─── validation per step ─── */
  const validate = () => {
    setError("");
    if (step === 1) {
      if (!email.trim() || !password || !confirm) return "Please fill in all fields.";
      if (!email.includes("@")) return "Enter a valid email.";
      if (password.length < 8) return "Password must be at least 8 characters.";
      if (!/[a-z]/.test(password)) return "Password must include at least one lowercase letter.";
      if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
      if (!/[0-9]/.test(password)) return "Password must include at least one number.";
      if (password !== confirm) return "Passwords do not match.";
    }
    if (step === 2) {
      if (!fullName.trim()) return "Please enter your full name.";
      if (!gender) return "Please select your gender.";
    }
    if (step === 3 && role === "student") {
      if (!institution) return "Please select your institution.";
      if (!course.trim()) return "Please enter your course / programme.";
    }
    return "";
  };

  const next = () => {
    const err = validate();
    if (err) { setError(err); return; }
    setStep(s => s + 1);
  };

  const back = () => { setError(""); setStep(s => s - 1); };

  /* ─── final submit ─── */
  const handleSubmit = async () => {

    if (submitting.current) return;

    const err = validate();
    if (err) { setError(err); return; }

    submitting.current = true;
    setLoading(true);
    setError("");

    try {
      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (signupError) {
        const msg = signupError.message?.toLowerCase() ?? "";

        const isDuplicate =
          msg.includes("already registered") ||
          msg.includes("already exists") ||
          msg.includes("user already");

        const isDisabled =
          msg.includes("signups not allowed") ||
          msg.includes("signup is disabled") ||
          msg.includes("email signups are disabled") ||
          msg.includes("not allowed");

        if (isDuplicate) {
          setError("An account with this email already exists. Try logging in instead.");
        } else if (isDisabled) {
          setError("New signups are temporarily disabled. Please contact support.");
        } else {
          setError(signupError.message);
        }

        setLoading(false);
        submitting.current = false;
        return;
      }

      const userId = data?.user?.id;

      if (!userId) {
        setError("User creation failed. Please try again.");
        setLoading(false);
        submitting.current = false;
        return;
      }

      if (data.user.identities && data.user.identities.length === 0) {
        setError("An account with this email already exists. Try logging in instead.");
        setLoading(false);
        submitting.current = false;
        return;
      }

      const roleId = role === "student" ? 1 : 2;

      const profilePayload = {
        id: userId,
        role_id: roleId,
        full_name: fullName.trim(),
        phone: phone.trim() || null,
        gender,
        dob: dob || null,
        ...(role === "student" ? {
          institution,
          course: course.trim(),
          study_year: studyYear ? Number(studyYear) : null,
          bio: bio.trim() || null,
          sleep_schedule: sleepSchedule || null,
          cleanliness: cleanliness || null,
          social_style: socialStyle || null,
          smoking,
          pets,
        } : {
          landlord_company: company.trim() || null,
          landlord_whatsapp: waNumber.trim() || null,
          landlord_area: area.trim() || null,
        }),
      };

      const { error: profileError } = await supabase.from("user_profiles").insert(profilePayload);
      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        submitting.current = false;
        return;
      }

      if (role === "landlord") {
        navigate("/dashboard");
      } else {
        navigate("/login", { state: { message: "Account created! Check your email to confirm, then log in." } });
      }
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
    submitting.current = false;
  };

  const steps = role === "student" ? STEPS_STUDENT : STEPS_LANDLORD;
  const totalSteps = steps.length;

  return (
    <div style={S.page}>
      {/* left panel */}
      <div style={S.leftPanel}>
        <div style={S.leftContent}>
          <div style={S.leftLogo}><Ico e="🏠" /> UniCrib</div>
          <h2 style={S.leftHeading}>Find your perfect student home in Harare</h2>
          <p style={S.leftSub}>Verified listings · Campus proximity · Secure payments</p>
          <div style={S.leftBullets}>
            {["200+ verified properties", "Near HIT, UZ, BTTC & more", "Book & pay fully online", "Real student reviews"].map(b => (
              <div key={b} style={S.leftBullet}>
                <span style={S.leftBulletDot}><Ico e="✓" /></span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={S.leftImg} />
      </div>

      {/* right panel */}
      <div style={S.rightPanel}>
        <div style={S.formWrap}>

          {/* progress */}
          <div style={S.progressRow}>
            {steps.map((label, i) => {
              const n = i + 1;
              const done    = step > n;
              const current = step === n;
              return (
                <div key={label} style={S.progressItem}>
                  <div style={{ ...S.progressCircle, ...(done ? S.progressDone : current ? S.progressActive : {}) }}>
                    {done ? <Ico e="✓" /> : n}
                  </div>
                  <span style={{ ...S.progressLabel, ...(current ? S.progressLabelActive : {}) }}>{label}</span>
                  {i < totalSteps - 1 && <div style={{ ...S.progressLine, ...(done ? S.progressLineDone : {}) }} />}
                </div>
              );
            })}
          </div>

          {/* heading */}
          <div style={S.formHeader}>
            <h1 style={S.formTitle}>
              {step === 1 && "Create your account"}
              {step === 2 && "Personal details"}
              {step === 3 && role === "student" && "Academic details"}
              {step === 3 && role === "landlord" && "Business details"}
            </h1>
            <p style={S.formSub}>Step {step} of {totalSteps}</p>
          </div>

          {/* ── STEP 1 ── */}
          {step === 1 && <StepAccount confirm={confirm} email={email} password={password} role={role} setConfirm={setConfirm} setEmail={setEmail} setPassword={setPassword} setRole={setRole} setShowPw={setShowPw} showPw={showPw} />}

          {/* ── STEP 2 – personal ── */}
          {step === 2 && <StepPersonal dob={dob} fullName={fullName} gender={gender} phone={phone} setDob={setDob} setFullName={setFullName} setGender={setGender} setPhone={setPhone} />}

          {/* ── STEP 3 – student ── */}
          {step === 3 && role === "student" && <StepStudent bio={bio} cleanliness={cleanliness} course={course} institution={institution} pets={pets} setBio={setBio} setCleanliness={setCleanliness} setCourse={setCourse} setInstitution={setInstitution} setPets={setPets} setSleepSchedule={setSleepSchedule} setSmoking={setSmoking} setSocialStyle={setSocialStyle} setStudyYear={setStudyYear} sleepSchedule={sleepSchedule} smoking={smoking} socialStyle={socialStyle} studyYear={studyYear} />}

          {/* ── STEP 3 – landlord ── */}
          {step === 3 && role === "landlord" && <StepLandlord area={area} company={company} setArea={setArea} setCompany={setCompany} setWaNumber={setWaNumber} waNumber={waNumber} />}

          {/* error */}
          {error && <div style={S.errorBox}><Ico e="⚠" /> {error}</div>}

          {/* actions */}
          <div style={S.btnRow}>
            {step > 1 && (
              <button style={S.backBtn} onClick={back} type="button">← Back</button>
            )}
            {step < totalSteps
              ? <button style={S.nextBtn} onClick={next} type="button">Continue →</button>
              : <button style={{ ...S.nextBtn, ...(loading ? S.nextBtnLoading : {}) }} onClick={handleSubmit} type="button" disabled={loading}>
                  {loading ? "Creating account…" : "Create Account "}
                </button>
            }
          </div>

          <p style={S.loginPrompt}>
            Already have an account? <Link to="/login" style={S.loginLink}>Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── helpers ── */
