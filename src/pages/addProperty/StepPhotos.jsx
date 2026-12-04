import Ico from "../../components/Ico";
import { S } from "./styles";

export function StepPhotos({ existingUrls, handleImages, images, previews, removeExistingUrl, removeImage }) {
  return (
    <div style={S.fields}>
      <div style={S.photosHeader}>
        <div>
          <p style={S.photosIntro}>Upload at least <strong>3 photos</strong> of your property.</p>
          <p style={S.photosSub}>Clear, well-lit photos get 3× more bookings.</p>
        </div>
        <div style={{
          ...S.photoCounter,
          ...((existingUrls.length + images.length) >= 3 ? S.photoCounterGood : S.photoCounterBad),
        }}>
          {existingUrls.length + images.length} / 10
        </div>
      </div>

      {/* Existing photos (edit mode) */}
      {existingUrls.length > 0 && (
        <div>
          <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: 700, color: "#6b7280" }}>
            CURRENT PHOTOS — click <Ico e="✕" /> to remove
          </p>
          <div style={S.previewGrid}>
            {existingUrls.map((src, i) => (
              <div key={i} style={S.previewItem}>
                <img src={src} alt="" style={S.previewImg} />
                <button type="button" style={S.removeBtn} onClick={() => removeExistingUrl(i)}><Ico e="✕" /></button>
                {i === 0 && images.length === 0 && <span style={S.coverBadge}>Cover</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload zone */}
      <label style={{ ...S.uploadZone, ...((existingUrls.length + images.length) > 0 ? S.uploadZoneSmall : {}) }}>
        <input type="file" multiple accept="image/*" onChange={handleImages} style={{ display: "none" }} />
        <span style={{ fontSize: "32px" }}><Ico e="📷" /></span>
        <span style={S.uploadLabel}>
          {(existingUrls.length + images.length) === 0 ? "Click to upload photos" : "Add more photos"}
        </span>
        <span style={S.uploadSub}>JPEG · PNG · WebP · up to 10 files</span>
      </label>

      {/* New photo previews */}
      {previews.length > 0 && (
        <div>
          <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: 700, color: "#6b7280" }}>
            NEW PHOTOS
          </p>
          <div style={S.previewGrid}>
            {previews.map((src, i) => (
              <div key={i} style={S.previewItem}>
                <img src={src} alt="" style={S.previewImg} />
                <button type="button" style={S.removeBtn} onClick={() => removeImage(i)}><Ico e="✕" /></button>
                {existingUrls.length === 0 && i === 0 && <span style={S.coverBadge}>Cover</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {(existingUrls.length + images.length) < 3 && (existingUrls.length + images.length) > 0 && (
        <div style={S.photoWarning}>
          <Ico e="⚠" /> Add {3 - existingUrls.length - images.length} more photo{(3 - existingUrls.length - images.length) > 1 ? "s" : ""} to continue
        </div>
      )}
      {(existingUrls.length + images.length) === 0 && (
        <div style={S.photoWarning}>
          <Ico e="⚠" /> At least 3 photos are required
        </div>
      )}
    </div>
  );
}
