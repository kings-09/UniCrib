import Ico from "../../components/Ico";

export const AMENITIES = [
  { key: "wifi",      label: "WiFi",          icon: <Ico e="📶" /> },
  { key: "water",     label: "Water",          icon: <Ico e="💧" /> },
  { key: "electric",  label: "Electricity",    icon: <Ico e="⚡" /> },
  { key: "kitchen",   label: "Kitchen",        icon: <Ico e="🍳" /> },
  { key: "laundry",   label: "Laundry",        icon: <Ico e="🧺" /> },
  { key: "parking",   label: "Parking",        icon: <Ico e="🚗" /> },
  { key: "security",  label: "Security",       icon: <Ico e="🔒" /> },
  { key: "furnished", label: "Furnished",      icon: <Ico e="🛋" /> },
  { key: "garden",    label: "Garden",         icon: <Ico e="🌿" /> },
  { key: "ac",        label: "Air Con",        icon: <Ico e="❄" /> },
  { key: "pool",      label: "Pool",           icon: <Ico e="🏊" /> },
];

export const PROPERTY_TYPES = [
  "Single Room", "Double Room", "En-suite Room",
  "Studio", "1-Bedroom Flat", "2-Bedroom Flat", "Shared House",
];

export const STEPS = [
  { label: "Details",   hint: "Title, type, price"       },
  { label: "Amenities", hint: "What's included"          },
  { label: "Location",  hint: "Map pin & address"        },
  { label: "Photos",    hint: "At least 3 clear photos"  },
  { label: "Ownership", hint: "Live photo of proof of ownership" },
];
