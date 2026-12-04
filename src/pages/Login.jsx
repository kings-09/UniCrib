import { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Ico from "../components/Ico";
import { S } from "./login/styles";

export default function Login() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(location.state?.message || "");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate("/dashboard");
    });
  }, [navigate]);

  const handleLogin = async () => {
    setError("");
    setSuccess("");

    if (!email.trim() || !password) {
      setError("Please fill in both fields.");
      return;
    }

    setLoading(true);

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email:    email.trim(),
      password: password.trim(),
    });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    const user = data.user;
    if (!user) {
      setError("Login failed. Please try again.");
      setLoading(false);
      return;
    }

    const { error: profileError } = await supabase
      .from("user_profiles")
      .select("role_id")
      .eq("id", user.id)
      .single();

    if (profileError) {
      setError("Could not fetch user role. Please try again.");
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate("/dashboard");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div style={S.page}>
      {/* ── LEFT PANEL ── */}
      <div style={S.leftPanel}>
        <div style={S.leftContent}>
          <div style={S.leftLogo}><Ico e="🏠" /> UniCrib</div>
          <h2 style={S.leftHeading}>Welcome back</h2>
          <p style={S.leftSub}>
            Log in to browse verified accommodation, track your bookings, and pay your deposit — all in one place.
          </p>

          <div style={S.testimonial}>
            <p style={S.testimonialText}>
              "UniCrib helped me find a room near HIT in just two days. The whole process was smooth and I felt safe the entire time."
            </p>
            <div style={S.testimonialAuthor}>
              <div style={S.testimonialAvatar}>TM</div>
              <div>
                <p style={S.testimonialName}>Tatenda Moyo</p>
                <p style={S.testimonialRole}>Software Engineering · HIT, Year 2</p>
              </div>
            </div>
          </div>
        </div>
        <div style={S.leftImg} />
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={S.rightPanel}>
        <div style={S.formWrap}>

          <div style={S.formHeader}>
            <h1 style={S.formTitle}>Log in to your account</h1>
            <p style={S.formSub}>
              Don't have one?{" "}
              <Link to="/signup" style={S.inlineLink}>Create a free account →</Link>
            </p>
          </div>

          {/* success banner (from signup redirect) */}
          {success && (
            <div style={S.successBox}>
              <Ico e="✅" /> {success}
            </div>
          )}

          {/* error */}
          {error && (
            <div style={S.errorBox}>
              <Ico e="⚠" /> {error}
            </div>
          )}

          <div style={S.fields}>
            {/* email */}
            <div style={S.fieldGroup}>
              <label style={S.label}>Email address</label>
              <input
                style={S.input}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="email"
              />
            </div>

            {/* password */}
            <div style={S.fieldGroup}>
              <div style={S.labelRow}>
                <label style={S.label}>Password</label>
                <button style={S.forgotBtn} type="button">Forgot password?</button>
              </div>
              <div style={S.pwWrap}>
                <input
                  style={{ ...S.input, paddingRight: "44px" }}
                  type={showPw ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="current-password"
                />
                <button
                  style={S.eyeBtn}
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                >
                  {showPw ? <Ico e="🙈" /> : <Ico e="👁" />}
                </button>
              </div>
            </div>
          </div>

          {/* submit */}
          <button
            style={{ ...S.loginBtn, ...(loading ? S.loginBtnLoading : {}) }}
            onClick={handleLogin}
            disabled={loading}
            type="button"
          >
            {loading ? (
              <span style={S.spinnerRow}>
                <span style={S.spinner} /> Logging in…
              </span>
            ) : "Log In →"}
          </button>

          {/* divider */}
          <div style={S.divider}>
            <div style={S.dividerLine} />
            <span style={S.dividerText}>New to UniCrib?</span>
            <div style={S.dividerLine} />
          </div>

          <Link to="/signup" style={{ textDecoration: "none" }}>
            <button style={S.signupBtn} type="button">
              Create a free account
            </button>
          </Link>

        </div>
      </div>
    </div>
  );
}
