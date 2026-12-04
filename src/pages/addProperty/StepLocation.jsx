import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import Ico from "../../components/Ico";
import { Field, LocationPicker, RecenterMap } from "./FormParts";
import { S } from "./styles";

export function StepLocation({ address, handleFindLocation, location, location2, setAddress, setLocation2 }) {
  return (
    <div style={S.fields}>
      <Field label="Street Address">
        <div style={S.addressRow}>
          <input
            style={{ ...S.input, flex: 1 }}
            placeholder="e.g. 14 Fife Ave, Belvedere, Harare"
            value={address}
            onChange={e => setAddress(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleFindLocation()}
          />
          <button type="button" style={S.findBtn} onClick={handleFindLocation}>
            <Ico e="📍" /> Find
          </button>
        </div>
        <p style={S.mapHint}>Or click directly on the map to drop a pin</p>
      </Field>

      <div style={S.mapWrap}>
        <MapContainer
          center={[-17.8252, 31.0335]} zoom={13}
          style={{ height: "300px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationPicker setLocation={setLocation2} />
          {location2 && <RecenterMap location={location2} />}
          {location2 && (
            <Marker position={location2} icon={new L.Icon({
              iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
              iconSize: [36, 36], iconAnchor: [18, 36],
            })} />
          )}
        </MapContainer>
      </div>

      {location2 ? (
        <div style={S.pinConfirm}>
          <span style={{ fontSize: "18px" }}><Ico e="📍" /></span>
          <div>
            <p style={{ margin: 0, fontWeight: 700, color: "#166534" }}>Location pinned!</p>
            <p style={{ margin: 0, fontSize: "12px", color: "#4ade80" }}>
              {location2.lat.toFixed(5)}, {location2.lng.toFixed(5)}
            </p>
          </div>
        </div>
      ) : (
        <div style={S.pinMissing}>
          <span><Ico e="📍" /></span> Click the map or use Find to pin your property location
        </div>
      )}
    </div>
  );
}
