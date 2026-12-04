import Ico from "../../components/Ico";

export const SLEEP_LABELS = {
  early_bird: "Early bird",
  night_owl: "Night owl",
  flexible: "Flexible sleeper",
};

export const CLEAN_LABELS = {
  very_tidy: "Very tidy",
  moderate: "Moderate",
  relaxed: "Relaxed",
};

export const SOCIAL_LABELS = {
  quiet: "Quiet / studious",
  sociable: "Sociable",
  mixed: "Mixed social",
};

export function computeRoommateScore(a, b) {
  let score = 0;
  if (a?.institution && b?.institution && a.institution === b.institution) score += 30;
  if (a?.sleep_schedule && b?.sleep_schedule && a.sleep_schedule === b.sleep_schedule) score += 20;
  if (a?.cleanliness && b?.cleanliness && a.cleanliness === b.cleanliness) score += 20;
  if (a?.social_style && b?.social_style && a.social_style === b.social_style) score += 15;
  if (a?.smoking === b?.smoking) score += 10;
  if (a?.pets === b?.pets) score += 5;
  const sleepCompat = {
    early_bird: { flexible: 8 },
    night_owl:  { flexible: 8 },
    flexible:   { early_bird: 8, night_owl: 8 },
  };
  if (
    a?.sleep_schedule && b?.sleep_schedule &&
    a.sleep_schedule !== b.sleep_schedule &&
    sleepCompat[a.sleep_schedule]?.[b.sleep_schedule]
  ) {
    score += sleepCompat[a.sleep_schedule][b.sleep_schedule];
  }
  return score;
}

export function getSharedTags(a, b) {
  const tags = [];
  if (a?.institution && b?.institution && a.institution === b.institution) {
    tags.push({ icon: <Ico e="🎓" />, label: "Same institution" });
  }
  if (a?.sleep_schedule && b?.sleep_schedule && a.sleep_schedule === b.sleep_schedule) {
    tags.push({ icon: <Ico e="😴" />, label: SLEEP_LABELS[a.sleep_schedule] });
  }
  if (a?.cleanliness && b?.cleanliness && a.cleanliness === b.cleanliness) {
    tags.push({ icon: <Ico e="✨" />, label: CLEAN_LABELS[a.cleanliness] });
  }
  if (a?.social_style && b?.social_style && a.social_style === b.social_style) {
    tags.push({ icon: <Ico e="👥" />, label: SOCIAL_LABELS[a.social_style] });
  }
  if (a?.smoking === b?.smoking) {
    tags.push({ icon: <Ico e="🚬" />, label: a.smoking ? "Both smoke" : "Non-smoker" });
  }
  if (a?.pets === b?.pets) {
    tags.push({ icon: <Ico e="🐾" />, label: a.pets ? "Both have pets" : "No pets" });
  }
  return tags;
}

export function scoreMeta(score) {
  if (score >= 80) return { label: "Excellent match", color: "#16a34a", bg: "#dcfce7" };
  if (score >= 60) return { label: "Good match",      color: "#0f766e", bg: "#e6f4f1" };
  if (score >= 40) return { label: "Fair match",      color: "#d97706", bg: "#fef3c7" };
  return               { label: "Low match",          color: "#dc2626", bg: "#fee2e2" };
}

/* ─────────────────────────────────────────────────────────────
   MY ROOMMATES TAB
   Shows actual confirmed+paid roommates sharing your room.
   When someone else pays for your room (or you pay for theirs),
   they appear here with contact details + compatibility score.
───────────────────────────────────────────────────────────── */
