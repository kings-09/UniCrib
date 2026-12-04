

export const INSTITUTIONS = [
  "Harare Institute of Technology (HIT)",
  "University of Zimbabwe (UZ)",
  "Belvedere Teachers College (BTTC)",
  "TelOne Centre for Learning",
  "Midlands State University – Harare Campus",
  "Zimbabwe Open University (ZOU)",
  "Other",
];

export const STEPS_STUDENT  = ["Account", "Personal", "Academic"];

export const STEPS_LANDLORD = ["Account", "Personal", "Business"];

// Password requirements checker
export const PW_RULES = [
  { id: "len",   label: "At least 8 characters",        test: pw => pw.length >= 8 },
  { id: "lower", label: "One lowercase letter (a–z)",   test: pw => /[a-z]/.test(pw) },
  { id: "upper", label: "One uppercase letter (A–Z)",   test: pw => /[A-Z]/.test(pw) },
  { id: "digit", label: "One number (0–9)",             test: pw => /[0-9]/.test(pw) },
];
