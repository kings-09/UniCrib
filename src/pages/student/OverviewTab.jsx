import { StatCard, EmptyState, sharedStyles as S } from "../../components/DashboardShared";
import Ico from "../../components/Ico";
import { PropertyCard } from "./PropertyCard";

export function OverviewTab({ calculateDistance, confirmedPaid, openProperty, pendingCount, properties, selectedInstitution, setActiveTab }) {
  return (
    <>
      <div style={S.statsGrid}>
        <StatCard icon={<Ico e="💰" />} label="Monthly Rent"      value={confirmedPaid ? `$${confirmedPaid.amount || "0.00"}` : "$0.00"} color="#fef3c7" />
        <StatCard icon={<Ico e="👥" />} label="Roommate Matches"  value="0"                    color="#e6f4f1" />
        <StatCard icon={<Ico e="📋" />} label="Pending Requests"  value={pendingCount}         color="#fee2e2" />
        <StatCard icon={<Ico e="🏠" />} label="Available Listings" value={`${properties.length}+`} color="#dcfce7" />
      </div>

      <div style={S.section}>
        <div style={S.sectionHeader}>
          <h2 style={S.sectionTitle}><Ico e="🏠" /> Featured Accommodations</h2>
          <button style={S.viewAllBtn} onClick={() => setActiveTab("accommodations")}>View All →</button>
        </div>
        {properties.length === 0 ? (
          <EmptyState icon={<Ico e="🏡" />} text="No accommodations available yet." />
        ) : (
          <div style={S.propertyGrid}>
            {properties.slice(0, 4).map(p => (
              <PropertyCard key={p.id} property={p}
                selectedInstitution={selectedInstitution}
                calculateDistance={calculateDistance}
                onClick={() => openProperty(p)} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
