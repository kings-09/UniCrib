import { sharedStyles as S } from "../../components/DashboardShared";

export function PropertiesTab({ deleteProperty, editPrice, editTitle, editingId, imageIndexes, nextImg, prevImg, properties, saveEdit, setEditPrice, setEditTitle, setEditingId, toggleFull }) {
  return (
    <div style={S.section}>
      <h2 style={S.sectionTitle}>My Properties</h2>
      <div style={S.propertyGrid}>
        {properties.map(property => (
          <div key={property.id} style={S.card}>
            {property.image_urls?.length > 0 && (
              <div style={S.imgWrap}>
                <img src={property.image_urls[imageIndexes[property.id] || 0]} alt="Property" style={S.cardImg} />
                {property.image_urls.length > 1 && (
                  <>
                    <button style={S.arrowL} onClick={() => prevImg(property.id, property.image_urls.length)}>◀</button>
                    <button style={S.arrowR} onClick={() => nextImg(property.id, property.image_urls.length)}>▶</button>
                  </>
                )}
                <span style={property.is_full ? S.overlayBadgeRed : S.overlayBadgeGreen}>
                  {property.is_full ? "FULL" : "AVAILABLE"}
                </span>
              </div>
            )}
            {editingId === property.id ? (
              <div style={{ padding: "12px" }}>
                <input style={S.filterInput} value={editTitle} onChange={e => setEditTitle(e.target.value)} placeholder="Title" />
                <input style={{ ...S.filterInput, marginTop: "8px" }} value={editPrice} onChange={e => setEditPrice(e.target.value)} placeholder="Price" />
                <button style={{ ...S.primaryBtn, marginTop: "8px" }} onClick={() => saveEdit(property.id)}>Save</button>
              </div>
            ) : (
              <div style={{ padding: "12px" }}>
                <h4 style={{ margin: "0 0 4px" }}>{property.title}</h4>
                <p style={{ color: "#0f766e", fontWeight: 700, margin: "0 0 4px" }}>${property.price}/mo</p>
                <p style={{ fontSize: "13px", color: property.is_approved ? "#16a34a" : "#f59e0b", margin: 0 }}>
                  {property.is_approved ? "Approved" : "⏳ Pending Approval"}
                </p>
              </div>
            )}
            <div style={{ ...S.actionRow, padding: "0 12px 12px" }}>
              <button style={S.editBtn} onClick={() => { setEditingId(property.id); setEditTitle(property.title); setEditPrice(property.price); }}>Edit</button>
              <button style={S.deleteBtn} onClick={() => deleteProperty(property.id)}>Delete</button>
              <button style={S.toggleBtn} onClick={() => toggleFull(property)}>{property.is_full ? "Mark Available" : "Mark Full"}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
