import Ico from "../../components/Ico";

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&auto=format&fit=crop&q=80",
];

export const FEATURES = [
  {
    icon: <Ico e="🔍" />,
    title: "Smart Search",
    desc: "Filter by price, institution proximity, and availability — find the right place in seconds.",
  },
  {
    icon: <Ico e="📍" />,
    title: "Near Your Campus",
    desc: "See properties within walking distance of HIT, UZ, BTTC and more Harare institutions.",
  },
  {
    icon: <Ico e="🛡" />,
    title: "Verified Listings",
    desc: "Every property is reviewed and approved before going live. No scams, no surprises.",
  },
  {
    icon: <Ico e="💳" />,
    title: "Secure Payments",
    desc: "Pay your deposit safely through our platform. Full payment history at your fingertips.",
  },
  {
    icon: <Ico e="👥" />,
    title: "Roommate Matching",
    desc: "Find compatible flatmates studying at the same institution — coming soon.",
  },
  {
    icon: <Ico e="⭐" />,
    title: "Honest Reviews",
    desc: "Read real reviews from students who have lived there. Rate your own stay.",
  },
];

export const LISTINGS = [
  {
    img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&auto=format&fit=crop&q=80",
    title: "Modern Studio near HIT",
    price: 180,
    badge: "AVAILABLE",
    dist: "0.4 km from HIT",
  },
  {
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&auto=format&fit=crop&q=80",
    title: "Cosy 2-Bed Flat near UZ",
    price: 250,
    badge: "AVAILABLE",
    dist: "0.9 km from UZ",
  },
  {
    img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&auto=format&fit=crop&q=80",
    title: "En-Suite Room near BTTC",
    price: 130,
    badge: "FULL",
    dist: "0.2 km from BTTC",
  },
];

export const STEPS = [
  { n: "01", title: "Create your account", desc: "Sign up as a student or landlord in under a minute." },
  { n: "02", title: "Browse & filter", desc: "Search listings by campus, price range, and availability." },
  { n: "03", title: "Request & pay", desc: "Send a booking request and pay your deposit securely online." },
  { n: "04", title: "Move in!", desc: "Get approved, collect your keys, and settle into your new home." },
];
