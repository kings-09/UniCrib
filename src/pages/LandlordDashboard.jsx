import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import { StatCard, sharedStyles as S } from "../components/DashboardShared";
import LandlordVerification from "../pages/LandlordVerification";
import Ico from "../components/Ico";
import { ContactHelp } from "./landlord/ContactHelp";
import { RequestsTab } from "./landlord/RequestsTab";
import { PropertiesTab } from "./landlord/PropertiesTab";

function LandlordDashboard({ user }) {
  const [properties,   setProperties]   = useState([]);
  const [requests,     setRequests]     = useState([]);
  const [editingId,    setEditingId]    = useState(null);
  const [editTitle,    setEditTitle]    = useState("");
  const [editPrice,    setEditPrice]    = useState("");
  const [imageIndexes, setImageIndexes] = useState({});
  const [activeTab,    setActiveTab]    = useState("properties");
  const [sidebarOpen,  setSidebarOpen]  = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      const { data: props } = await supabase.from("properties").select("*").eq("user_id", user.id);
      setProperties(props || []);
      const ids = (props || []).map(p => p.id);
      if (ids.length > 0) {
        const { data: reqs } = await supabase
          .from("booking_requests")
          .select("*, properties(title), property_rooms(room_number)")
          .in("property_id", ids);
        setRequests(reqs || []);
      }
    };
    fetchAll();
  }, [user]);

  const toggleFull = async (property) => {
    await supabase.from("properties").update({ is_full: !property.is_full }).eq("id", property.id);
    setProperties(prev => prev.map(p => p.id === property.id ? { ...p, is_full: !p.is_full } : p));
  };

  const deleteProperty = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    await supabase.from("properties").delete().eq("id", id);
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const saveEdit = async (id) => {
    await supabase.from("properties").update({ title: editTitle, price: editPrice }).eq("id", id);
    setProperties(prev => prev.map(p => p.id === id ? { ...p, title: editTitle, price: editPrice } : p));
    setEditingId(null);
  };

  const updateRequestStatus = async (reqId, status) => {
    await supabase.from("booking_requests").update({ status }).eq("id", reqId);

    if (status === "approved") {
        const req = requests.find(r => r.id === reqId);

        if (req?.room_id) {
            const { data: room, error: roomFetchError } = await supabase
                .from("property_rooms")
                .select("id, property_id, current_occupants, max_occupants")
                .eq("id", req.room_id)
                .single();

            if (roomFetchError || !room) {
                alert("Could not load room details.");
                return;
            }

            const nextOccupants = (room.current_occupants || 0) + 1;
            const roomNowFull = nextOccupants >= room.max_occupants;

            const { error: roomUpdateError } = await supabase
                .from("property_rooms")
                .update({
                    current_occupants: nextOccupants,
                    is_occupied: roomNowFull,
                })
                .eq("id", room.id);

            if (roomUpdateError) {
                alert(roomUpdateError.message);
                return;
            }

            const { data: allRooms } = await supabase
                .from("property_rooms")
                .select("current_occupants, max_occupants")
                .eq("property_id", req.property_id);

            const propertyNowFull = allRooms?.every(
                r => (r.current_occupants || 0) >= (r.max_occupants || 1)
            );

            await supabase
                .from("properties")
                .update({ is_full: !!propertyNowFull })
                .eq("id", req.property_id);
        }

        const { data: { session } } = await supabase.auth.getSession();
        await fetch(
            `${process.env.REACT_APP_SUPABASE_URL}/functions/v1/notify-booking-approved`,
            {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${session.access_token}`,
            },
            body: JSON.stringify({ booking_request_id: reqId }),
            }
        );

        alert("Booking approved! Student will receive an email notification.");
    }

    setRequests(prev => prev.map(r => r.id === reqId ? { ...r, status } : r));
  };

  const nextImg = (id, total) => setImageIndexes(p => ({ ...p, [id]: ((p[id] || 0) + 1) % total }));
  const prevImg = (id, total) => setImageIndexes(p => ({ ...p, [id]: (p[id] || 0) === 0 ? total - 1 : p[id] - 1 }));

  // Close sidebar when a tab is selected on mobile
  const handleTabChange = (key) => {
    setActiveTab(key);
    setSidebarOpen(false);
  };

  return (
    <>
      <style>{`
        /* ── Responsive sidebar styles ── */
        .ll-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.45);
          z-index: 200;
        }
        .ll-hamburger {
          display: none;
        }
        .ll-mobile-header {
          display: none;
        }

        @media (max-width: 768px) {
          .ll-sidebar {
            position: fixed !important;
            top: 0;
            left: 0;
            height: 100vh !important;
            z-index: 300;
            transform: translateX(-100%);
            transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
            box-shadow: 4px 0 24px rgba(15,118,110,0.18);
          }
          .ll-sidebar.open {
            transform: translateX(0);
          }
          .ll-overlay.visible {
            display: block;
          }
          .ll-hamburger {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background: white;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            font-size: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.10);
            flex-shrink: 0;
          }
          .ll-mobile-header {
            display: flex;
            align-items: center;
            gap: 12px;
            background: #0f766e;
            padding: 14px 16px;
            position: sticky;
            top: 0;
            z-index: 100;
          }
          .ll-mobile-header h1 {
            margin: 0;
            font-size: 18px;
            font-weight: 800;
            color: white;
          }
          .ll-mobile-header p {
            margin: 0;
            font-size: 12px;
            color: rgba(255,255,255,0.8);
          }
          /* Hide the desktop header banner on mobile since we have mobile header */
          .ll-desktop-header {
            display: none;
          }
          .ll-main {
            padding-left: 0 !important;
          }
        }

        @media (min-width: 769px) {
          .ll-sidebar {
            position: relative !important;
            transform: none !important;
          }
          .ll-desktop-header {
            display: block;
          }
        }
      `}</style>

      <div style={S.pageWrap}>
        {/* Overlay for mobile */}
        <div
          className={`ll-overlay${sidebarOpen ? " visible" : ""}`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar */}
        <aside className={`ll-sidebar${sidebarOpen ? " open" : ""}`} style={S.sidebar}>
          <div style={S.sidebarLogo}>
            <span style={S.logoIcon}><Ico e="🏠" /></span>
            <span style={S.logoText}>UniCrib</span>
          </div>
          <nav style={S.navMenu}>
            {[
              { key: "properties", icon: <Ico e="🏠" />, label: "My Properties" },
              { key: "requests",   icon: <Ico e="📋" />, label: "Booking Requests" },
              { key: "verify",     icon: <Ico e="🛡" />,  label: "Verify Identity" },
            ].map(({ key, icon, label }) => (
              <button
                key={key}
                style={activeTab === key ? S.navItemActive : S.navItem}
                onClick={() => handleTabChange(key)}
              >
                <span style={S.navIcon}>{icon}</span>{label}
              </button>
            ))}
            <button
              style={{
                ...S.navItem,
                marginTop: "8px",
                border: "2px solid #0f766e",
                color: "#0f766e",
                borderRadius: "10px",
                fontWeight: 700,
              }}
              onClick={() => { navigate("/add-property"); setSidebarOpen(false); }}
            >
              <span style={S.navIcon}><Ico e="➕" /></span> Add Property
            </button>
          </nav>
          <button
            style={S.logoutBtn}
            onClick={async () => { await supabase.auth.signOut(); navigate("/login"); }}
          >
            <Ico e="🚪" /> Logout
          </button>
        </aside>

        {/* Main content */}
        <main className="ll-main" style={S.main}>
          {/* Mobile header with hamburger */}
          <div className="ll-mobile-header">
            <button className="ll-hamburger" onClick={() => setSidebarOpen(true)}>
              <Ico e="☰" />
            </button>
            <div>
              <h1>Landlord Dashboard</h1>
              <p>Manage your properties and bookings</p>
            </div>
          </div>

          {/* Desktop header */}
          <div className="ll-desktop-header" style={S.headerBanner}>
            <div>
              <h1 style={S.greetingTitle}>Landlord Dashboard</h1>
              <p style={S.greetingSub}>Manage your properties and booking requests</p>
            </div>
          </div>

          <div style={S.tabContent}>
            <div style={S.statsGrid}>
              <StatCard icon={<Ico e="🏠" />} label="Total Properties"  value={properties.length}                                    color="#e6f4f1" />
              <StatCard icon={<Ico e="🔴" />} label="Full Properties"   value={properties.filter(p => p.is_full).length}            color="#fee2e2" />
              <StatCard icon={<Ico e="📋" />} label="Pending Requests"  value={requests.filter(r => r.status === "pending").length} color="#fef3c7" />
              <StatCard icon={<Ico e="✅" />} label="Approved"          value={properties.filter(p => p.is_approved).length}        color="#dcfce7" />
            </div>

            {activeTab === "properties" && <PropertiesTab deleteProperty={deleteProperty} editPrice={editPrice} editTitle={editTitle} editingId={editingId} imageIndexes={imageIndexes} nextImg={nextImg} prevImg={prevImg} properties={properties} saveEdit={saveEdit} setEditPrice={setEditPrice} setEditTitle={setEditTitle} setEditingId={setEditingId} toggleFull={toggleFull} />}

            {activeTab === "verify" && (
              <LandlordVerification onVerified={(status) => console.log("Status:", status)} />
            )}

            {activeTab === "requests" && <RequestsTab properties={properties} requests={requests} updateRequestStatus={updateRequestStatus} />}
          </div>
        </main>

        <ContactHelp />
      </div>
    </>
  );
}

export default LandlordDashboard;
