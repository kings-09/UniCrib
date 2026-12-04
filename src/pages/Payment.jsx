import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { useState, useEffect, useRef } from "react";
import Ico from "../components/Ico";
import { METHODS } from "./payment/constants";
import { S } from "./payment/styles";
import { Row } from "./payment/Row";

export default function Payment() {
  const { bookingId } = useParams();
  const navigate      = useNavigate();

  const [booking,       setBooking]       = useState(null);
  const [propertyTitle, setPropertyTitle] = useState("");
  const [depositAmount, setDepositAmount] = useState("0.00");
  const [method,        setMethod]        = useState("");
  const [phone,         setPhone]         = useState("");
  const [email,         setEmail]         = useState("");
  const [loading,       setLoading]       = useState(false);
  const [pageLoading,   setPageLoading]   = useState(true);
  const [error,         setError]         = useState("");
  const [stage,         setStage]         = useState("form");   // form | awaiting | success | failed
  const [instructions,  setInstructions]  = useState("");
  const [pollCount,     setPollCount]     = useState(0);
  const pollRef = useRef(null);

  // ── Fetch booking details ─────────────────────────────────────────────
  useEffect(() => {
    const load = async () => {
      const { data: b } = await supabase
        .from("booking_requests")
        .select("*, properties(price, title)")
        .eq("id", bookingId)
        .single();

      if (b) {
        setBooking(b);
        setPropertyTitle(b.properties?.title || "Property");
        setDepositAmount(((b.properties?.price || 0) * 0.2).toFixed(2));
        if (b.payment_status === "paid") setStage("success");
      }

      // Pre-fill email from logged-in user
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) setEmail(user.email);

      setPageLoading(false);
    };
    load();
  }, [bookingId]);

  // ── Polling loop ──────────────────────────────────────────────────────
  const startPolling = () => {
    let count = 0;
    pollRef.current = setInterval(async () => {
      count++;
      setPollCount(count);

      // Give up after 2 minutes (24 × 5s)
      if (count > 24) {
        clearInterval(pollRef.current);
        setStage("failed");
        setError("Payment timed out. Please try again.");
        return;
      }

      try {
        const { data: { session } } = await supabase.auth.getSession();
        const res = await fetch(
          `${process.env.REACT_APP_SUPABASE_URL}/functions/v1/paynow-initiate`,
          {
            method:  "POST",
            headers: {
              "Content-Type":  "application/json",
              "Authorization": `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ action: "poll", booking_id: bookingId }),
          }
        );
        const data = await res.json();

        if (data.paid) {
          clearInterval(pollRef.current);
          // Delete all other pending/approved requests for this student
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            const { data: allReqs } = await supabase
              .from("booking_requests")
              .select("id")
              .eq("student_id", user.id)
              .neq("id", bookingId)
              .in("status", ["pending", "approved"]);
            if (allReqs?.length) {
              await supabase
                .from("booking_requests")
                .delete()
                .in("id", allReqs.map(r => r.id));
            }
          }
          setStage("success");
        } 
        else if (data.status === "cancelled" || data.status === "failed") {
          clearInterval(pollRef.current);
          setStage("failed");
          setError("Payment was cancelled or failed. Please try again.");
        }
      } catch {
        // Network error — keep polling
      }
    }, 5000);
  };

  useEffect(() => () => clearInterval(pollRef.current), []);

  // ── Submit payment ────────────────────────────────────────────────────
  const handlePay = async () => {
    setError("");

    if (!method)  return setError("Please select a payment method.");
    if (!phone.replace(/\s/g, "") || phone.replace(/\D/g, "").length < 9)
      return setError("Please enter a valid mobile number.");
    if (!email || !email.includes("@"))
      return setError("Please enter your email address.");

    if (booking?.status !== "approved")
      return setError("This booking is not approved for payment.");
    if (booking?.payment_status === "paid")
      return setError("This booking has already been paid.");

    setLoading(true);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(
        `${process.env.REACT_APP_SUPABASE_URL}/functions/v1/paynow-initiate`,
        {
          method:  "POST",
          headers: {
            "Content-Type":  "application/json",
            "Authorization": `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            action:     "initiate",
            booking_id: bookingId,
            phone:      phone.replace(/\s/g, ""),
            method,
            email,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || "Payment initiation failed. Please try again.");
        setLoading(false);
        return;
      }

      setInstructions(data.instructions);
      setStage("awaiting");
      startPolling();
    } catch {
      setError("Something went wrong. Please check your connection and try again.");
    }

    setLoading(false);
  };

  const selectedMethod = METHODS.find(m => m.id === method);

  // ── Loading ───────────────────────────────────────────────────────────
  if (pageLoading) {
    return (
      <div style={S.page}>
        <div style={S.centred}>
          <div style={S.spinner} />
          <p style={{ color: "#0f766e", fontWeight: 600 }}>Loading payment details…</p>
        </div>
      </div>
    );
  }

  // ── Success ───────────────────────────────────────────────────────────
  if (stage === "success") {
    return (
      <div style={S.page}>
        <div style={S.card}>
          <div style={S.successIcon}><Ico e="✅" /></div>
          <h2 style={S.cardTitle}>Payment Confirmed!</h2>
          <p style={S.cardSub}>
            Your deposit of <strong>${depositAmount}</strong> for{" "}
            <strong>{propertyTitle}</strong> has been received.
          </p>
          <div style={S.successDetails}>
            <Row label="Amount paid"     value={`$${depositAmount}`} />
            <Row label="Property"        value={propertyTitle} />
            <Row label="Booking status"  value="Confirmed" />
          </div>
          <p style={S.successNote}>
            The landlord has been notified. You will receive move-in instructions shortly.
          </p>
          <button style={S.primaryBtn} onClick={() => navigate("/dashboard")}>
            Back to Dashboard →
          </button>
        </div>
      </div>
    );
  }

  // ── Failed ────────────────────────────────────────────────────────────
  if (stage === "failed") {
    return (
      <div style={S.page}>
        <div style={S.card}>
          <div style={S.failIcon}><Ico e="❌" /></div>
          <h2 style={S.cardTitle}>Payment Failed</h2>
          <p style={S.cardSub}>{error || "The payment was not completed."}</p>
          <button style={S.primaryBtn} onClick={() => { setStage("form"); setError(""); }}>
            Try Again
          </button>
          <button style={S.ghostBtn} onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ── Awaiting ──────────────────────────────────────────────────────────
  if (stage === "awaiting") {
    return (
      <div style={S.page}>
        <div style={S.card}>
          <div style={S.awaitingIcon}>
            {selectedMethod?.icon || <Ico e="📱" />}
          </div>
          <h2 style={S.cardTitle}>Awaiting Payment</h2>
          <p style={S.cardSub}>
            A payment request of <strong>${depositAmount}</strong> has been sent to{" "}
            <strong>{phone}</strong>
          </p>

          <div style={S.instructionBox}>
            <p style={S.instructionTitle}><Ico e="📋" /> Instructions</p>
            <p style={S.instructionText}>{instructions}</p>
          </div>

          <div style={S.pollingRow}>
            <div style={S.pollDot} />
            <span style={S.pollText}>
              Checking payment status… ({pollCount * 5}s)
            </span>
          </div>

          <div style={S.timerBar}>
            <div style={{
              ...S.timerFill,
              width: `${Math.min((pollCount / 24) * 100, 100)}%`,
              background: pollCount > 18 ? "#ef4444" : "#0f766e",
            }} />
          </div>
          <p style={S.timerHint}>
            {pollCount < 24
              ? `Payment window: ${120 - pollCount * 5}s remaining`
              : "Payment window expired"}
          </p>

          <button
            style={S.ghostBtn}
            onClick={() => { clearInterval(pollRef.current); setStage("form"); }}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────
  return (
    <div style={S.page}>
      <div style={S.card}>
        {/* Header */}
        <div style={S.header}>
          <button style={S.backBtn} onClick={() => navigate("/dashboard")}>← Back</button>
          <span style={S.logo}><Ico e="🏠" /> UniCrib</span>
          <span />
        </div>

        <h2 style={S.cardTitle}>Pay Deposit</h2>
        <p style={S.cardSub}>Secure your booking with a 20% deposit</p>

        {/* Summary */}
        <div style={S.summaryBox}>
          <div style={S.summaryRow}>
            <span style={S.summaryLabel}>Property</span>
            <span style={S.summaryValue}>{propertyTitle}</span>
          </div>
          <div style={S.summaryRow}>
            <span style={S.summaryLabel}>Monthly rent</span>
            <span style={S.summaryValue}>${booking?.properties?.price}/mo</span>
          </div>
          <div style={{ ...S.summaryRow, borderTop: "1px solid #e5e7eb", paddingTop: "10px", marginTop: "4px" }}>
            <span style={{ ...S.summaryLabel, fontWeight: 800, color: "#111827" }}>Deposit (20%)</span>
            <span style={{ ...S.summaryValue, fontSize: "20px", fontWeight: 900, color: "#0f766e" }}>
              ${depositAmount}
            </span>
          </div>
        </div>

        {/* Method selection */}
        <p style={S.sectionLabel}>Payment Method</p>
        <div style={S.methodGrid}>
          {METHODS.map(m => (
            <button
              key={m.id}
              type="button"
              style={{
                ...S.methodBtn,
                background:   method === m.id ? m.color  : "white",
                borderColor:  method === m.id ? m.border : "#e5e7eb",
                boxShadow:    method === m.id ? `0 0 0 3px ${m.border}33` : "none",
              }}
              onClick={() => { setMethod(m.id); setError(""); }}
            >
              <span style={{ fontSize: "28px" }}>{m.icon}</span>
              <span style={{ ...S.methodLabel, color: method === m.id ? m.accent : "#374151" }}>
                {m.label}
              </span>
            </button>
          ))}
        </div>

        {/* Phone input */}
        {method && (
          <div style={S.fieldWrap}>
            <label style={S.fieldLabel}>{selectedMethod.hint}</label>
            <div style={S.phoneWrap}>
              <span style={S.phonePrefix}>+263</span>
              <input
                style={S.phoneInput}
                type="tel"
                placeholder={selectedMethod.placeholder}
                value={phone}
                onChange={e => setPhone(e.target.value)}
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Email */}
        {method && (
          <div style={S.fieldWrap}>
            <label style={S.fieldLabel}>Email address (for receipt)</label>
            <input
              style={S.input}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={S.errorBox}><Ico e="⚠" /> {error}</div>
        )}

        {/* Pay button */}
        <button
          style={{ ...S.primaryBtn, ...(loading || !method ? S.disabledBtn : {}) }}
          onClick={handlePay}
          disabled={loading || !method}
        >
          {loading
            ? "Initiating payment…"
            : `Pay $${depositAmount} via ${selectedMethod?.label || "..."}`}
        </button>

        <p style={S.secureNote}>
          <Ico e="🔒" /> Payments processed securely via Paynow Zimbabwe
        </p>
      </div>
    </div>
  );
}
