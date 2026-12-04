import { Field } from "./FormParts";
import { PROPERTY_TYPES } from "./constants";
import { S } from "./styles";

export function StepDetails({ description, genderPolicy, maxOccupants, price, propType, rooms, setDescription, setGenderPolicy, setMaxOccupants, setPrice, setPropType, setRooms, setTitle, title }) {
  return (
    <div style={S.fields}>
      <Field label="Property Title *">
        <input
          style={S.input}
          placeholder="e.g. Modern En-suite near HIT, Westgate"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </Field>

      <Field label="Property Type *">
        <div style={S.typeGrid}>
          {PROPERTY_TYPES.map(t => (
            <button key={t} type="button"
              style={{ ...S.typeChip, ...(propType === t ? S.typeChipActive : {}) }}
              onClick={() => setPropType(t)}>
              {t}
            </button>
          ))}
        </div>
      </Field>

      <Field label="Who is this property for? *">
        <div style={S.typeGrid}>
          {[
            { value: "girls_only", label: "Girls Only" },
            { value: "boys_only",  label: "Boys Only"  },
            { value: "mixed",      label: "Mixed"       },
          ].map(opt => (
            <button key={opt.value} type="button"
              style={{ ...S.typeChip, ...(genderPolicy === opt.value ? S.typeChipActive : {}) }}
              onClick={() => setGenderPolicy(opt.value)}>
              {opt.label}
            </button>
          ))}
        </div>
      </Field>

      <div style={S.row2}>
        <Field label="Monthly Rent (USD) *">
          <div style={{ position: "relative" }}>
            <span style={S.currencySymbol}>$</span>
            <input
              style={{ ...S.input, paddingLeft: "28px" }}
              type="number" min="0"
              placeholder="150"
              value={price}
              onChange={e => setPrice(e.target.value)}
            />
          </div>
        </Field>
        <Field label="Number of Rooms *">
          <input
            style={S.input}
            type="number" min="1"
            placeholder="e.g. 8"
            value={rooms}
            onChange={e => setRooms(e.target.value)}
          />
        </Field>
      </div>

      <Field label="Max Occupants per Room">
        <input
          style={S.input}
          type="number" min="1"
          placeholder="e.g. 2"
          value={maxOccupants}
          onChange={e => setMaxOccupants(e.target.value)}
        />
      </Field>

      <Field label={`Description * (${description.length}/30 min chars)`}>
        <textarea
          style={{ ...S.input, minHeight: "110px", resize: "vertical" }}
          placeholder="Describe the property — size, nearby landmarks, transport links, house rules, what makes it special…"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        {description.length > 0 && description.length < 30 && (
          <p style={S.charHint}>{30 - description.length} more characters needed</p>
        )}
      </Field>
    </div>
  );
}
