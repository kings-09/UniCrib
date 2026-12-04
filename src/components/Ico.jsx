import {
  Home, CheckCircle2, Check, AlertTriangle, X, XCircle, Hourglass, ClipboardList,
  MapPin, Users, GraduationCap, Search, ShieldCheck, PartyPopper, Star, Lock, Sofa,
  Handshake, Camera, User, FileText, Save, Crown, LogOut, Sparkles, RefreshCw,
  PawPrint, CreditCard, IdCard, Cigarette, CigaretteOff, Menu, Wifi, Droplets, Zap,
  CookingPot, WashingMachine, Car, Leaf, Snowflake, Waves, Lightbulb, PenLine,
  ArrowLeft, Plus, Trash2, Clock, Circle, MessageCircle, Phone, EyeOff, Eye, Wallet,
  BookOpen, Moon, StickyNote, Mail, Send, Smartphone, AlarmClock, Siren, Navigation,
  BedDouble, PhoneOff, Sunrise, MoonStar, ThumbsUp, Smile, Scale, Square,
} from "lucide-react";

// Maps the emoji that used to appear in the UI to a proper icon.
const MAP = {
  "🏠": Home, "🏡": Home, "✅": CheckCircle2, "✓": Check, "⚠": AlertTriangle,
  "✕": X, "✗": X, "❌": XCircle, "⏳": Hourglass, "📋": ClipboardList, "📍": MapPin,
  "👥": Users, "🎓": GraduationCap, "🔍": Search, "🛡": ShieldCheck, "🎉": PartyPopper,
  "⭐": Star, "🔒": Lock, "🛋": Sofa, "🤝": Handshake, "📷": Camera, "📸": Camera,
  "👤": User, "👧": User, "👦": User, "📄": FileText, "💾": Save, "👑": Crown,
  "🚪": LogOut, "✨": Sparkles, "🔄": RefreshCw, "🐾": PawPrint, "💳": CreditCard,
  "🪪": IdCard, "🚬": Cigarette, "🚭": CigaretteOff, "☰": Menu, "📶": Wifi,
  "💧": Droplets, "⚡": Zap, "🍳": CookingPot, "🧺": WashingMachine, "🚗": Car,
  "🌿": Leaf, "❄": Snowflake, "🏊": Waves, "💡": Lightbulb, "📝": PenLine,
  "👈": ArrowLeft, "➕": Plus, "🗑": Trash2, "🕐": Clock, "🔴": Circle, "🟢": Circle,
  "💬": MessageCircle, "📞": Phone, "🙈": EyeOff, "👁": Eye, "💰": Wallet,
  "📚": BookOpen, "😴": Moon, "🗒": StickyNote, "✉": Mail, "🚀": Send,
  "📱": Smartphone, "⏰": AlarmClock, "🚨": Siren, "🧭": Navigation, "🛏": BedDouble,
  "📬": Mail, "📵": PhoneOff, "🌅": Sunrise, "🦉": MoonStar, "👌": ThumbsUp,
  "😌": Smile, "⚖": Scale, "☐": Square,
};

// Status dots keep their meaning through colour (filled circles).
const FILLED = { "🔴": "#dc2626", "🟢": "#16a34a" };

const normalise = (e) => e.replace(/[️‍]/g, "");

/**
 * <Ico e="🏠" /> renders the matching line icon. Size follows the surrounding
 * font size so it scales with whatever text/heading it sits in.
 */
export default function Ico({ e, size = "1.1em", strokeWidth = 2, style, ...rest }) {
  const key = normalise(e);
  const Icon = MAP[key];
  if (!Icon) return null;
  const fill = FILLED[key];
  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      color={fill}
      fill={fill}
      aria-hidden="true"
      style={{ verticalAlign: "-0.15em", flexShrink: 0, ...style }}
      {...rest}
    />
  );
}

/** Row of filled amber stars, e.g. <Stars n={4} />. */
export function Stars({ n = 0 }) {
  return (
    <span style={{ display: "inline-flex", gap: 2, verticalAlign: "middle" }}>
      {Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => (
        <Star key={i} size="1em" color="#f59e0b" fill="#f59e0b" aria-hidden="true" />
      ))}
    </span>
  );
}
