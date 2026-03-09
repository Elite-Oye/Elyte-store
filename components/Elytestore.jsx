import { useState, useEffect, useRef } from "react";
import "./elytestore.css";
import { Link } from 'react-router-dom'
/* ─────────────── colour tokens ─────────────── */
const palette = {
  dark: {
    bg: "#0A0A0B",
    bgCard: "#141416",
    bgCardHover: "#1A1A1E",
    surface: "#1E1E22",
    text: "#F5F5F3",
    textMuted: "#9A9A9E",
    accent: "#C8FF2E",
    accentHover: "#D4FF5A",
    border: "#2A2A2E",
    gradient1: "#C8FF2E",
    gradient2: "#2EFF8C",
    heroOverlay: "rgba(10,10,11,0.6)",
  },
  light: {
    bg: "#FAFAF8",
    bgCard: "#FFFFFF",
    bgCardHover: "#F5F5F0",
    surface: "#EEEEEA",
    text: "#1A1A1E",
    textMuted: "#6B6B70",
    accent: "#1A1A1E",
    accentHover: "#333338",
    border: "#E0E0DC",
    gradient1: "#1A1A1E",
    gradient2: "#4A4A50",
    heroOverlay: "rgba(250,250,248,0.55)",
  },
};

/* ─────────────── templates data ─────────────── */
const templates = [
  {
    id: "restaurant",
    niche: "Restaurants & Lounges",
    tag: "MOST POPULAR",
    headline: "Your food is fire. Your website should match.",
    desc: "Stunning, mobile-first websites for restaurants, cafes, and lounges in Lagos. Show off your menu, ambiance, and location — make customers book before they even taste the food.",
    features: ["Interactive Menu Display", "Reservation / WhatsApp Link", "Photo Gallery", "Google Maps Integration", "Mobile Responsive", "SEO Optimized"],
    price: "₦80,000",
    priceSetup: "₦120,000 with full setup",
    previewColors: ["#FF6B35", "#1A0F0A", "#FFF8F0", "#D4A574"],
    mockupStyle: "restaurant",
  },
  {
    id: "gym",
    niche: "Gyms & Fitness Studios",
    tag: "FOR FITNESS BRANDS",
    headline: "Built different. Your gym site should be too.",
    desc: "High-energy websites for gyms, fitness studios, and personal trainers. Showcase your space, trainers, class schedules, and membership plans — turn visitors into members.",
    features: ["Class Schedule Display", "Trainer Profiles", "Membership Plans", "Before/After Gallery", "WhatsApp Signup CTA", "Mobile Responsive"],
    price: "₦70,000",
    priceSetup: "₦100,000 with full setup",
    previewColors: ["#C8FF2E", "#0A0A0B", "#1A1A1E", "#F5F5F3"],
    mockupStyle: "gym",
  },
  {
    id: "logistics",
    niche: "Logistics & Dispatch",
    tag: "HIGH DEMAND",
    headline: "Move packages. Move your business online.",
    desc: "Clean, trust-building websites for logistics, courier, and dispatch companies across Nigeria. Show your coverage areas, services, and make it easy for clients to request pickups.",
    features: ["Service Areas Map", "Pricing Calculator", "Request Pickup Form", "Package Tracking Link", "Corporate Client Page", "Mobile Responsive"],
    price: "₦70,000",
    priceSetup: "₦100,000 with full setup",
    previewColors: ["#2E8BFF", "#0B1426", "#F0F6FF", "#1A3A5C"],
    mockupStyle: "logistics",
  },
];

const testimonials = [
  { name: "Chef Tunde", biz: "Amala Zone, Lekki", text: "My customers now check the menu online before coming. Reservations increased by 40% in the first month." },
  { name: "Coach Bimpe", biz: "FitLab Studio, VI", text: "The website looks world-class. New members say they found us online. Worth every naira." },
  { name: "Ade K.", biz: "SwiftDrop Logistics, Ikeja", text: "We used to only get clients through referrals. Now corporate clients find us on Google and take us seriously." },
];

/* ─────────────── useInView hook ─────────────── */
function useInView(opts = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold: 0.15, ...opts });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─────────────── browser mockup ─────────────── */
function BrowserMockup({ colors, type, t }) {
  const s = {
    wrap: { borderRadius: 14, overflow: "hidden", border: `1px solid ${t.border}`, boxShadow: "0 20px 60px rgba(0,0,0,0.25)", transition: "transform 0.4s ease, box-shadow 0.4s ease" },
    bar: { background: t.surface, padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 },
    dot: (c) => ({ width: 10, height: 10, borderRadius: "50%", background: c }),
    url: { flex: 1, background: t.bg, borderRadius: 6, padding: "5px 12px", fontSize: 11, color: t.textMuted, fontFamily: "'DM Sans',sans-serif" },
    body: { background: colors[1], minHeight: 220, padding: 0, position: "relative", overflow: "hidden" },
  };

  const RestaurantMock = () => (
    <div style={{ position: "relative", minHeight: 220 }}>
      <div style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[3]})`, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: colors[2], letterSpacing: 2 }}>AMALA ZONE</span>
      </div>
      <div style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {["Menu", "Reserve", "Gallery", "Contact"].map((x) => (
            <span key={x} style={{ fontSize: 10, color: colors[2], opacity: 0.7, fontFamily: "'DM Sans',sans-serif", padding: "4px 10px", border: `1px solid ${colors[2]}30`, borderRadius: 20 }}>{x}</span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[colors[0], colors[3], colors[0]].map((c, i) => (
            <div key={i} style={{ background: `${c}40`, height: 50, borderRadius: 8 }} />
          ))}
        </div>
        <div style={{ marginTop: 12, background: colors[0], color: colors[2], padding: "8px 16px", borderRadius: 8, textAlign: "center", fontSize: 11, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Book a Table →</div>
      </div>
    </div>
  );

  const GymMock = () => (
    <div style={{ position: "relative", minHeight: 220, background: colors[1] }}>
      <div style={{ padding: "20px 20px 10px" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 18, color: colors[0], letterSpacing: 1 }}>FITLAB</span>
        <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: colors[3], marginLeft: 8 }}>STUDIO</span>
      </div>
      <div style={{ padding: "0 20px" }}>
        <div style={{ fontSize: 26, fontFamily: "'Syne',sans-serif", fontWeight: 800, color: colors[3], lineHeight: 1.1 }}>PUSH YOUR<br /><span style={{ color: colors[0] }}>LIMITS</span></div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <div style={{ background: colors[0], color: colors[1], padding: "8px 16px", borderRadius: 6, fontSize: 10, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Join Now</div>
          <div style={{ border: `1px solid ${colors[3]}40`, color: colors[3], padding: "8px 16px", borderRadius: 6, fontSize: 10, fontFamily: "'DM Sans',sans-serif" }}>View Classes</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
          {["Strength", "HIIT", "Yoga", "Boxing"].map((x) => (
            <div key={x} style={{ background: `${colors[3]}10`, border: `1px solid ${colors[3]}15`, padding: "10px 12px", borderRadius: 8 }}>
              <span style={{ fontSize: 10, color: colors[0], fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{x}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const LogisticsMock = () => (
    <div style={{ position: "relative", minHeight: 220, background: colors[1] }}>
      <div style={{ background: `linear-gradient(135deg, ${colors[0]}20, ${colors[3]}40)`, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: colors[2] }}>SwiftDrop</span>
        <div style={{ display: "flex", gap: 12 }}>
          {["Track", "Services", "Contact"].map((x) => (
            <span key={x} style={{ fontSize: 10, color: colors[2], opacity: 0.8, fontFamily: "'DM Sans',sans-serif" }}>{x}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: "16px 20px" }}>
        <div style={{ fontSize: 20, fontFamily: "'Syne',sans-serif", fontWeight: 700, color: colors[2], lineHeight: 1.2 }}>Delivering <span style={{ color: colors[0] }}>across Nigeria</span></div>
        <div style={{ background: `${colors[0]}15`, border: `1px solid ${colors[0]}30`, borderRadius: 10, padding: 14, marginTop: 12 }}>
          <div style={{ fontSize: 9, color: colors[2], opacity: 0.6, fontFamily: "'DM Sans',sans-serif", marginBottom: 6 }}>TRACK YOUR PACKAGE</div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1, background: `${colors[2]}10`, borderRadius: 6, padding: "8px 10px", fontSize: 10, color: `${colors[2]}60`, fontFamily: "'DM Sans',sans-serif" }}>Enter tracking ID...</div>
            <div style={{ background: colors[0], color: "#fff", padding: "8px 14px", borderRadius: 6, fontSize: 10, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>Track</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
          {[{ n: "500+", l: "Deliveries/day" }, { n: "36", l: "States covered" }, { n: "99%", l: "On-time rate" }].map((x) => (
            <div key={x.n} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: colors[0], fontFamily: "'Syne',sans-serif" }}>{x.n}</div>
              <div style={{ fontSize: 8, color: `${colors[2]}70`, fontFamily: "'DM Sans',sans-serif" }}>{x.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const mocks = { restaurant: <RestaurantMock />, gym: <GymMock />, logistics: <LogisticsMock /> };

  return (
    <div style={s.wrap} className="mockup-card">
      <div style={s.bar}>
        <div style={s.dot("#FF5F57")} /><div style={s.dot("#FEBC2E")} /><div style={s.dot("#28C840")} />
        <div style={s.url}>www.yoursite.com</div>
      </div>
      <div style={s.body}>{mocks[type]}</div>
    </div>
  );
}

/* ─────────────── main app ─────────────── */
export default function ElyteStore() {
  const [dark, setDark] = useState(true);
  const t = dark ? palette.dark : palette.light;
  const BRAND = "Elyte";
  const [heroRef, heroVis] = useInView();
  const [tempRef, tempVis] = useInView();
  const [procRef, procVis] = useInView();
  const [testRef, testVis] = useInView();
  const [ctaRef, ctaVis] = useInView();
  const [activeTemplate, setActiveTemplate] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const WHATSAPP = "https://wa.me/2348107982490";

  /* Set CSS variables based on theme */
  useEffect(() => {
    document.documentElement.style.setProperty("--text", t.text);
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.style.setProperty("--accent-glow", `${t.accent}40`);
  }, [dark, t]);

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "background 0.5s ease, color 0.5s ease", overflowX: "hidden" }}>

      {/* ─── NAV ─── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", background: `${t.bg}E0`, backdropFilter: "blur(20px)", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, cursor: "pointer", background: `linear-gradient(135deg, ${t.gradient1}, ${t.gradient2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{BRAND}</div>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="nav-links-desktop">
          {["Templates", "Process", "Pricing", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{ fontSize: 14, color: t.textMuted, textDecoration: "none", cursor: "pointer", transition: "color 0.3s", fontWeight: 500 }}>{l}</a>
          ))}
          <button onClick={() => setDark(!dark)} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 50, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16, transition: "all 0.3s" }} title="Toggle theme">
            {dark ? "☀️" : "🌙"}
          </button>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" style={{ background: t.accent, color: dark ? "#0A0A0B" : "#FFFFFF", padding: "10px 22px", borderRadius: 50, fontSize: 13, fontWeight: 700, textDecoration: "none", fontFamily: "'Syne',sans-serif", letterSpacing: 0.5 }}>Get Started →</a>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section ref={heroRef} style={{ padding: "160px 32px 80px", maxWidth: 1200, margin: "0 auto" }}>
        <div className="hero-grid" style={{ display: "flex", gap: 60, alignItems: "center" }}>
          <div className={`hero-text ${heroVis ? "slide-right" : ""}`} style={{ flex: 1, opacity: heroVis ? undefined : 0 }}>
            <div style={{ display: "inline-block", background: `${t.accent}18`, border: `1px solid ${t.accent}40`, borderRadius: 50, padding: "6px 18px", marginBottom: 24 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: t.accent, fontFamily: "'Syne',sans-serif", letterSpacing: 1 }}>🚀 PREMIUM WEBSITES FOR NIGERIAN BUSINESSES</span>
            </div>
            <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 52, lineHeight: 1.08, marginBottom: 20, letterSpacing: -1 }}>
              Your business is<br />
              <span style={{ background: `linear-gradient(135deg, ${t.gradient1}, ${t.gradient2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>already great.</span><br />
              Let your website<br />prove it.
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: t.textMuted, maxWidth: 480, marginBottom: 36 }}>
              Professional, mobile-first websites built specifically for restaurants, gyms, and logistics companies in Lagos. Ready in 48 hours. Starting from ₦70,000.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="cta-btn" style={{ background: t.accent, color: dark ? "#0A0A0B" : "#FFFFFF", padding: "16px 36px", borderRadius: 50, fontSize: 15, fontWeight: 700, textDecoration: "none", fontFamily: "'Syne',sans-serif", transition: "all 0.3s", display: "inline-block" }}>
                Chat on WhatsApp →
              </a>
              <a href="#templates" style={{ border: `2px solid ${t.border}`, color: t.text, padding: "16px 36px", borderRadius: 50, fontSize: 15, fontWeight: 600, textDecoration: "none", fontFamily: "'Syne',sans-serif", transition: "all 0.3s" }}>
                View Templates
              </a>
            </div>
            <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
              {[{ n: "50+", l: "Sites Delivered" }, { n: "48hr", l: "Turnaround" }, { n: "100%", l: "Mobile Ready" }].map((s, i) => (
                <div key={i} className={heroVis ? `fade-up stagger-${i + 3}` : ""} style={{ opacity: heroVis ? undefined : 0 }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, background: `linear-gradient(135deg, ${t.gradient1}, ${t.gradient2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.n}</div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1 }} className={heroVis ? "fade-up stagger-2" : ""}>
            <div style={{ animation: "float 4s ease-in-out infinite", opacity: heroVis ? 1 : 0 }}>
              <BrowserMockup colors={templates[0].previewColors} type="restaurant" t={t} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div style={{ overflow: "hidden", padding: "20px 0", borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", whiteSpace: "nowrap" }}>
          {[...Array(2)].map((_, ri) => (
            <div key={ri} style={{ display: "flex", gap: 48, paddingRight: 48 }}>
              {["RESTAURANTS", "LOUNGES", "GYMS", "FITNESS STUDIOS", "LOGISTICS", "DISPATCH", "CAFES", "COURIER"].map((w, i) => (
                <span key={i} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 14, letterSpacing: 4, color: i % 2 === 0 ? t.accent : t.textMuted }}>{w}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─── TEMPLATES ─── */}
      <section id="templates" ref={tempRef} style={{ padding: "100px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }} className={tempVis ? "fade-up" : ""}>
          <span style={{ fontSize: 12, fontWeight: 700, color: t.accent, letterSpacing: 3, fontFamily: "'Syne',sans-serif" }}>TEMPLATES</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 40, marginTop: 12, lineHeight: 1.1 }}>Pick your niche. Get online fast.</h2>
          <p style={{ color: t.textMuted, marginTop: 12, fontSize: 16, maxWidth: 560, margin: "12px auto 0" }}>Each template is designed specifically for businesses in Nigeria. Mobile-first, fast, and built to convert visitors into customers.</p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
          {templates.map((tp, i) => (
            <button key={tp.id} onClick={() => setActiveTemplate(i)} className="template-tab" style={{
              background: activeTemplate === i ? t.accent : "transparent",
              color: activeTemplate === i ? (dark ? "#0A0A0B" : "#FFFFFF") : t.textMuted,
              border: `1px solid ${activeTemplate === i ? t.accent : t.border}`,
              padding: "10px 24px", borderRadius: 50, fontSize: 13, fontWeight: 600,
              cursor: "pointer", fontFamily: "'Syne',sans-serif", transition: "all 0.3s", letterSpacing: 0.5,
            }}>{tp.niche}</button>
          ))}
        </div>

        {(() => {
          const tp = templates[activeTemplate];
          return (
            <div className="template-grid" key={tp.id} style={{ display: "flex", gap: 48, alignItems: "center", animation: "fadeUp 0.5s ease-out" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "inline-block", background: `${t.accent}18`, border: `1px solid ${t.accent}40`, borderRadius: 50, padding: "4px 14px", marginBottom: 16 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: t.accent, letterSpacing: 1.5, fontFamily: "'Syne',sans-serif" }}>{tp.tag}</span>
                </div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 30, lineHeight: 1.15, marginBottom: 16 }}>{tp.headline}</h3>
                <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>{tp.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
                  {tp.features.map((f, i) => (
                    <span key={i} className="feature-chip" onMouseEnter={() => setHoveredFeature(`${tp.id}-${i}`)} onMouseLeave={() => setHoveredFeature(null)} style={{
                      background: hoveredFeature === `${tp.id}-${i}` ? `${t.accent}25` : t.surface,
                      border: `1px solid ${hoveredFeature === `${tp.id}-${i}` ? t.accent : t.border}`,
                      padding: "8px 16px", borderRadius: 50, fontSize: 12, fontWeight: 500, color: t.text, transition: "all 0.3s", cursor: "default",
                    }}>✓ {f}</span>
                  ))}
                </div>
                <div style={{ marginBottom: 28 }}>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 32 }}>{tp.price}</span>
                  <span style={{ color: t.textMuted, fontSize: 14, marginLeft: 8 }}>template only</span>
                  <div style={{ color: t.textMuted, fontSize: 13, marginTop: 4 }}>{tp.priceSetup} — deployed and ready in 48hrs</div>
                </div>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="cta-btn" style={{ background: t.accent, color: dark ? "#0A0A0B" : "#FFFFFF", padding: "14px 32px", borderRadius: 50, fontSize: 14, fontWeight: 700, textDecoration: "none", fontFamily: "'Syne',sans-serif", transition: "all 0.3s", display: "inline-block" }}>
                  Order This Template →
                </a>
                <Link to={`/${tp.id}`} style={{ 
  border: `2px solid ${t.border}`, color: t.text, 
  padding: "14px 32px", borderRadius: 50, fontSize: 14, 
  fontWeight: 700, textDecoration: "none", 
  fontFamily: "'Syne',sans-serif", display: "inline-block",
  marginLeft: 12 
}}>
  View Live Demo →
</Link>
              </div>
              <div style={{ flex: 1 }}>
                <BrowserMockup colors={tp.previewColors} type={tp.mockupStyle} t={t} />
              </div>
            </div>
          );
        })()}
      </section>

      {/* ─── PROCESS ─── */}
      <section id="process" ref={procRef} style={{ background: t.surface, padding: "100px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }} className={procVis ? "fade-up" : ""}>
            <span style={{ fontSize: 12, fontWeight: 700, color: t.accent, letterSpacing: 3, fontFamily: "'Syne',sans-serif" }}>HOW IT WORKS</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 40, marginTop: 12 }}>From chat to live website in 48 hours</h2>
          </div>
          <div className="process-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 20 }}>
            {[
              { step: "01", title: "Chat Us", desc: "Message us on WhatsApp. Tell us your business and what you need.", icon: "💬" },
              { step: "02", title: "Pick Template", desc: "Choose your niche template. Share your logo, menu, photos, and content.", icon: "🎨" },
              { step: "03", title: "We Build", desc: "We customize everything for your brand. Mobile-perfect. Fast loading.", icon: "⚡" },
              { step: "04", title: "Go Live", desc: "Your site goes live on your domain. Start getting customers from Google.", icon: "🚀" },
            ].map((p, i) => (
              <div key={i} className={`process-card ${procVis ? `fade-up stagger-${i + 1}` : ""}`} style={{
                background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: 28,
                transition: "all 0.3s", cursor: "default", opacity: procVis ? undefined : 0,
              }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{p.icon}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 11, color: t.accent, letterSpacing: 2, marginBottom: 8 }}>STEP {p.step}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{p.title}</div>
                <div style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.6 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" style={{ padding: "100px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: t.accent, letterSpacing: 3, fontFamily: "'Syne',sans-serif" }}>PRICING</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 40, marginTop: 12 }}>Simple. Transparent. No wahala.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, maxWidth: 960, margin: "0 auto" }}>
          {[
            { name: "Template Only", price: "₦25,000 – ₦40,000", desc: "Get the code files. Deploy it yourself or with your developer.", items: ["Source code files", "Documentation", "Mobile responsive", "1 revision round"], pop: false },
            { name: "Template + Setup", price: "₦70,000 – ₦120,000", desc: "We customize and deploy everything for you. Ready in 48 hours.", items: ["Full customization", "Domain setup", "Mobile responsive", "2 revision rounds", "Paystack/WhatsApp integration", "48hr delivery"], pop: true },
            { name: "Monthly Retainer", price: "₦10,000 / month", desc: "Ongoing support, updates, and hosting. Your site stays fresh.", items: ["Hosting management", "Content updates", "Performance monitoring", "Priority WhatsApp support"], pop: false },
          ].map((pl, i) => (
            <div key={i} style={{
              background: pl.pop ? t.accent : t.bgCard, color: pl.pop ? (dark ? "#0A0A0B" : "#FFFFFF") : t.text,
              border: `1px solid ${pl.pop ? t.accent : t.border}`, borderRadius: 20, padding: 36,
              transform: pl.pop ? "scale(1.04)" : "none", position: "relative", transition: "all 0.3s",
            }}>
              {pl.pop && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: dark ? "#0A0A0B" : "#FFFFFF", color: t.accent, padding: "4px 16px", borderRadius: 50, fontSize: 10, fontWeight: 700, fontFamily: "'Syne',sans-serif", letterSpacing: 1.5, border: `2px solid ${t.accent}` }}>RECOMMENDED</div>}
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 8, letterSpacing: 0.5 }}>{pl.name}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 28, marginBottom: 12 }}>{pl.price}</div>
              <div style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.8, marginBottom: 24 }}>{pl.desc}</div>
              {pl.items.map((item, j) => (
                <div key={j} style={{ fontSize: 13, padding: "6px 0", borderTop: `1px solid ${pl.pop ? (dark ? "#0A0A0B20" : "#FFFFFF20") : t.border}`, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: pl.pop ? (dark ? "#0A0A0B" : "#FFFFFF") : t.accent, fontWeight: 700 }}>✓</span> {item}
                </div>
              ))}
              <a href={WHATSAPP} target="_blank" rel="noreferrer" style={{
                display: "block", textAlign: "center", marginTop: 24,
                background: pl.pop ? (dark ? "#0A0A0B" : "#FFFFFF") : t.accent,
                color: pl.pop ? t.accent : (dark ? "#0A0A0B" : "#FFFFFF"),
                padding: "14px 24px", borderRadius: 50, fontSize: 14, fontWeight: 700,
                textDecoration: "none", fontFamily: "'Syne',sans-serif",
              }}>Get Started →</a>
            </div>
          ))}
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section ref={testRef} style={{ background: t.surface, padding: "100px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }} className={testVis ? "fade-up" : ""}>
            <span style={{ fontSize: 12, fontWeight: 700, color: t.accent, letterSpacing: 3, fontFamily: "'Syne',sans-serif" }}>TESTIMONIALS</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 40, marginTop: 12 }}>What business owners say</h2>
          </div>
          <div className="testimonial-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            {testimonials.map((tm, i) => (
              <div key={i} className={testVis ? `fade-up stagger-${i + 1}` : ""} style={{
                background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: 32, opacity: testVis ? undefined : 0,
              }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>★★★★★</div>
                <p style={{ color: t.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{tm.text}"</p>
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14 }}>{tm.name}</div>
                  <div style={{ color: t.textMuted, fontSize: 12 }}>{tm.biz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" ref={ctaRef} style={{ padding: "100px 32px", maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <div className={ctaVis ? "scale-in" : ""} style={{ opacity: ctaVis ? 1 : 0, background: `linear-gradient(135deg, ${t.accent}15, ${t.accent}05)`, border: `1px solid ${t.accent}30`, borderRadius: 24, padding: "80px 40px", maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 36, marginBottom: 16, lineHeight: 1.15 }}>Ready to take your<br />business online?</h2>
          <p style={{ color: t.textMuted, fontSize: 16, marginBottom: 36, maxWidth: 480, margin: "0 auto 36px" }}>Message us on WhatsApp right now. Pick a template, send your content, and your website goes live within 48 hours.</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="cta-btn" style={{
            background: t.accent, color: dark ? "#0A0A0B" : "#FFFFFF",
            padding: "18px 48px", borderRadius: 50, fontSize: 17, fontWeight: 700,
            textDecoration: "none", fontFamily: "'Syne',sans-serif", transition: "all 0.3s", display: "inline-block",
          }}>
            Chat on WhatsApp Now →
          </a>
          <div style={{ color: t.textMuted, fontSize: 13, marginTop: 16 }}>⚡ Average reply time: under 5 minutes</div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ borderTop: `1px solid ${t.border}`, padding: "48px 32px", maxWidth: 1200, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40 }}>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 12, background: `linear-gradient(135deg, ${t.gradient1}, ${t.gradient2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{BRAND}</div>
            <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.6, maxWidth: 320 }}>Premium websites built for Nigerian businesses. We help restaurants, gyms, and logistics companies get online fast and look professional.</p>
          </div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, marginBottom: 16, letterSpacing: 1 }}>TEMPLATES</div>
            {["Restaurants & Lounges", "Gyms & Fitness", "Logistics & Dispatch"].map((l) => (
              <div key={l} style={{ color: t.textMuted, fontSize: 13, marginBottom: 8, cursor: "pointer" }}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, marginBottom: 16, letterSpacing: 1 }}>CONTACT</div>
            <div style={{ color: t.textMuted, fontSize: 13, marginBottom: 8 }}>Lagos, Nigeria</div>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" style={{ color: t.accent, fontSize: 13, textDecoration: "none", fontWeight: 600 }}>WhatsApp Us →</a>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${t.border}`, marginTop: 40, paddingTop: 24, textAlign: "center", color: t.textMuted, fontSize: 12 }}>
          © 2026 {BRAND}. Built with 🔥 in Lagos.
        </div>
      </footer>
    </div>
  );
}