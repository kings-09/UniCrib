import { sharedStyles as S } from "../../components/DashboardShared";
import { PropertyCard } from "./PropertyCard";

export function AccommodationsTab({ calculateDistance, filteredProperties, institutions, maxPrice, minPrice, openProperty, searchText, selectedInstitution, setMaxPrice, setMinPrice, setSearchText, setSelectedInstitution }) {
  return (
    <>
      <div style={S.filterBar}>
        <input style={S.filterInput} placeholder="Search by title…" value={searchText} onChange={e => setSearchText(e.target.value)} />
        <input style={S.filterInput} type="number" placeholder="Min $" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
        <input style={S.filterInput} type="number" placeholder="Max $" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
        <select style={S.filterSelect} onChange={e => setSelectedInstitution(institutions.find(i => i.name === e.target.value) || null)}>
          <option value="">All Institutions</option>
          {institutions.map(i => <option key={i.name}>{i.name}</option>)}
        </select>
      </div>
      {selectedInstitution && (
        <div style={S.proximityBadge}>
          <strong>{filteredProperties.length}</strong> {filteredProperties.length === 1 ? "property" : "properties"} within 3km of <strong>{selectedInstitution.name}</strong>
        </div>
      )}
      <div style={S.propertyGrid}>
        {filteredProperties.map(p => (
          <PropertyCard key={p.id} property={p}
            selectedInstitution={selectedInstitution}
            calculateDistance={calculateDistance}
            onClick={() => openProperty(p)} />
        ))}
      </div>
    </>
  );
}
