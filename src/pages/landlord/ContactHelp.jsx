import { useState } from "react";
import { supabase } from "../../supabaseClient";
import Ico from "../../components/Ico";

export function ContactHelp() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;
    setSending(true);

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("contact_messages").insert([{
      user_id: user?.id || null,
      name: name.trim() || "Anonymous",
      message: message.trim(),
      created_at: new Date().toISOString(),
    }]);

    if (error) {
      alert("Failed to send message. Please contact us directly.");
    } else {
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setMessage("");
        setName("");
        setOpen(false);
      }, 3000);
    }

    setSending(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed", bottom: "24px", right: "24px", zIndex: 1000,
          width: "52px", height: "52px", borderRadius: "50%",
          background: "#0f766e",
          border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(15,118,110,0.4)",
          fontSize: "22px", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.2s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        title="Help & Contact"
      >
        <Ico e="💬" />
      </button>

      {open && (
        <div
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
            zIndex: 2000, display: "flex", alignItems: "flex-end",
            justifyContent: "flex-end", padding: "24px",
          }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{
              background: "white", borderRadius: "20px", padding: "28px",
              width: "100%", maxWidth: "380px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
              display: "flex", flexDirection: "column", gap: "16px",
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "18px", fontWeight: 900, color: "#111827" }}>
                  <Ico e="💬" /> Help & Contact
                </h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#9ca3af" }}>
                  We usually respond within a few hours
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#9ca3af", padding: "0" }}
              ><Ico e="✕" /></button>
            </div>

            <div style={{
              background: "#f4faf8", borderRadius: "12px", padding: "14px 16px",
              display: "flex", flexDirection: "column", gap: "8px",
            }}>
              <p style={{ margin: 0, fontSize: "12px", fontWeight: 800, color: "#0f766e", letterSpacing: "0.06em" }}>
                REACH US DIRECTLY
              </p>
              <a href="tel:+263786206633"
                style={{ display: "flex", alignItems: "center", gap: "8px", color: "#111827", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
                <Ico e="📞" /> +263 78 620 6633
              </a>
              <a href="mailto:kinglevchanda@gmail.com" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#0f766e", textDecoration: "none", fontSize: "14px", fontWeight: 600, wordBreak: "break-all" }}>
                <Ico e="✉" /> kinglevchanda@gmail.com
              </a>
            </div>

            {!sent ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <p style={{ margin: 0, fontSize: "12px", fontWeight: 800, color: "#9ca3af", letterSpacing: "0.06em" }}>
                    OR SEND A MESSAGE
                  </p>
                  <input
                    style={{
                      padding: "10px 14px", borderRadius: "10px",
                      border: "1.5px solid #e5e7eb", fontSize: "14px",
                      outline: "none", fontFamily: "inherit",
                    }}
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                  <textarea
                    style={{
                      padding: "10px 14px", borderRadius: "10px",
                      border: "1.5px solid #e5e7eb", fontSize: "14px",
                      outline: "none", fontFamily: "inherit",
                      minHeight: "100px", resize: "vertical",
                    }}
                    placeholder="Describe your issue or question…"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleSend}
                  disabled={sending || !message.trim()}
                  style={{
                    padding: "12px", borderRadius: "12px", border: "none",
                    background: message.trim()
                      ? "#0f766e"
                      : "#e5e7eb",
                    color: message.trim() ? "white" : "#9ca3af",
                    fontWeight: 800, fontSize: "15px", cursor: message.trim() ? "pointer" : "not-allowed",
                  }}
                >
                  {sending ? "Sending…" : "Send Message "}
                </button>
              </>
            ) : (
              <div style={{
                textAlign: "center", padding: "24px 0",
                display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
              }}>
                <span style={{ fontSize: "40px" }}><Ico e="✅" /></span>
                <p style={{ margin: 0, fontWeight: 800, color: "#111827", fontSize: "16px" }}>Message sent!</p>
                <p style={{ margin: 0, fontSize: "13px", color: "#9ca3af" }}>We'll get back to you soon.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
