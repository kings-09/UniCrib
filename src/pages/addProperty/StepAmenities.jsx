import Ico from "../../components/Ico";
import { AMENITIES } from "./constants";
import { S } from "./styles";

export function StepAmenities({ amenities, toggleAmenity }) {
  return (
    <div style={S.fields}>
      <div style={S.amenitiesHeader}>
        <p style={S.amenitiesIntro}>Select everything that's available at this property.</p>
        {amenities.length > 0 && (
          <span style={S.amenityCount}>{amenities.length} selected</span>
        )}
      </div>
      <div style={S.amenitiesGrid}>
        {AMENITIES.map(a => {
          const on = amenities.includes(a.key);
          return (
            <button key={a.key} type="button"
              style={{ ...S.amenityBtn, ...(on ? S.amenityBtnOn : {}) }}
              onClick={() => toggleAmenity(a.key)}>
              <span style={S.amenityIcon}>{a.icon}</span>
              <span style={{ ...S.amenityLabel, ...(on ? { color: "#1a1a2e" } : {}) }}>
                {a.label}
              </span>
              {on && <span style={S.amenityTick}><Ico e="✓" /></span>}
            </button>
          );
        })}
      </div>
      {amenities.length === 0 && (
        <div style={S.amenityWarning}>
          <Ico e="⚠" /> Select at least one amenity to continue
        </div>
      )}
    </div>
  );
}
