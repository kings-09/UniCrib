import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import { sharedStyles as S, ResponsiveSidebar } from "../components/DashboardShared";
import { ContactHelp } from "./landlord/ContactHelp";
import Ico from "../components/Ico";
import { computeRoommateScore, getSharedTags } from "./student/roommateUtils";
import { MyRoommates } from "./student/MyRoommates";
import { StudentProfile } from "./student/StudentProfile";
import { PropertyModal } from "./student/PropertyModal";
import { RentTab } from "./student/RentTab";
import { RequestsTab } from "./student/RequestsTab";
import { AccommodationsTab } from "./student/AccommodationsTab";
import { OverviewTab } from "./student/OverviewTab";

function StudentDashboard({ user: propUser }) {
  const [properties,       setProperties]       = useState([]);
  const [myRequests,       setMyRequests]       = useState([]);
  const [activeTab,        setActiveTab]        = useState("overview");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [modalImageIndex,  setModalImageIndex]  = useState(0);
  const [rating,           setRating]           = useState("");
  const [comment,          setComment]          = useState("");
  const [searchText,       setSearchText]       = useState("");
  const [minPrice,         setMinPrice]         = useState("");
  const [maxPrice,         setMaxPrice]         = useState("");
  const [selectedInstitution, setSelectedInstitution] = useState(null);
  const [userName,         setUserName]         = useState("Student");
  const [propertyRooms,    setPropertyRooms]    = useState([]);
  const [selectedRoom,     setSelectedRoom]     = useState(null);
  const [loadingRooms,     setLoadingRooms]     = useState(false);
  const [currentStudentProfile, setCurrentStudentProfile] = useState(null);
  const [roommateSuggestions, setRoommateSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [profileIncomplete, setProfileIncomplete] = useState(false);
  const navigate = useNavigate();

  const institutions = [
    { name: "HIT",                          lat: -17.838612085884538, lng: 31.00754812976993  },
    { name: "University of Zimbabwe (UZ)",  lat: -17.78183175506087,  lng: 31.054553899064153 },
    { name: "Belvedere Teachers College (BTTC)", lat: -17.834281716986226, lng: 31.013810429768224 },
    { name: "TelOne Centre for Learning",   lat: -17.82851272662669,  lng: 31.021959299082567 },
    { name: "MSU Harare Campus",            lat: -17.828963366847574, lng: 31.040472445107934 },
  ];

  useEffect(() => {
    const fetchAll = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("user_profiles")
        .select("full_name")
        .eq("id", user.id)
        .single();
      if (profile?.full_name) setUserName(profile.full_name);

      const { data: props } = await supabase
        .from("properties")
        .select("*, reviews(*)")
        .eq("is_approved", true);
      setProperties(props || []);

      const { data: reqs } = await supabase
        .from("booking_requests")
        .select("*, properties(title), property_rooms(room_number), payment_deadline, warnings_sent")
        .eq("student_id", user.id);
      setMyRequests(reqs || []);
    };

    fetchAll();

    const channel = supabase
      .channel("booking-updates")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "booking_requests" }, (payload) => {
        const updated = payload.new;
        setMyRequests(prev => prev.map(r => r.id === updated.id ? { ...r, ...updated } : r));
        if (updated.status === "approved" && updated.payment_status !== "paid") {
          alert("Your booking request was approved! Please pay the deposit to confirm your room.");
        }
        if (updated.payment_status === "paid") {
          alert("Payment confirmed! Your room is secured.");
        }
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const cancelRequest = async (reqId) => {
    if (!window.confirm("Cancel this booking request?")) return;
    await supabase.from("booking_requests").delete().eq("id", reqId);
    setMyRequests(prev => prev.filter(r => r.id !== reqId));
  };

  const fetchRooms = async (propertyId) => {
    setLoadingRooms(true);
    setSelectedRoom(null);
    setPropertyRooms([]);

    const { data, error } = await supabase
      .from("property_rooms")
      .select("*")
      .eq("property_id", propertyId)
      .order("room_number");

    if (error) {
      console.error(error);
      setPropertyRooms([]);
      setLoadingRooms(false);
      return [];           // ← return empty array on error
    }

    setPropertyRooms(data || []);
    setLoadingRooms(false);
    return data || [];     // ← return the data
  };

  const openProperty = async (p) => {
    setSelectedProperty(p);
    setModalImageIndex(0);
    setSelectedRoom(null);
    setSelectedMatch(null);

    const freshProfile = await fetchCurrentStudentProfile();

    // Fetch rooms first, get the data back directly
    const rooms = await fetchRooms(p.id);

    // Pass rooms data directly so suggestions don't rely on state timing
    await fetchRoommateSuggestions(p.id, freshProfile, rooms);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const filteredProperties = properties.filter((p) => {
    if (searchText && !p.title.toLowerCase().includes(searchText.toLowerCase())) return false;
    if (minPrice && p.price < Number(minPrice)) return false;
    if (maxPrice && p.price > Number(maxPrice)) return false;
    if (selectedInstitution) {
      if (calculateDistance(selectedInstitution.lat, selectedInstitution.lng, p.latitude, p.longitude) > 3) return false;
    }
    return true;
  });

  const fetchCurrentStudentProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from("user_profiles")
      .select("id, full_name, institution, course, study_year, bio, sleep_schedule, cleanliness, social_style, smoking, pets, gender")
      .eq("id", user.id)
      .single();

    if (!profile) return null;

    const hasPrefs =
      profile.sleep_schedule &&
      profile.cleanliness &&
      profile.social_style;

    setCurrentStudentProfile(profile);
    setProfileIncomplete(!hasPrefs);

    return profile;
  };

  // ── PROPERTY MODAL: Roommate MATCHING (preference-based suggestions for people already at this property)
  // Only shows students who have a booking at THIS specific property so you can request to share with them.
  const fetchRoommateSuggestions = async (propertyId, freshProfile, rooms = []) => {
    setLoadingSuggestions(true);
    setRoommateSuggestions([]);
    setSelectedMatch(null);

    try {
      const profile = freshProfile || currentStudentProfile;
      if (!profile) { setLoadingSuggestions(false); return; }

      const hasPrefs = profile.sleep_schedule && profile.cleanliness && profile.social_style;
      if (!hasPrefs) { setLoadingSuggestions(false); return; }

      const { data: myOwnBooking } = await supabase
        .from("booking_requests")
        .select("room_id, status, payment_status")
        .eq("property_id", propertyId)
        .eq("student_id", profile.id)
        .maybeSingle();

      const myRoomId = myOwnBooking?.room_id ?? null;

      const { data: propertyBookings } = await supabase
        .from("booking_requests")
        .select("student_id, status, payment_status, room_id, property_rooms(room_number)")
        .eq("property_id", propertyId)
        .neq("student_id", profile.id);

      if (!propertyBookings || propertyBookings.length === 0) {
        setRoommateSuggestions([]);
        setLoadingSuggestions(false);
        return;
      }

      const alreadyMyRoommateIds = new Set(
        myRoomId && myOwnBooking?.status === "confirmed" && myOwnBooking?.payment_status === "paid"
          ? propertyBookings
              .filter(b =>
                b.room_id === myRoomId &&
                b.status === "confirmed" &&
                b.payment_status === "paid"
              )
              .map(b => b.student_id)
          : []
      );

      const filteredBookings = propertyBookings.filter(
        b => !alreadyMyRoommateIds.has(b.student_id)
      );

      if (filteredBookings.length === 0) {
        setRoommateSuggestions([]);
        setLoadingSuggestions(false);
        return;
      }

      //  Use the passed-in rooms directly — no state timing issue
      const availableBookings = filteredBookings.filter(b => {
        if (!b.room_id) return true;
        const room = rooms.find(r => r.id === b.room_id);  // ← uses param, not state
        if (!room) return true;
        return (room.current_occupants || 0) < (room.max_occupants || 1);
      });

      if (availableBookings.length === 0) {
        setRoommateSuggestions([]);
        setLoadingSuggestions(false);
        return;
      }

      const studentIds = availableBookings.map(b => b.student_id);

      const { data: propertyStudents } = await supabase
        .from("user_profiles")
        .select("id, full_name, institution, course, study_year, bio, sleep_schedule, cleanliness, social_style, smoking, pets, gender")
        .in("id", studentIds);

      if (!propertyStudents || propertyStudents.length === 0) {
        setRoommateSuggestions([]);
        setLoadingSuggestions(false);
        return;
      }

      const bookingMap = {};
      for (const b of availableBookings) {
        bookingMap[b.student_id] = b;
      }

      const scored = propertyStudents
        .map(p => {
          const booking = bookingMap[p.id];
          const score = Math.min(computeRoommateScore(profile, p), 100);
          const isPaidTenant =
            booking?.status === "confirmed" && booking?.payment_status === "paid";
          const roomData = Array.isArray(booking?.property_rooms)
            ? booking?.property_rooms?.[0]
            : booking?.property_rooms;

          return {
            ...p,
            score,
            sharedTags: getSharedTags(profile, p),
            room_id: booking?.room_id || null,
            room_number: isPaidTenant ? roomData?.room_number : null,
            alreadyLivingHere: isPaidTenant,
            bookingStatus: booking?.status || null,
          };
        })
        .sort((a, b) => {
          if (b.alreadyLivingHere !== a.alreadyLivingHere)
            return b.alreadyLivingHere ? 1 : -1;
          return b.score - a.score;
        })
        .slice(0, 8);

      setRoommateSuggestions(scored);
    } catch (err) {
      console.error("Error loading roommate suggestions:", err);
    }

    setLoadingSuggestions(false);
  };

  const handleRequestProperty = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !selectedProperty) return;

    if (!selectedMatch && !selectedRoom) {
      alert("Choose a suggested roommate or select an empty room.");
      return;
    }

    const { data: existing } = await supabase
      .from("booking_requests")
      .select("id")
      .eq("property_id", selectedProperty.id)
      .eq("student_id", user.id);

    if (existing?.length > 0) {
      alert("You have already requested this property.");
      return;
    }

    if (selectedRoom) {
      const { data: room } = await supabase
        .from("property_rooms")
        .select("current_occupants, max_occupants")
        .eq("id", selectedRoom)
        .single();

      if (!room) { alert("Room not found."); return; }
      if (room.current_occupants >= room.max_occupants) {
        alert("This room is now full. Please choose another.");
        fetchRooms(selectedProperty.id);
        return;
      }
    }

    // If matching with a roommate, auto-assign their room_id
    const matchedRoomId = selectedMatch
      ? roommateSuggestions.find(r => r.id === selectedMatch)?.room_id || null
      : null;

    const payload = {
      property_id: selectedProperty.id,
      student_id: user.id,
      status: "pending",
      room_id: matchedRoomId || selectedRoom || null,
      preferred_roommate_id: selectedMatch || null,
      request_type: selectedMatch ? "matched_roommate" : "empty_room",
    };

    const { error } = await supabase.from("booking_requests").insert([payload]);
    if (error) { alert(error.message); return; }

    alert(
      selectedMatch
        ? "Request sent! The landlord will review your roommate preference."
        : "Request sent! Your selected room is reserved pending landlord approval."
    );

    setSelectedRoom(null);
    setSelectedMatch(null);
    setSelectedProperty(null);
  };

  const submitReview = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!rating) { alert("Please select a rating"); return; }

    const { data: booking } = await supabase
      .from("booking_requests")
      .select("id")
      .eq("property_id", selectedProperty.id)
      .eq("student_id", user.id)
      .eq("status", "confirmed")
      .eq("payment_status", "paid")
      .single();

    if (!booking) { alert("Only verified tenants can submit reviews."); return; }

    const { error } = await supabase
      .from("reviews")
      .insert({ property_id: selectedProperty.id, user_id: user.id, rating: Number(rating), comment });
    if (error) { alert(error.message); return; }
    alert("Review submitted!");
    setRating(""); setComment("");
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const pendingCount = myRequests.filter(r => r.status === "pending").length;
  const confirmedPaid = myRequests.find(r => r.status === "confirmed" && r.payment_status === "paid");

  const tabs = [
    { key: "overview",       label: "Overview"         },
    { key: "accommodations", label: "Accommodations"   },
    { key: "roommates",      label: "Roommates"        },
    { key: "requests",       label: "My Requests"      },
    { key: "rent",           label: "Rent & Payments"  },
  ];

  return (
    <div style={S.pageWrap}>
      {/* ── SIDEBAR ── */}
      <ResponsiveSidebar>
        <div style={S.sidebarLogo}>
          <span style={S.logoIcon}><Ico e="🏠" /></span>
          <span style={S.logoText}>UniCrib</span>
        </div>

        <div style={S.sidebarProfile}>
          <div style={S.avatarCircle}>{userName.charAt(0).toUpperCase()}</div>
          <div>
            <p style={S.profileName}>{userName}</p>
            <p style={S.profileSub}>Update your profile</p>
          </div>
        </div>

        <nav style={S.navMenu}>
          {[
            { key: "overview",       icon: <Ico e="🏠" />, label: "Dashboard"          },
            { key: "accommodations", icon: <Ico e="🔍" />, label: "Find Accommodation"  },
            { key: "roommates",      icon: <Ico e="👥" />, label: "Roommates"          },
            { key: "profile",        icon: <Ico e="👤" />, label: "My Profile"         },
          ].map(({ key, icon, label }) => (
            <button key={key} style={activeTab === key ? S.navItemActive : S.navItem} onClick={() => setActiveTab(key)}>
              <span style={S.navIcon}>{icon}</span>{label}
            </button>
          ))}
        </nav>

        <div style={S.quickStats}>
          <p style={S.quickStatsTitle}>QUICK STATS</p>
          <div style={S.quickStatRow}>
            <span style={S.quickStatIcon}><Ico e="📋" /></span>
            <span style={S.quickStatText}>{pendingCount} pending request{pendingCount !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <button style={S.logoutBtn} onClick={async () => { await supabase.auth.signOut(); navigate("/login"); }}>
          <Ico e="🚪" /> Logout
        </button>
      </ResponsiveSidebar>

      <main style={S.main}>
        <div style={S.headerBanner}>
          <div>
            <h1 style={S.greetingTitle}>{greeting}, {userName}!</h1>
            <p style={S.greetingSub}>Here's what's happening with your accommodation</p>
          </div>
          <div style={S.headerActions}>
            <button style={S.headerOutlineBtn} onClick={() => setActiveTab("profile")}><Ico e="👤" /> Profile</button>
            <button style={S.headerPrimaryBtn} onClick={() => setActiveTab("accommodations")}><Ico e="🔍" /> Find Accommodation</button>
          </div>
        </div>

        <div style={S.tabBar}>
          {tabs.map(t => (
            <button key={t.key} style={activeTab === t.key ? S.tabActive : S.tab} onClick={() => setActiveTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={S.tabContent}>

          {/* ── OVERVIEW ── */}
          {activeTab === "overview" && <OverviewTab calculateDistance={calculateDistance} confirmedPaid={confirmedPaid} openProperty={openProperty} pendingCount={pendingCount} properties={properties} selectedInstitution={selectedInstitution} setActiveTab={setActiveTab} />}

          {/* ── ACCOMMODATIONS ── */}
          {activeTab === "accommodations" && <AccommodationsTab calculateDistance={calculateDistance} filteredProperties={filteredProperties} institutions={institutions} maxPrice={maxPrice} minPrice={minPrice} openProperty={openProperty} searchText={searchText} selectedInstitution={selectedInstitution} setMaxPrice={setMaxPrice} setMinPrice={setMinPrice} setSearchText={setSearchText} setSelectedInstitution={setSelectedInstitution} />}

          {/* ── ROOMMATES TAB: shows actual confirmed roommates in your room ── */}
          {activeTab === "roommates" && <MyRoommates />}

          {/* ── MY REQUESTS ── */}
          {activeTab === "requests" && <RequestsTab cancelRequest={cancelRequest} myRequests={myRequests} navigate={navigate} properties={properties} />}

          {/* ── RENT ── */}
          {activeTab === "rent" && <RentTab myRequests={myRequests} navigate={navigate} properties={properties} />}

          {activeTab === "profile" && (
            <StudentProfile onDeleted={() => { supabase.auth.signOut(); navigate("/"); }} />
          )}
        </div>
      </main>

      {/* ── PROPERTY MODAL ── */}
      {selectedProperty && <PropertyModal comment={comment} handleRequestProperty={handleRequestProperty} loadingRooms={loadingRooms} loadingSuggestions={loadingSuggestions} modalImageIndex={modalImageIndex} myRequests={myRequests} profileIncomplete={profileIncomplete} propertyRooms={propertyRooms} rating={rating} roommateSuggestions={roommateSuggestions} selectedInstitution={selectedInstitution} selectedMatch={selectedMatch} selectedProperty={selectedProperty} selectedRoom={selectedRoom} setComment={setComment} setModalImageIndex={setModalImageIndex} setRating={setRating} setSelectedMatch={setSelectedMatch} setSelectedProperty={setSelectedProperty} setSelectedRoom={setSelectedRoom} submitReview={submitReview} />}
      <ContactHelp/>
    </div>
  );
}

export default StudentDashboard;
