import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, useLocation } from "react-router-dom";
import Ico from "../components/Ico";
import { SuccessScreen } from "./addProperty/FormParts";
import { STEPS } from "./addProperty/constants";
import { S } from "./addProperty/styles";
import { StepVerification } from "./addProperty/StepVerification";
import { StepPhotos } from "./addProperty/StepPhotos";
import { StepLocation } from "./addProperty/StepLocation";
import { StepAmenities } from "./addProperty/StepAmenities";
import { StepDetails } from "./addProperty/StepDetails";

export default function AddProperty() {
  const navigate   = useNavigate();
  const location   = useLocation();
  const editData   = location.state?.property || null;   // existing property if editing
  const isEdit     = !!editData;

  const [step,      setStep]      = useState(1);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [submitted, setSubmitted] = useState(false);

  /* step 1 */
  const [title,        setTitle]        = useState(editData?.title        || "");
  const [propType,     setPropType]     = useState(editData?.property_type || "");
  const [genderPolicy, setGenderPolicy] = useState(editData?.gender_policy || "");
  const [description,  setDescription]  = useState(editData?.description  || "");
  const [price,        setPrice]        = useState(editData?.price        ? String(editData.price) : "");
  const [rooms,        setRooms]        = useState(editData?.rooms        ? String(editData.rooms) : "1");
  const [maxOccupants, setMaxOccupants] = useState(editData?.max_occupants ? String(editData.max_occupants) : "1");
  const [amenities, setAmenities] = useState(editData?.amenities || []);
  const [address,  setAddress]  = useState(editData?.address || "");
  const [location2, setLocation2] = useState(
    editData?.latitude && editData?.longitude
      ? { lat: editData.latitude, lng: editData.longitude }
      : null
  );
  const [existingUrls, setExistingUrls] = useState(editData?.image_urls || []);
  const [images,       setImages]       = useState([]);
  const [previews,     setPreviews]     = useState([]);
  const [ownershipPhoto, setOwnershipPhoto] = useState(null);
  const [ownershipFile,  setOwnershipFile]  = useState(null);

  useEffect(() => () => previews.forEach(URL.revokeObjectURL), [previews]);

  const toggleAmenity = (key) =>
    setAmenities(p => p.includes(key) ? p.filter(k => k !== key) : [...p, key]);

  const handleImages = (e) => {
    const files = [...e.target.files];
    if (existingUrls.length + images.length + files.length > 10) {
      setError("Maximum 10 photos allowed."); return;
    }
    setImages(p => [...p, ...files]);
    setPreviews(p => [...p, ...files.map(f => URL.createObjectURL(f))]);
    setError("");
  };

  const removeExistingUrl = (idx) => {
    setExistingUrls(p => p.filter((_, i) => i !== idx));
  };

  const removeImage = (idx) => {
    URL.revokeObjectURL(previews[idx]);
    setImages(p => p.filter((_, i) => i !== idx));
    setPreviews(p => p.filter((_, i) => i !== idx));
  };

  const handleFindLocation = async () => {
    if (!address.trim()) { setError("Enter an address first."); return; }
    setError("");
    try {
      const search = async (q) => {
        const r = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&countrycodes=zw&limit=1&q=${encodeURIComponent(q)}`
        );
        return r.json();
      };
      let data = await search(address);
      if (!data.length) data = await search(address.replace(/[0-9]/g, "").trim());
      if (data.length) {
        setLocation2({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) });
      } else {
        setError("Address not found — click the map to pin manually.");
      }
    } catch {
      setError("Error finding location — click the map to pin manually.");
    }
  };

  const validate = () => {
    if (step === 1) {
      if (!title.trim())   return "Please enter a property title.";
      if (!propType)       return "Please select a property type.";
      if (!genderPolicy) return "Please select who this property is for.";
      if (!description.trim() || description.trim().length < 30)
        return "Please write a description (at least 30 characters).";
      if (!price || isNaN(Number(price)) || Number(price) <= 0)
        return "Please enter a valid monthly price.";
      if (!rooms || Number(rooms) < 1)
        return "Please enter the number of rooms (minimum 1).";
    }

    if (step === 2) {
      if (amenities.length === 0)
        return "Please select at least one amenity.";
    }

    if (step === 3) {
      if (!location2)
        return "Please pin your property location on the map.";
    }

    if (step === 4) {
      if (existingUrls.length + images.length < 3)
        return "Please have at least 3 photos of the property.";
    }

    if (step === 5) {
      if (!ownershipFile)
        return "Please take a live photo of your proof of ownership document.";
    }
    return "";
  };

  const next = () => {
    const err = validate();
    if (err) { setError(err); return; }
    setError("");
    setStep(s => s + 1);
  };

  const back = () => { setError(""); setStep(s => s - 1); };

  const handleSubmit = async () => {
    const err = validate();
    if (err) { setError(err); return; }
    setLoading(true);
    setError("");

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setError("You must be logged in."); setLoading(false); return; }

      const { data: profile } = await supabase
        .from("user_profiles")
        .select("verification_status")
        .eq("id", user.id)
        .single();

      if (profile?.verification_status !== "verified") {
        setError("You must complete identity verification before listing properties.");
        setLoading(false);
        return;
      }

      // Upload any new image files
      let newUrls = [];
      for (const img of images) {
        const fileName = `${user.id}-${Date.now()}-${img.name}`;
        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(fileName, img);
        if (uploadError) { setError(uploadError.message); setLoading(false); return; }
        const { data } = supabase.storage.from("property-images").getPublicUrl(fileName);
        newUrls.push(data.publicUrl);
      }

      // Upload proof of ownership
      let ownershipUrl = null;
      if (ownershipFile) {
        const fileName = `ownership-${user.id}-${Date.now()}.jpg`;
        const { error: ownershipUploadError } = await supabase.storage
          .from("property-images")
          .upload(fileName, ownershipFile, { contentType: "image/jpeg" });
        if (ownershipUploadError) { setError(ownershipUploadError.message); setLoading(false); return; }
        const { data: ownershipData } = supabase.storage.from("property-images").getPublicUrl(fileName);
        ownershipUrl = ownershipData.publicUrl;
      }

      // Combine kept existing URLs with newly uploaded ones
      const finalImageUrls = [...existingUrls, ...newUrls];

      const propertyPayload = {
        title:         title.trim(),
        description:   description.trim(),
        price:         Number(price),
        latitude:      location2.lat,
        longitude:     location2.lng,
        image_urls:    finalImageUrls,
        property_type: propType,
        gender_policy: genderPolicy,
        rooms:         Number(rooms),
        max_occupants: Number(maxOccupants),
        amenities,
        address:       address.trim(),
        ownership_proof_url: ownershipUrl,
      };

      if (isEdit) {
        // UPDATE — also clear rejection and resubmit for review
        const { error: updateError } = await supabase
          .from("properties")
          .update({
            ...propertyPayload,
            is_approved:      false,
            rejection_reason: null,
            reviewed_at:      null,
            admin_notes:      null,
          })
          .eq("id", editData.id);

        if (updateError) { setError(updateError.message); setLoading(false); return; }

      } else {
        // INSERT new property
        const { data: insertedProperty, error: insertError } = await supabase
          .from("properties")
          .insert([{ ...propertyPayload, user_id: user.id, is_full: false, is_approved: false }])
          .select()
          .single();

        if (insertError) { setError(insertError.message); setLoading(false); return; }

        const roomsToInsert = Array.from({ length: Number(rooms) }, (_, i) => ({
          property_id:       insertedProperty.id,
          room_number:       `Room ${i + 1}`,
          max_occupants:     Number(maxOccupants),
          current_occupants: 0,
          is_occupied:       false,
        }));

        const { error: roomError } = await supabase
          .from("property_rooms")
          .insert(roomsToInsert);

        if (roomError) { setError(roomError.message); setLoading(false); return; }
      }

      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  if (submitted) return (
    <SuccessScreen
      isEdit={isEdit}
      onBack={() => navigate("/dashboard")}
    />
  );

  const progress = ((step - 1) / STEPS.length) * 100;

  return (
    <div style={S.page}>
      {/* ── TOP BAR ── */}
      <header style={S.topBar}>
        <button style={S.backLink} onClick={() => navigate("/dashboard")}>
          <span style={S.backArrow}>←</span> Dashboard
        </button>
        <span style={S.topBarLogo}><Ico e="🏠" /> {isEdit ? "Edit Property" : "Add Property"}</span>
        <div style={S.topBarRight}>
          <span style={S.stepCounter}>{step} / {STEPS.length}</span>
        </div>
      </header>

      {/* ── PROGRESS BAR ── */}
      <div style={S.progressTrack}>
        <div style={{ ...S.progressFill, width: `${progress}%` }} />
      </div>

      <div style={S.layout}>
        {/* ── LEFT SIDEBAR ── */}
        <aside style={S.sidebar}>
          <div style={S.sidebarInner}>
            <p style={S.sidebarHeading}>Your listing</p>

            {STEPS.map(({ label, hint }, i) => {
              const n      = i + 1;
              const done   = step > n;
              const active = step === n;
              return (
                <div key={label} style={S.stepItem}>
                  <div style={{
                    ...S.stepDot,
                    ...(done ? S.stepDotDone : active ? S.stepDotActive : {}),
                  }}>
                    {done ? <Ico e="✓" /> : n}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ ...S.stepName, ...(active ? { color: "#1a1a2e" } : {}) }}>{label}</p>
                    <p style={S.stepHint}>{hint}</p>
                  </div>
                  {n < STEPS.length && <div style={S.stepConnector} />}
                </div>
              );
            })}

            <div style={S.tipBox}>
              <p style={S.tipHead}><Ico e="💡" /> Quick tips</p>
              <p style={S.tipItem}><Ico e="✓" /> Use natural light for photos</p>
              <p style={S.tipItem}><Ico e="✓" /> Mention nearby landmarks</p>
              <p style={S.tipItem}><Ico e="✓" /> Set a competitive price</p>
              <p style={S.tipItem}><Ico e="✓" /> Pin the exact entrance</p>
            </div>
          </div>
        </aside>

        {/* ── MAIN FORM ── */}
        <main style={S.main}>
          <div style={S.card}>
            <div style={S.cardHeader}>
              <div>
                <h2 style={S.cardTitle}>{STEPS[step - 1].label}</h2>
                <p style={S.cardSub}>{STEPS[step - 1].hint}</p>
              </div>
              <div style={S.stepPill}>Step {step} of {STEPS.length}</div>
            </div>

            {/* ── STEP 1: Details ── */}
            {step === 1 && <StepDetails description={description} genderPolicy={genderPolicy} maxOccupants={maxOccupants} price={price} propType={propType} rooms={rooms} setDescription={setDescription} setGenderPolicy={setGenderPolicy} setMaxOccupants={setMaxOccupants} setPrice={setPrice} setPropType={setPropType} setRooms={setRooms} setTitle={setTitle} title={title} />}

            {/* ── STEP 2: Amenities ── */}
            {step === 2 && <StepAmenities amenities={amenities} toggleAmenity={toggleAmenity} />}

            {/* ── STEP 3: Location ── */}
            {step === 3 && <StepLocation address={address} handleFindLocation={handleFindLocation} location={location} location2={location2} setAddress={setAddress} setLocation2={setLocation2} />}

            {/* ── STEP 4: Photos ── */}
            {step === 4 && <StepPhotos existingUrls={existingUrls} handleImages={handleImages} images={images} previews={previews} removeExistingUrl={removeExistingUrl} removeImage={removeImage} />}

            {step === 5 && <StepVerification ownershipPhoto={ownershipPhoto} setOwnershipFile={setOwnershipFile} setOwnershipPhoto={setOwnershipPhoto} />}
            {/* ── ERROR ── */}
            {error && (
              <div style={S.errorBox}>
                <span><Ico e="⚠" /></span> {error}
              </div>
            )}

            {/* ── ACTIONS ── */}
            <div style={S.btnRow}>
              {step > 1 && (
                <button type="button" style={S.backBtn} onClick={back}>← Back</button>
              )}
              {step < STEPS.length ? (
                <button type="button" style={S.nextBtn} onClick={next}>
                  Continue →
                </button>
              ) : (
                <button
                  type="button"
                  style={{ ...S.nextBtn, ...(loading ? S.nextBtnLoading : {}) }}
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "Saving…" : isEdit ? "Save & Resubmit" : "Submit Listing"}
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
