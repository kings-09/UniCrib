import { useEffect, useRef, useState } from "react";
import Ico from "../../components/Ico";

/* ─── CAMERA CAPTURE ─── */
export function CameraCapture({ label, icon, photo, onCapture, onRetake, tips }) {
  const videoRef  = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOn,   setCameraOn]   = useState(false);
  const [camError,   setCamError]   = useState("");
  const [facingMode, setFacingMode] = useState("environment");

  /* ── KEY FIX: attach stream to video AFTER element is in DOM ── */
  const attachStream = (stream) => {
    streamRef.current = stream;
    // Use a small timeout to ensure the video element has rendered
    const tryAttach = (attempts = 0) => {
      if (videoRef.current) {
        videoRef.current.srcObject = null; // clear first
        videoRef.current.srcObject = stream;
        // Must call play() explicitly and handle the promise
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(err => {
            // Autoplay blocked — user must interact, usually fine on mobile
            console.warn("Video play() was prevented:", err);
          });
        }
      } else if (attempts < 10) {
        setTimeout(() => tryAttach(attempts + 1), 100);
      }
    };
    tryAttach();
  };

  const startCamera = async (mode) => {
    setCamError("");
    const facing = mode || facingMode;

    // Stop existing stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }

    setCameraOn(true); // mount video element first

    try {
      // Try with ideal constraints first
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facing }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
      } catch {
        // Fallback: minimal constraints (fixes black screen on some browsers)
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }
      attachStream(stream);
    } catch (err) {
      setCameraOn(false);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setCamError("Camera permission denied. Please allow camera access and try again.");
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        setCamError("No camera found on this device.");
      } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
        setCamError("Camera is in use by another app. Please close other apps and try again.");
      } else {
        setCamError("Could not start camera: " + err.message);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraOn(false);
  };

  const flipCamera = () => {
    const newMode = facingMode === "environment" ? "user" : "environment";
    setFacingMode(newMode);
    startCamera(newMode);
  };

  const capture = () => {
    const video  = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    // Use actual video dimensions
    const w = video.videoWidth  || 1280;
    const h = video.videoHeight || 720;
    canvas.width  = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, w, h);

    canvas.toBlob(blob => {
      if (!blob) { setCamError("Could not capture photo. Please try again."); return; }
      const url = URL.createObjectURL(blob);
      onCapture(blob, url);
      stopCamera();
    }, "image/jpeg", 0.92);
  };

  useEffect(() => () => stopCamera(), []);

  return (
    <div style={C.wrap}>
      <div style={C.tipsCard}>
        <p style={C.tipsTitle}><Ico e="📋" /> Requirements</p>
        {tips.map((t, i) => (
          <div key={i} style={C.tip}><span style={C.tipDot}><Ico e="✓" /></span><span style={{ fontSize: "13px", color: "#374151" }}>{t}</span></div>
        ))}
      </div>

      {photo ? (
        <div style={C.previewWrap}>
          <img src={photo} alt={label} style={C.previewImg} />
          <div style={C.previewOverlay}><span style={C.previewCheck}><Ico e="✅" /> {label} captured</span></div>
          <button style={C.retakeBtn} onClick={() => { onRetake(); setCamError(""); }}><Ico e="🔄" /> Retake</button>
        </div>
      ) : cameraOn ? (
        <div style={C.cameraWrap}>
          {/* ── KEY FIX: autoPlay + playsInline + muted all required ── */}
          <video
            ref={videoRef}
            style={C.video}
            autoPlay
            playsInline
            muted
            onLoadedMetadata={() => {
              // Extra safety: play once metadata is loaded
              videoRef.current?.play().catch(() => {});
            }}
          />
          <div style={C.viewfinder} />
          {camError && <div style={C.camErrBox}><Ico e="⚠" /> {camError}</div>}
          <div style={C.cameraControls}>
            <button style={C.flipBtn} onClick={flipCamera} title="Flip camera"><Ico e="🔄" /></button>
            <button style={C.captureBtn} onClick={capture}><div style={C.captureInner} /></button>
            <button style={C.cancelBtn} onClick={stopCamera}><Ico e="✕" /></button>
          </div>
          <p style={C.cameraHint}>Tap the white button to capture</p>
        </div>
      ) : (
        <div style={C.promptWrap}>
          <div style={C.promptIcon}>{icon}</div>
          <h3 style={C.promptTitle}>Take a photo of your {label}</h3>
          <p style={C.promptSub}>Your device camera will open. No files from storage are accepted.</p>
          {camError && <div style={C.errorBox}><Ico e="⚠" /> {camError}</div>}
          <button style={C.openCameraBtn} onClick={() => startCamera()}><Ico e="📷" /> Open Camera</button>
        </div>
      )}

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}

export const C = {
  wrap:       { display: "flex", flexDirection: "column", gap: "16px" },
  tipsCard:   { background: "#f7f9f8", border: "1px solid #e6f4f1", borderRadius: "12px", padding: "14px" },
  tipsTitle:  { fontSize: "12px", fontWeight: 800, color: "#0f766e", margin: "0 0 8px" },
  tip:        { display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "4px" },
  tipDot:     { color: "#16a34a", fontWeight: 700, fontSize: "12px", flexShrink: 0, marginTop: "1px" },
  promptWrap: { background: "#f9fafb", borderRadius: "14px", border: "2px dashed #e5e7eb", padding: "clamp(24px, 5vw, 40px) 20px", textAlign: "center" },
  promptIcon: { fontSize: "44px", marginBottom: "10px" },
  promptTitle:{ fontSize: "16px", fontWeight: 800, color: "#111827", margin: "0 0 6px" },
  promptSub:  { fontSize: "13px", color: "#9ca3af", margin: "0 0 18px" },
  errorBox:   { background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "10px 12px", color: "#dc2626", fontSize: "13px", margin: "0 0 14px" },
  openCameraBtn: { padding: "12px 26px", borderRadius: "12px", border: "none", background: "#0f766e", color: "white", fontWeight: 700, fontSize: "15px", cursor: "pointer" },
  /* ── Camera wrapper: use min-height instead of aspect-ratio for browser compat ── */
  cameraWrap: { position: "relative", borderRadius: "14px", overflow: "hidden", background: "#000", minHeight: "240px", display: "flex", alignItems: "center", justifyContent: "center" },
  video:      { width: "100%", height: "100%", minHeight: "240px", objectFit: "cover", display: "block" },
  viewfinder: { position: "absolute", inset: "10%", border: "2px solid rgba(255,255,255,0.5)", borderRadius: "10px", pointerEvents: "none" },
  camErrBox:  { position: "absolute", top: "44px", left: "10px", right: "10px", background: "rgba(127,29,29,0.92)", border: "1px solid rgba(252,165,165,0.8)", borderRadius: "8px", padding: "8px 12px", color: "white", fontSize: "12px", fontWeight: 600, zIndex: 5 },
  cameraControls: { position: "absolute", bottom: "14px", left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: "20px" },
  flipBtn:    { width: "44px", height: "44px", borderRadius: "50%", background: "rgba(0,0,0,0.55)", border: "none", color: "white", fontSize: "18px", cursor: "pointer" },
  captureBtn: { width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255,255,255,0.95)", border: "4px solid rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  captureInner: { width: "48px", height: "48px", borderRadius: "50%", background: "white", border: "3px solid #ccc" },
  cancelBtn:  { width: "44px", height: "44px", borderRadius: "50%", background: "rgba(0,0,0,0.55)", border: "none", color: "white", fontSize: "16px", cursor: "pointer" },
  cameraHint: { position: "absolute", top: "10px", left: 0, right: 0, textAlign: "center", color: "rgba(255,255,255,0.85)", fontSize: "12px", fontWeight: 600 },
  previewWrap:    { position: "relative", borderRadius: "14px", overflow: "hidden" },
  previewImg:     { width: "100%", display: "block" },
  previewOverlay: { position: "absolute", top: "10px", left: "10px", background: "rgba(0,0,0,0.65)", borderRadius: "8px", padding: "5px 10px" },
  previewCheck:   { color: "white", fontSize: "12px", fontWeight: 700 },
  retakeBtn:      { position: "absolute", bottom: "10px", right: "10px", padding: "7px 14px", borderRadius: "9px", border: "none", background: "rgba(0,0,0,0.7)", color: "white", fontWeight: 700, fontSize: "12px", cursor: "pointer" },
};
