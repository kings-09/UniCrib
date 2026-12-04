import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Ico from "../components/Ico";
import { S } from "./home/styles";
import { FEATURES, HERO_IMAGES, LISTINGS, STEPS } from "./home/content";

export default function Home() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={S.page}>
      {/* ── NAVBAR ── */}
      <nav style={S.nav}>
        <div style={S.navInner}>
          <span style={S.navLogo}><Ico e="🏠" /> UniCrib</span>
          <div style={S.navLinks}>
            <a href="#features" style={S.navLink}>Features</a>
            <a href="#listings" style={S.navLink}>Listings</a>
            <a href="#how" style={S.navLink}>How it works</a>
          </div>
          <div style={S.navCta}>
            <Link to="/login"><button style={S.navBtnOutline}>Login</button></Link>
            <Link to="/signup"><button style={S.navBtnFill}>Sign Up</button></Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={S.hero}>
        {HERO_IMAGES.map((src, i) => (
          <div
            key={src}
            style={{
              ...S.heroBg,
              backgroundImage: `url(${src})`,
              opacity: heroIdx === i ? 1 : 0,
              transition: "opacity 1.2s ease",
            }}
          />
        ))}
        <div style={S.heroOverlay} />
        <div style={{ ...S.heroContent, opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(24px)", transition: "all 0.8s ease" }}>
          <span style={S.heroBadge}><Ico e="🎓" /> Built for students in Harare</span>
          <h1 style={S.heroTitle}>
            Find your perfect<br />student home
          </h1>
          <p style={S.heroSub}>
            Verified accommodation near HIT, UZ, BTTC and more —<br />
            searched, booked, and paid for entirely online.
          </p>
          <div style={S.heroButtons}>
            <Link to="/signup">
              <button style={S.heroPrimaryBtn}>Get Started Free →</button>
            </Link>
            <a href="#listings">
              <button style={S.heroOutlineBtn}>Browse Listings</button>
            </a>
          </div>
          <div style={S.heroStats}>
            {[["200+", "Listings"], ["5", "Institutions"], ["100%", "Verified"]].map(([v, l]) => (
              <div key={l} style={S.heroStat}>
                <span style={S.heroStatVal}>{v}</span>
                <span style={S.heroStatLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>
        {/* dots */}
        <div style={S.heroDots}>
          {HERO_IMAGES.map((_, i) => (
            <button key={i} onClick={() => setHeroIdx(i)}
              style={{ ...S.heroDot, opacity: heroIdx === i ? 1 : 0.4, transform: heroIdx === i ? "scale(1.3)" : "scale(1)" }} />
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={S.section}>
        <div style={S.sectionInner}>
          <p style={S.sectionEyebrow}>WHY UNICRIB</p>
          <h2 style={S.sectionTitle}>Everything you need to find your next home</h2>
          <div style={S.featuresGrid}>
            {FEATURES.map(f => (
              <div key={f.title} style={S.featureCard}>
                <span style={S.featureIcon}>{f.icon}</span>
                <h3 style={S.featureTitle}>{f.title}</h3>
                <p style={S.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LISTINGS PREVIEW ── */}
      <section id="listings" style={{ ...S.section, backgroundColor: "#f7f9f8" }}>
        <div style={S.sectionInner}>
          <p style={S.sectionEyebrow}>SAMPLE LISTINGS</p>
          <h2 style={S.sectionTitle}>Properties near your campus</h2>
          <div style={S.listingsGrid}>
            {LISTINGS.map(l => (
              <div key={l.title} style={S.listingCard}>
                <div style={S.listingImgWrap}>
                  <img src={l.img} alt={l.title} style={S.listingImg} />
                  <span style={l.badge === "FULL" ? S.badgeRed : S.badgeGreen}>{l.badge}</span>
                </div>
                <div style={S.listingBody}>
                  <h3 style={S.listingTitle}>{l.title}</h3>
                  <p style={S.listingDist}><Ico e="📍" /> {l.dist}</p>
                  <div style={S.listingFooter}>
                    <span style={S.listingPrice}>${l.price}<span style={S.listingPriceSub}>/mo</span></span>
                    <Link to="/signup">
                      <button style={S.listingBtn}>View →</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <Link to="/signup">
              <button style={S.heroPrimaryBtn}>Sign up to see all listings →</button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" style={S.section}>
        <div style={S.sectionInner}>
          <p style={S.sectionEyebrow}>HOW IT WORKS</p>
          <h2 style={S.sectionTitle}>Renting made ridiculously easy</h2>
          <div style={S.stepsGrid}>
            {STEPS.map((step, i) => (
              <div key={step.n} style={S.stepCard}>
                <div style={S.stepNum}>{step.n}</div>
                {i < STEPS.length - 1 && <div style={S.stepConnector} />}
                <h3 style={S.stepTitle}>{step.title}</h3>
                <p style={S.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={S.ctaBanner}>
        <div style={S.ctaInner}>
          <h2 style={S.ctaTitle}>Ready to find your new home?</h2>
          <p style={S.ctaSub}>Join hundreds of students already using UniCrib across Harare.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/signup"><button style={S.ctaPrimaryBtn}>Create Free Account</button></Link>
            <Link to="/login"><button style={S.ctaOutlineBtn}>I already have an account</button></Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={S.footer}>
        <span style={S.footerLogo}><Ico e="🏠" /> UniCrib</span>
        <p style={S.footerText}>© {new Date().getFullYear()} UniCrib · Built for students in Harare, Zimbabwe</p>
      </footer>
    </div>
  );
}
