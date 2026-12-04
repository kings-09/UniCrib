import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import Ico from "../../components/Ico";
import { CLEAN_LABELS, SLEEP_LABELS, SOCIAL_LABELS, computeRoommateScore, getSharedTags } from "./roommateUtils";

export function MyRoommates() {
  const [loading,        setLoading]        = useState(true);
  const [currentProfile, setCurrentProfile] = useState(null);
  const [myBooking,      setMyBooking]      = useState(null);
  const [roommates,      setRoommates]      = useState([]);
  const [incomplete,     setIncomplete]     = useState(false);
  const [noBooking,      setNoBooking]      = useState(false);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // 1. Fetch current user's full profile
    const { data: profile } = await supabase
      .from("user_profiles")
      .select("id, full_name, phone, institution, course, study_year, bio, sleep_schedule, cleanliness, social_style, smoking, pets, gender")
      .eq("id", user.id)
      .single();

    const fullProfile = { ...profile, id: user.id };
    setCurrentProfile(fullProfile);

    const hasPrefs = profile?.sleep_schedule && profile?.cleanliness && profile?.social_style;
    if (!hasPrefs) { setIncomplete(true); setLoading(false); return; }

    // 2. Find current user's confirmed+paid booking to get their room_id
    const { data: myBookingData } = await supabase
      .from("booking_requests")
      .select(`
        id,
        room_id,
        property_id,
        properties(id, title, address),
        property_rooms(room_number, max_occupants, current_occupants)
      `)
      .eq("student_id", user.id)
      .eq("status", "confirmed")
      .eq("payment_status", "paid")
      .maybeSingle();

    if (!myBookingData?.room_id) {
      setNoBooking(true);
      setLoading(false);
      return;
    }

    setMyBooking(myBookingData);

    // 3. Find all OTHER confirmed+paid bookings in the SAME room
    const { data: roommateBookings } = await supabase
      .from("booking_requests")
      .select("student_id")
      .eq("room_id", myBookingData.room_id)
      .eq("status", "confirmed")
      .eq("payment_status", "paid")
      .neq("student_id", user.id);

    if (!roommateBookings || roommateBookings.length === 0) {
      setRoommates([]);
      setLoading(false);
      return;
    }

    // 4. Fetch full profiles of those roommates (includes phone for contact)
    const ids = roommateBookings.map(b => b.student_id);
    const { data: roommateProfiles } = await supabase
      .from("user_profiles")
      .select("id, full_name, phone, institution, course, study_year, bio, sleep_schedule, cleanliness, social_style, smoking, pets, gender")
      .in("id", ids);

    const scored = (roommateProfiles || []).map(p => ({
      ...p,
      score:      Math.min(computeRoommateScore(fullProfile, p), 100),
      sharedTags: getSharedTags(fullProfile, p),
    })).sort((a, b) => b.score - a.score);

    setRoommates(scored);
    setLoading(false);
  };

  const scoreColor = (s) => {
    if (s >= 80) return { bg: "#dcfce7", color: "#16a34a", label: "Excellent" };
    if (s >= 60) return { bg: "#e6f4f1", color: "#0f766e", label: "Good"      };
    if (s >= 40) return { bg: "#fef3c7", color: "#d97706", label: "Fair"      };
    return             { bg: "#fee2e2", color: "#dc2626", label: "Low"        };
  };

  if (loading) return (
    <div style={RM.centered}>
      <div style={RM.spinner} />
      <p style={{ color: "#0f766e", fontWeight: 600, margin: 0 }}>Loading your roommates…</p>
    </div>
  );

  if (incomplete) return (
    <div style={RM.centered}>
      <div style={RM.emptyIllustration}><Ico e="🛋" /></div>
      <h3 style={RM.emptyTitle}>Complete your profile first</h3>
      <p style={RM.emptySub}>Fill in your sleep schedule, cleanliness and social style to unlock compatibility scores.</p>
    </div>
  );

  const roomLabel = myBooking?.property_rooms?.room_number || "your room";
  const propTitle = myBooking?.properties?.title || "your property";

  return (
    <div style={RM.page}>
      {/* Header */}
      <div style={RM.header}>
        <div>
          <h2 style={RM.headerTitle}><Ico e="👥" /> My Roommates</h2>
          <p style={RM.headerSub}>
            {noBooking
              ? "You don't have an active tenancy yet"
              : roommates.length > 0
                ? `${roommates.length} roommate${roommates.length !== 1 ? "s" : ""} sharing ${roomLabel} at ${propTitle}`
                : `You don't have a roommate yet in ${roomLabel} at ${propTitle}`}
          </p>
        </div>
        {myBooking && (
          <div style={RM.propertyChip}><Ico e="🏠" /> {propTitle} · {roomLabel}</div>
        )}
      </div>

      {/* Your lifestyle profile */}
      {currentProfile && (
        <div style={RM.myPrefsCard}>
          <p style={RM.myPrefsTitle}>YOUR LIFESTYLE PROFILE</p>
          <div style={RM.myPrefsTags}>
            {currentProfile.sleep_schedule && <span style={RM.prefTag}><Ico e="😴" /> {SLEEP_LABELS[currentProfile.sleep_schedule]}</span>}
            {currentProfile.cleanliness    && <span style={RM.prefTag}><Ico e="✨" /> {CLEAN_LABELS[currentProfile.cleanliness]}</span>}
            {currentProfile.social_style   && <span style={RM.prefTag}><Ico e="👥" /> {SOCIAL_LABELS[currentProfile.social_style]}</span>}
            <span style={RM.prefTag}>{currentProfile.smoking ? "Smoker" : "Non-smoker"}</span>
            <span style={RM.prefTag}>{currentProfile.pets    ? "Has pets" : "No pets"}</span>
          </div>
        </div>
      )}

      {/* No active booking */}
      {noBooking && (
        <div style={RM.emptyCard}>
          <div style={RM.emptyIllustration}><Ico e="🏠" /></div>
          <h3 style={RM.emptyTitle}>No active booking yet</h3>
          <p style={RM.emptySub}>
            Once you have a confirmed and paid booking, your roommates will appear here with contact details and a compatibility score.
          </p>
        </div>
      )}

      {/* Has booking but no roommates yet */}
      {!noBooking && roommates.length === 0 && (
        <div style={RM.emptyCard}>
          <div style={RM.emptyIllustration}><Ico e="🏠" /></div>
          <h3 style={RM.emptyTitle}>No roommate yet</h3>
          <p style={RM.emptySub}>
            You're currently the only confirmed tenant in <strong>{roomLabel}</strong> at <strong>{propTitle}</strong>.
            As soon as another student confirms and pays for a bed in your room, they'll appear here automatically.
          </p>
        </div>
      )}

      {/* Roommate cards */}
      {roommates.length > 0 && (
        <>
          <p style={RM.resultsCount}>{roommates.length} roommate{roommates.length !== 1 ? "s" : ""} in your room</p>
          <div style={RM.matchGrid}>
            {roommates.map(m => {
              const sc = scoreColor(m.score);
              return (
                <div key={m.id} style={RM.matchCard}>
                  {/* Top row: avatar + score */}
                  <div style={RM.matchCardTop}>
                    <div style={RM.matchAvatar}>{m.full_name?.charAt(0)?.toUpperCase() || "?"}</div>
                    <div style={{ ...RM.scoreBadge, background: sc.bg, color: sc.color }}>
                      <span style={RM.scorePct}>{m.score}%</span>
                      <span style={RM.scoreLabel}>{sc.label} match</span>
                    </div>
                  </div>

                  {/* Name + academic info */}
                  <h4 style={RM.matchName}>{m.full_name || "Anonymous"}</h4>
                  {m.institution && <p style={RM.matchInstitution}><Ico e="🎓" /> {m.institution}</p>}
                  {m.course      && (
                    <p style={RM.matchCourse}>
                      {m.course}{m.study_year ? ` · Year ${m.study_year}` : ""}
                    </p>
                  )}

                  {/* ── CONTACT DETAILS ── */}
                  <div style={RM.contactBox}>
                    <p style={RM.contactTitle}><Ico e="📬" /> CONTACT YOUR ROOMMATE</p>
                    {m.phone ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        
                          <p><Ico e="📞" /> {m.phone}</p>
                        
                      </div>
                    ) : (
                      <div style={RM.contactNoneWrap}>
                        <span style={{ fontSize: "22px" }}><Ico e="📵" /></span>
                        <p style={RM.contactNone}>
                          {m.full_name?.split(" ")[0] || "Your roommate"} hasn't added a phone number yet.
                          Ask them to update their profile so you can connect!
                        </p>
                      </div>
                    )}
                    {m.bio && (
                      <p style={RM.contactBio}>"{m.bio}"</p>
                    )}
                  </div>

                  {/* Compatibility bar */}
                  <div style={RM.compatBarWrap}>
                    <div style={RM.compatBarBg}>
                      <div style={{ ...RM.compatBarFill, width: `${m.score}%`, background: sc.color }} />
                    </div>
                  </div>

                  {/* Shared lifestyle tags */}
                  {m.sharedTags?.length > 0 && (
                    <div style={RM.sharedTagsWrap}>
                      <p style={RM.sharedTagsTitle}>YOU BOTH…</p>
                      <div style={RM.sharedTags}>
                        {m.sharedTags.map((t, i) => (
                          <span key={i} style={RM.sharedTag}>{t.icon} {t.label}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

/* ── Roommate tab styles ── */
export const RM = {
  page: { padding: "0 16px 24px", display: "flex", flexDirection: "column", gap: "20px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingTop: "24px", flexWrap: "wrap", gap: "12px" },
  headerTitle: { fontSize: "20px", fontWeight: 900, color: "#111827", margin: "0 0 4px" },
  headerSub: { fontSize: "14px", color: "#6b7280", margin: 0 },
  propertyChip: { background: "#e6f4f1", color: "#0f766e", padding: "8px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: 700, whiteSpace: "nowrap" },
  myPrefsCard: { background: "white", borderRadius: "14px", border: "1px solid #e5e7eb", padding: "16px 20px" },
  myPrefsTitle: { fontSize: "12px", fontWeight: 800, color: "#9ca3af", letterSpacing: "0.08em", margin: "0 0 10px" },
  myPrefsTags: { display: "flex", flexWrap: "wrap", gap: "8px" },
  prefTag: { background: "#f4faf8", color: "#0f766e", padding: "5px 12px", borderRadius: "20px", fontSize: "13px", fontWeight: 600, border: "1px solid #e6f4f1" },
  resultsCount: { fontSize: "13px", color: "#9ca3af", fontWeight: 600, margin: 0 },
  matchGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" },
  matchCard: { background: "white", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column", gap: "10px" },
  matchCardTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  matchAvatar: { width: "52px", height: "52px", borderRadius: "50%", background: "#0f766e", color: "white", fontSize: "20px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" },
  scoreBadge: { display: "flex", flexDirection: "column", alignItems: "flex-end", padding: "8px 12px", borderRadius: "12px" },
  scorePct: { fontSize: "20px", fontWeight: 900, lineHeight: 1 },
  scoreLabel: { fontSize: "11px", fontWeight: 700, marginTop: "2px" },
  matchName: { fontSize: "16px", fontWeight: 800, color: "#111827", margin: 0 },
  matchInstitution: { fontSize: "13px", color: "#2563eb", margin: 0, fontWeight: 600 },
  matchCourse: { fontSize: "13px", color: "#9ca3af", margin: 0 },
  /* ── Contact box: only shown to confirmed roommates ── */
  contactBox: { background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "12px 14px" },
  contactTitle: { fontSize: "11px", fontWeight: 800, color: "#16a34a", margin: "0 0 6px", letterSpacing: "0.06em" },
  contactPhone: { display: "block", fontSize: "14px", fontWeight: 700, color: "#111827", textDecoration: "none", marginBottom: "4px" },
  contactNone: { fontSize: "13px", color: "#9ca3af", margin: 0, fontStyle: "italic" },
  contactBio: { fontSize: "13px", color: "#4b5563", margin: "6px 0 0", fontStyle: "italic", lineHeight: 1.5 },
  compatBarWrap: { marginTop: "4px" },
  compatBarBg: { height: "6px", background: "#f3f4f6", borderRadius: "3px", overflow: "hidden" },
  compatBarFill: { height: "100%", borderRadius: "3px", transition: "width 0.6s ease" },
  sharedTagsWrap: { borderTop: "1px solid #f3f4f6", paddingTop: "10px" },
  sharedTagsTitle: { fontSize: "11px", fontWeight: 800, color: "#9ca3af", margin: "0 0 8px", letterSpacing: "0.06em" },
  sharedTags: { display: "flex", flexWrap: "wrap", gap: "6px" },
  sharedTag: { background: "#f0fdf4", color: "#16a34a", border: "1px solid #bbf7d0", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 },
  emptyCard: { background: "white", borderRadius: "16px", border: "1px solid #e5e7eb", padding: "48px 32px", textAlign: "center" },
  emptyIllustration: { fontSize: "52px", marginBottom: "16px" },
  emptyTitle: { fontSize: "18px", fontWeight: 800, color: "#111827", margin: "0 0 8px" },
  emptySub: { fontSize: "14px", color: "#9ca3af", lineHeight: 1.7, margin: "0 0 24px", maxWidth: "400px", marginLeft: "auto", marginRight: "auto" },
  centered: { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 20px", gap: "16px", textAlign: "center" },
  spinner: { width: "32px", height: "32px", border: "3px solid #e6f4f1", borderTop: "3px solid #0f766e", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
};
