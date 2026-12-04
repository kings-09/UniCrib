import { sharedStyles as S } from "../../components/DashboardShared";
import Ico, { Stars } from "../../components/Ico";
import { scoreMeta } from "./roommateUtils";

export function PropertyModal({ comment, handleRequestProperty, loadingRooms, loadingSuggestions, modalImageIndex, myRequests, profileIncomplete, propertyRooms, rating, roommateSuggestions, selectedInstitution, selectedMatch, selectedProperty, selectedRoom, setComment, setModalImageIndex, setRating, setSelectedMatch, setSelectedProperty, setSelectedRoom, submitReview }) {
  return (
    <div style={S.overlay} onClick={() => setSelectedProperty(null)}>
      <div style={S.modal} onClick={e => e.stopPropagation()}>
        <button style={S.closeBtn} onClick={() => setSelectedProperty(null)}><Ico e="✕" /></button>

        {selectedProperty.image_urls?.length > 0 && (
          <div style={S.modalImgWrap}>
            <img src={selectedProperty.image_urls[modalImageIndex]} alt="Property" style={S.modalImg} />
            {selectedProperty.image_urls.length > 1 && (
              <>
                <button style={S.arrowL} onClick={() => setModalImageIndex(i => i === 0 ? selectedProperty.image_urls.length - 1 : i - 1)}>◀</button>
                <button style={S.arrowR} onClick={() => setModalImageIndex(i => i === selectedProperty.image_urls.length - 1 ? 0 : i + 1)}>▶</button>
                <div style={S.dots}>
                  {selectedProperty.image_urls.map((_, idx) => (
                    <span key={idx} style={{ ...S.dot, opacity: modalImageIndex === idx ? 1 : 0.35 }} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
          <a href={`https://www.google.com/maps/search/?api=1&query=${selectedProperty.latitude},${selectedProperty.longitude}`} target="_blank" rel="noopener noreferrer" style={S.mapBtn}><Ico e="📍" /> View Location</a>
          {selectedInstitution && (
            <a href={`https://www.google.com/maps/dir/?api=1&origin=${selectedInstitution.lat},${selectedInstitution.lng}&destination=${selectedProperty.latitude},${selectedProperty.longitude}`} target="_blank" rel="noopener noreferrer" style={S.dirBtn}><Ico e="🧭" /> Directions</a>
          )}
        </div>

        <h2 style={{ margin: "0 0 4px" }}>{selectedProperty.title}</h2>
        <p style={{ fontSize: "22px", fontWeight: 700, color: "#0f766e", margin: "0 0 12px" }}>
          ${selectedProperty.price}<span style={{ fontSize: "14px", color: "#6b7280", fontWeight: 400 }}>/month</span>
        </p>
        <p style={{ color: "#4b5563", lineHeight: 1.6 }}>{selectedProperty.description}</p>
        <div style={{ margin: "12px 0" }}>
          <span style={selectedProperty.is_full ? S.badgeRed : S.badgeGreen}>
            {selectedProperty.is_full ? "FULL" : "AVAILABLE"}
          </span>
          {selectedProperty.gender_policy && (
            <span style={{
              display: "inline-block", marginLeft: "8px", padding: "4px 12px", borderRadius: "20px",
              fontSize: "12px", fontWeight: 700,
              background: selectedProperty.gender_policy === "girls_only" ? "#fce7f3"
                        : selectedProperty.gender_policy === "boys_only"  ? "#eff6ff" : "#f0fdf4",
              color:      selectedProperty.gender_policy === "girls_only" ? "#9d174d"
                        : selectedProperty.gender_policy === "boys_only"  ? "#1e40af" : "#166534",
            }}>
              {selectedProperty.gender_policy === "girls_only" ? "Girls Only"
            : selectedProperty.gender_policy === "boys_only"  ? "Boys Only" : "Mixed"}
            </span>
          )}
        </div>

        {/* ── ROOMMATE MATCHING (preference-based, shown when browsing to request) ── */}
        {!selectedProperty.is_full && (
          <>
            <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #e5e7eb" }} />
            <h3 style={{ margin: "0 0 4px", fontSize: "16px", fontWeight: 800, color: "#111827" }}>
              <Ico e="🤝" /> Find a Roommate Here
            </h3>
            <p style={{ margin: "0 0 14px", fontSize: "13px", color: "#9ca3af" }}>
              Students already requesting or confirmed at {selectedProperty.title} — matched by lifestyle compatibility
            </p>

            {profileIncomplete ? (
              <div style={S.reviewLocked}>
                <span style={{ fontSize: "28px" }}><Ico e="📝" /></span>
                <p style={{ margin: "8px 0 0", fontWeight: 700, color: "#374151" }}>
                  Complete your lifestyle profile to unlock roommate matching
                </p>
                <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#9ca3af" }}>
                  Add your sleep schedule, cleanliness and social style in your profile.
                </p>
              </div>
            ) : loadingSuggestions ? (
              <p style={{ color: "#9ca3af", fontSize: "14px" }}>Loading roommate suggestions…</p>
            ) : roommateSuggestions.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: "14px" }}>
                No match found — choose a room below!
              </p>
            ) : (
              <div style={S.matchSuggestionGrid}>
                {roommateSuggestions.map(match => {
                  const meta = scoreMeta(match.score);
                  return (
                    <button
                      key={match.id}
                      type="button"
                      onClick={() => {
                        setSelectedMatch(match.id === selectedMatch ? null : match.id);
                        setSelectedRoom(null);
                      }}
                      style={{
                        ...S.matchSuggestionCard,
                        ...(selectedMatch === match.id ? S.matchSuggestionCardSelected : {}),
                      }}
                    >
                      <div style={S.matchSuggestionTop}>
                        <div style={S.matchSuggestionAvatar}>
                          {match.full_name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <div style={{ ...S.matchSuggestionScore, background: meta.bg, color: meta.color }}>
                          {match.score}% · {meta.label}
                        </div>
                      </div>

                      <h4 style={S.matchSuggestionName}>{match.full_name || "Anonymous"}</h4>

                      {match.institution && (
                        <p style={S.matchSuggestionSub}><Ico e="🎓" /> {match.institution}</p>
                      )}
                      {match.course && (
                        <p style={{ ...S.matchSuggestionSub, color: "#9ca3af", fontSize: "12px" }}>
                          <Ico e="📚" /> {match.course}{match.study_year ? ` · Year ${match.study_year}` : ""}
                        </p>
                      )}

                      {match.alreadyLivingHere && match.room_number && (
                        <p style={S.matchSuggestionRoom}><Ico e="🏠" /> Already in {match.room_number}</p>
                      )}
                      {match.alreadyLivingHere && !match.room_number && (
                        <p style={S.matchSuggestionRoom}><Ico e="🏠" /> Confirmed tenant</p>
                      )}
                      {!match.alreadyLivingHere && (
                        <p style={{ ...S.matchSuggestionRoom, color: "#d97706" }}>
                          {match.bookingStatus === "pending"  ? "⏳ Also requesting this property"
                         : match.bookingStatus === "approved" ? "Approved — awaiting payment"
                         : "Interested in this property"}
                        </p>
                      )}

                      {match.sharedTags?.length > 0 && (
                        <div style={S.matchSuggestionTags}>
                          {match.sharedTags.slice(0, 4).map((tag, i) => (
                            <span key={i} style={S.matchSuggestionTag}>
                              {tag.icon} {tag.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {roommateSuggestions.length > 0 && (
              <div style={S.orDivider}>
                <span>Or choose an empty room instead</span>
              </div>
            )}
          </>
        )}

        {/* ── ROOM PICKER ── */}
        {!selectedProperty.is_full && (
          <>
            <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #e5e7eb" }} />
            <h3 style={{ margin: "0 0 12px", fontSize: "16px", fontWeight: 800, color: "#111827" }}>
              <Ico e="🛏" /> Choose a Room
            </h3>

            {loadingRooms ? (
              <p style={{ color: "#9ca3af", fontSize: "14px" }}>Loading rooms…</p>
            ) : propertyRooms.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: "14px" }}>No rooms listed for this property.</p>
            ) : (
              <>
                <div style={S.roomAvailBadge}>
                  {propertyRooms.filter(r => r.current_occupants < r.max_occupants).length} of {propertyRooms.length} rooms available
                </div>

                <div style={S.roomGrid}>
                  {propertyRooms.map(room => {
                    const roomFull = (room.current_occupants || 0) >= (room.max_occupants || 1);
                    return (
                      <button
                        key={room.id}
                        type="button"
                        disabled={roomFull}
                        onClick={() => {
                          if (roomFull) return;
                          setSelectedRoom(room.id === selectedRoom ? null : room.id);
                          setSelectedMatch(null);
                        }}
                        style={{
                          ...S.roomBtn,
                          ...(roomFull ? S.roomBtnOccupied : {}),
                          ...(selectedRoom === room.id ? S.roomBtnSelected : {}),
                        }}
                      >
                        <span style={{ fontSize: "18px" }}>{roomFull ? <Ico e="🔴" /> : <Ico e="🟢" />}</span>
                        <span style={{ fontWeight: 700, fontSize: "14px" }}>{room.room_number}</span>
                        <span style={{ fontSize: "12px", color: roomFull ? "#dc2626" : "#16a34a", fontWeight: 600 }}>
                          {roomFull
                            ? `Full (${room.current_occupants || 0}/${room.max_occupants || 1})`
                            : `${room.current_occupants || 0} of ${room.max_occupants || 1} occupied`}
                        </span>
                        {room.description && (
                          <span style={{ fontSize: "11px", color: "#9ca3af" }}>{room.description}</span>
                        )}
                        {room.price && room.price !== selectedProperty.price && (
                          <span style={{ fontSize: "13px", fontWeight: 800, color: "#0f766e" }}>
                            ${room.price}/mo
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleRequestProperty}
                  disabled={!selectedRoom && !selectedMatch}
                  style={selectedRoom || selectedMatch ? S.primaryBtn : S.disabledBtn}
                >
                  {selectedMatch
                    ? `Request to stay with ${roommateSuggestions.find(r => r.id === selectedMatch)?.full_name || "this roommate"}`
                    : selectedRoom
                      ? `Request ${propertyRooms.find(r => r.id === selectedRoom)?.room_number}`
                      : "Choose a roommate or select a room"}
                </button>
              </>
            )}
          </>
        )}

        {selectedProperty.is_full && (
          <button style={S.disabledBtn} disabled>Property Full</button>
        )}

        {/* ── REVIEW SECTION ── */}
        <hr style={{ margin: "24px 0", border: "none", borderTop: "1px solid #e5e7eb" }} />
        {(() => {
          const confirmedBooking = myRequests.find(
            r => r.property_id === selectedProperty.id &&
                 r.status === "confirmed" &&
                 r.payment_status === "paid"
          );
          return confirmedBooking ? (
            <>
              <h3 style={{ marginBottom: "12px" }}>Leave a Review</h3>
              <select style={S.filterSelect} value={rating} onChange={e => setRating(e.target.value)}>
                <option value="">Rate this property…</option>
                {["5","4","3","2","1"].map(n => (
                  <option key={n} value={n}>{n} star{Number(n) > 1 ? "s" : ""}</option>
                ))}
              </select>
              <textarea placeholder="Write your review…" value={comment} onChange={e => setComment(e.target.value)} style={S.textarea} />
              <button onClick={submitReview} style={S.primaryBtn}>Submit Review</button>
            </>
          ) : (
            <div style={S.reviewLocked}>
              <span style={{ fontSize: "28px" }}><Ico e="🔒" /></span>
              <p style={{ margin: "8px 0 0", fontWeight: 700, color: "#374151" }}>Reviews are for verified tenants only</p>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#9ca3af" }}>
                You can review this property once your booking is approved and deposit is paid.
              </p>
            </div>
          );
        })()}

        {selectedProperty.reviews?.length > 0 && (
          <>
            <h3 style={{ marginTop: "20px" }}>Reviews</h3>
            {selectedProperty.reviews.map(r => (
              <div key={r.id} style={S.reviewCard}>
                <p style={{ margin: "0 0 4px" }}><Stars n={r.rating} /></p>
                <p style={{ color: "#4b5563", margin: 0 }}>{r.comment}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
