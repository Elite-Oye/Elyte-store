import { useState, useEffect, useRef } from "react";
import "./logistics.css";
import { Link } from 'react-router-dom'
/* ════════════════════════════════════════════
   LOGISTICS TEMPLATE — "SwiftDrop"
   A professional logistics / dispatch website
   Designed for Nigerian courier & logistics businesses
   ════════════════════════════════════════════ */

const COMPANY = {
  name: "SwiftDrop",
  tagline: "Delivering Trust Across Nigeria",
  about: "SwiftDrop is Lagos' fastest-growing logistics company, providing reliable same-day and next-day delivery services across all 36 states. From e-commerce packages to corporate documents, we move what matters most — on time, every time.",
  phone: "+234 800 000 0000",
  whatsapp: "https://wa.me/2348107982490",
  email: "hello@swiftdrop.ng",
  address: "7 Allen Avenue, Ikeja, Lagos",
  hours: { weekday: "7:00 AM – 9:00 PM", saturday: "8:00 AM – 6:00 PM", sunday: "Closed" },
};

const services = [
  { name: "Same-Day Delivery", desc: "Pick up and deliver within Lagos in hours. Perfect for urgent documents and e-commerce orders.", icon: "⚡", time: "2-6 hours", price: "From ₦1,500" },
  { name: "Next-Day Interstate", desc: "Reliable overnight delivery to major cities — Abuja, Port Harcourt, Ibadan, Kano and more.", icon: "🚛", time: "12-24 hours", price: "From ₦3,500" },
  { name: "Corporate Logistics", desc: "Dedicated fleet and account manager for businesses with regular shipping needs. Volume discounts available.", icon: "🏢", time: "Custom SLA", price: "Custom pricing" },
  { name: "E-Commerce Fulfilment", desc: "Warehouse, pick, pack and ship. We handle your online store logistics end to end.", icon: "📦", time: "Same-day dispatch", price: "From ₦800/order" },
  { name: "Bulk & Freight", desc: "Large shipments, pallets, and heavy cargo moved safely across Nigeria with full insurance.", icon: "🏗️", time: "1-3 days", price: "Get a quote" },
  { name: "International Shipping", desc: "Door-to-door import and export services. We handle customs clearance for you.", icon: "🌍", time: "5-14 days", price: "From ₦15,000" },
];

const coverageAreas = [
  { region: "Lagos", cities: "Ikeja, Lekki, VI, Surulere, Ajah, Ikorodu, Epe", color: "#2E8BFF" },
  { region: "South-West", cities: "Ibadan, Abeokuta, Osogbo, Akure, Ado-Ekiti", color: "#2EFFB5" },
  { region: "South-East", cities: "Owerri, Enugu, Onitsha, Aba, Umuahia", color: "#FFB52E" },
  { region: "South-South", cities: "Port Harcourt, Benin, Warri, Calabar, Uyo", color: "#FF5A2E" },
  { region: "North-Central", cities: "Abuja, Jos, Ilorin, Minna, Lokoja", color: "#B52EFF" },
  { region: "North", cities: "Kano, Kaduna, Bauchi, Sokoto, Maiduguri", color: "#FF2E7A" },
];

const steps = [
  { num: "01", title: "Request Pickup", desc: "Send us your pickup and delivery details via WhatsApp or our booking form.", icon: "📱" },
  { num: "02", title: "We Collect", desc: "Our rider arrives at your location within 30-60 minutes to pick up your package.", icon: "🏍️" },
  { num: "03", title: "Track Live", desc: "Get real-time updates on your package location via WhatsApp notifications.", icon: "📍" },
  { num: "04", title: "Delivered", desc: "Package arrives safely. Recipient confirms delivery. You get notified instantly.", icon: "✅" },
];

const testimonials = [
  { name: "Funke A.", biz: "Online Fashion Store", text: "SwiftDrop handles all my Shopify orders. My customers get their clothes same-day in Lagos. Game changer for my business.", rating: 5 },
  { name: "Chike O.", biz: "Law Firm, VI", text: "We send confidential documents daily. SwiftDrop is reliable, discreet, and always on time. Best logistics partner we've had.", rating: 5 },
  { name: "Aisha M.", biz: "Food Business, Abuja", text: "Interstate delivery to Abuja used to be a headache. SwiftDrop made it seamless. My frozen goods arrive fresh every time.", rating: 5 },
];

/* ─── themes ─── */
const themes = {
  dark: {
    bg: "#070B14", bgAlt: "#0C1220", card: "#111827", surface: "#1A2236",
    text: "#F0F4FA", textMuted: "#7A8BA8", accent: "#2E8BFF", accentSoft: "#2E8BFF20",
    accentText: "#FFFFFF", border: "#1E2A42", green: "#22C55E", greenSoft: "#22C55E20",
    gradient: "linear-gradient(135deg, #2E8BFF, #06B6D4)",
  },
  light: {
    bg: "#F5F8FC", bgAlt: "#EBF0F7", card: "#FFFFFF", surface: "#E2E9F2",
    text: "#0F172A", textMuted: "#5A6A82", accent: "#1D6FDB", accentSoft: "#1D6FDB15",
    accentText: "#FFFFFF", border: "#D0D9E6", green: "#16A34A", greenSoft: "#16A34A15",
    gradient: "linear-gradient(135deg, #1D6FDB, #0891B2)",
  },
};

function useInView() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, v];
}

function Counter({ end, suffix = "", visible }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let s = 0; const step = end / 125;
    const t = setInterval(() => { s += step; if (s >= end) { setVal(end); clearInterval(t); } else setVal(Math.floor(s)); }, 16);
    return () => clearInterval(t);
  }, [visible, end]);
  return <span>{val}{suffix}</span>;
}

export default function LogisticsTemplate() {
  const [dark, setDark] = useState(true);
  const t = dark ? themes.dark : themes.light;
  const [mobileMenu, setMobileMenu] = useState(false);
  const [trackId, setTrackId] = useState("");

  const [heroRef, heroVis] = useInView();
  const [servRef, servVis] = useInView();
  const [howRef, howVis] = useInView();
  const [coverRef, coverVis] = useInView();
  const [statsRef, statsVis] = useInView();
  const [testRef, testVis] = useInView();
  const [ctaRef, ctaVis] = useInView();

  /* Set CSS variables for dynamic theme values */
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.style.setProperty("--accent-fade", `${t.accent}40`);
    document.documentElement.style.setProperty("--card", t.card);
    document.documentElement.style.setProperty("--text", t.text);
  }, [dark, t]);

  const navLinks = ["Services", "How It Works", "Coverage", "Contact"];

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "all 0.4s", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, padding: "12px 36px", display: "flex", justifyContent: "space-between", alignItems: "center", background: `${t.bg}E8`, backdropFilter: "blur(20px)", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: t.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📦</div>
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: -0.5 }}>{COMPANY.name}</span>
        </div>
       <div className="nav-d" style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <Link to="/" style={{ 
              color: t.accent, textDecoration: "none", fontSize: 12, fontWeight: 700,
              padding: "6px 16px", borderRadius: 8, border: `1px solid ${t.accent}30`,
              transition: "all 0.3s", whiteSpace: "nowrap"
            }}>
              ← Elyte
            </Link>
            {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="nav-a" style={{ color: t.textMuted, textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.3s" }}>{l}</a>
          ))}
          <button onClick={() => setDark(!dark)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 8, width: 36, height: 36, cursor: "pointer", fontSize: 14, color: t.textMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {dark ? "☀" : "☾"}
          </button>
          <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer" style={{ background: t.gradient, color: "#FFF", padding: "10px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>
            Request Pickup →
          </a>
        </div>
        <button className="mob-b" onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "none", border: "none", color: t.text, fontSize: 24, cursor: "pointer", alignItems: "center" }}>
          {mobileMenu ? "✕" : "☰"}
        </button>
      </nav>

      {mobileMenu && (
        <div style={{ position: "fixed", inset: 0, top: 56, background: `${t.bg}F8`, backdropFilter: "blur(20px)", zIndex: 190, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} onClick={() => setMobileMenu(false)} style={{ color: t.text, textDecoration: "none", fontSize: 20, fontWeight: 700 }}>{l}</a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section ref={heroRef} style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 36px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", right: "0", width: 500, height: 500, borderRadius: "50%", background: `${t.accent}06`, filter: "blur(120px)" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div className="hero-flex" style={{ display: "flex", gap: 60, alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <div className={heroVis ? "sr" : ""} style={{ opacity: heroVis ? undefined : 0 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: t.greenSoft, border: `1px solid ${t.green}30`, borderRadius: 50, padding: "6px 16px", marginBottom: 28 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.green, position: "relative" }}>
                    <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: t.green, animation: "ping 1.5s infinite" }} />
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: t.green }}>Live Tracking Available</span>
                </div>
              </div>

              <h1 className={`hero-h1 ${heroVis ? "fu d1" : ""}`} style={{ fontWeight: 900, fontSize: 52, lineHeight: 1.1, marginBottom: 20, letterSpacing: -1, opacity: heroVis ? undefined : 0 }}>
                Delivering <span style={{ background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>trust</span> across<br />all 36 states.
              </h1>

              <p className={heroVis ? "fu d2" : ""} style={{ fontSize: 17, color: t.textMuted, maxWidth: 480, lineHeight: 1.7, marginBottom: 32, opacity: heroVis ? undefined : 0, fontWeight: 300 }}>
                Same-day delivery in Lagos. Next-day to anywhere in Nigeria. Real-time tracking. Safe handling. On-time, every time.
              </p>

              {/* tracking box */}
              <div className={heroVis ? "fu d3" : ""} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: "20px 24px", maxWidth: 480, marginBottom: 32, opacity: heroVis ? undefined : 0 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.textMuted, letterSpacing: 2, marginBottom: 10, textTransform: "uppercase" }}>Track Your Package</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    value={trackId} onChange={(e) => setTrackId(e.target.value)}
                    placeholder="Enter tracking ID (e.g. SD-28374)"
                    style={{ flex: 1, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, padding: "12px 16px", fontSize: 14, color: t.text, fontFamily: "'JetBrains Mono',monospace", outline: "none" }}
                  />
                  <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer" style={{ background: t.gradient, color: "#FFF", padding: "12px 24px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>
                    Track →
                  </a>
                </div>
              </div>

              <div className={heroVis ? "fu d4" : ""} style={{ display: "flex", gap: 32, opacity: heroVis ? undefined : 0 }}>
                {[{ n: "10K+", l: "Deliveries Monthly" }, { n: "36", l: "States Covered" }, { n: "99.2%", l: "On-Time Rate" }].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontWeight: 900, fontSize: 24, background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.n}</div>
                    <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2, fontWeight: 500 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* right side — delivery animation */}
            <div style={{ flex: 1 }} className={heroVis ? "fu d3" : ""}>
              <div style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 20, padding: 32, position: "relative" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 2, marginBottom: 20 }}>LIVE DELIVERY</div>
                {/* animated route */}
                <div style={{ position: "relative", height: 180, background: t.surface, borderRadius: 12, overflow: "hidden", marginBottom: 20 }}>
                  <div style={{ position: "absolute", top: "50%", left: 24, right: 24, height: 2, background: `${t.accent}30`, transform: "translateY(-50%)" }}>
                    <div style={{ position: "absolute", top: -5, width: 12, height: 12, borderRadius: "50%", background: t.accent, animation: "moveRight 3s ease-in-out infinite alternate" }} />
                  </div>
                  <div style={{ position: "absolute", top: "50%", left: 24, transform: "translateY(-50%)", background: t.green, width: 10, height: 10, borderRadius: "50%" }} />
                  <div style={{ position: "absolute", top: "50%", right: 24, transform: "translateY(-50%)", background: t.accent, width: 10, height: 10, borderRadius: "50%" }} />
                  <div style={{ position: "absolute", top: "32%", left: 16, fontSize: 10, color: t.textMuted }}>📍 Ikeja</div>
                  <div style={{ position: "absolute", top: "32%", right: 16, fontSize: 10, color: t.textMuted }}>📍 Lekki</div>
                  <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, textAlign: "center", fontSize: 11, color: t.green, fontWeight: 600 }}>🏍️ Rider en route — ETA 35 mins</div>
                </div>
                {/* tracking details */}
                {[
                  { time: "2:30 PM", event: "Package picked up", status: "done" },
                  { time: "2:45 PM", event: "In transit — rider assigned", status: "done" },
                  { time: "3:05 PM", event: "Estimated delivery", status: "pending" },
                ].map((step, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderTop: i > 0 ? `1px solid ${t.border}` : "none" }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: step.status === "done" ? t.green : `${t.accent}40`, flexShrink: 0 }} />
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: t.textMuted, width: 70 }}>{step.time}</div>
                    <div style={{ fontSize: 13, fontWeight: step.status === "done" ? 500 : 400, color: step.status === "done" ? t.text : t.textMuted }}>{step.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" ref={servRef} className="sec" style={{ padding: "120px 36px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }} className={servVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 3 }}>WHAT WE DO</span>
            <h2 style={{ fontWeight: 800, fontSize: 40, marginTop: 10, letterSpacing: -0.5 }}>Services built for <span style={{ background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Nigerian business</span></h2>
          </div>
          <div className="svc-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {services.map((s, i) => (
              <div key={i} className={`svc-card ${servVis ? `fu d${Math.min(i + 1, 6)}` : ""}`} style={{
                background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "28px 24px",
                transition: "all 0.3s", cursor: "default", opacity: servVis ? undefined : 0,
              }}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{s.name}</div>
                <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.6, marginBottom: 18, fontWeight: 300 }}>{s.desc}</p>
                <div style={{ display: "flex", gap: 12, fontSize: 12 }}>
                  <span style={{ background: t.accentSoft, color: t.accent, padding: "4px 10px", borderRadius: 6, fontWeight: 600 }}>⏱ {s.time}</span>
                  <span style={{ background: t.surface, color: t.textMuted, padding: "4px 10px", borderRadius: 6, fontWeight: 600 }}>{s.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" ref={howRef} className="sec" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }} className={howVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 3 }}>PROCESS</span>
            <h2 style={{ fontWeight: 800, fontSize: 40, marginTop: 10, letterSpacing: -0.5 }}>How it works</h2>
          </div>
          <div className="step-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 0 }}>
            {steps.map((s, i) => (
              <div key={i} className={`step-card ${howVis ? `fu d${i + 1}` : ""}`} style={{
                padding: "32px 24px", borderRight: i < 3 ? `1px solid ${t.border}` : "none",
                transition: "all 0.3s", opacity: howVis ? undefined : 0, textAlign: "center",
              }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: t.accent, fontWeight: 700, letterSpacing: 2, marginBottom: 8 }}>STEP {s.num}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{s.title}</div>
                <div style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.6, fontWeight: 300 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section id="coverage" ref={coverRef} className="sec" style={{ padding: "120px 36px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }} className={coverVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 3 }}>NATIONWIDE</span>
            <h2 style={{ fontWeight: 800, fontSize: 40, marginTop: 10, letterSpacing: -0.5 }}>We deliver <span style={{ background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>everywhere</span></h2>
          </div>
          <div className="cover-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {coverageAreas.map((a, i) => (
              <div key={i} className={`area-chip ${coverVis ? `fu d${Math.min(i + 1, 6)}` : ""}`} style={{
                background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: "24px 22px",
                transition: "all 0.3s", opacity: coverVis ? undefined : 0,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: a.color }} />
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{a.region}</div>
                </div>
                <div style={{ color: t.textMuted, fontSize: 12, lineHeight: 1.6 }}>{a.cities}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{ padding: "80px 36px", borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div className="stats-grid" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 24, textAlign: "center" }}>
          {[
            { end: 10, suffix: "K+", label: "Monthly Deliveries" },
            { end: 36, suffix: "", label: "States Covered" },
            { end: 99, suffix: "%", label: "On-Time Delivery" },
            { end: 2000, suffix: "+", label: "Business Clients" },
          ].map((s, i) => (
            <div key={i} className={statsVis ? `fu d${i + 1}` : ""} style={{ opacity: statsVis ? undefined : 0 }}>
              <div style={{ fontWeight: 900, fontSize: 42, background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                <Counter end={s.end} suffix={s.suffix} visible={statsVis} />
              </div>
              <div style={{ fontSize: 12, color: t.textMuted, marginTop: 6, fontWeight: 600, letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section ref={testRef} className="sec" style={{ padding: "120px 36px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }} className={testVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 3 }}>TESTIMONIALS</span>
            <h2 style={{ fontWeight: 800, fontSize: 40, marginTop: 10, letterSpacing: -0.5 }}>Trusted by businesses across Nigeria</h2>
          </div>
          <div className="test-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {testimonials.map((tm, i) => (
              <div key={i} className={testVis ? `fu d${i + 1}` : ""} style={{
                background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, padding: "28px 24px",
                opacity: testVis ? undefined : 0,
              }}>
                <div style={{ color: "#FBBF24", fontSize: 18, marginBottom: 14, letterSpacing: 2 }}>{"★".repeat(tm.rating)}</div>
                <p style={{ color: t.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic", fontWeight: 300 }}>"{tm.text}"</p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{tm.name}</div>
                  <div style={{ color: t.textMuted, fontSize: 12 }}>{tm.biz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" ref={ctaRef} className="sec" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }} className={ctaVis ? "si" : ""}>
          <div style={{ background: `linear-gradient(135deg, ${t.accent}10, ${t.accent}04)`, border: `1px solid ${t.accent}25`, borderRadius: 20, padding: "72px 40px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: `${t.accent}08`, filter: "blur(60px)" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 3 }}>GET STARTED</span>
            <h2 style={{ fontWeight: 800, fontSize: 36, marginTop: 12, marginBottom: 16, lineHeight: 1.15, letterSpacing: -0.5 }}>
              Need something <span style={{ background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>delivered?</span>
            </h2>
            <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.7, marginBottom: 36, maxWidth: 440, margin: "0 auto 36px" }}>
              Message us on WhatsApp with your pickup and delivery details. We'll send a rider to you within the hour.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={COMPANY.whatsapp} target="_blank" rel="noreferrer" className="cta-btn" style={{
                background: t.gradient, color: "#FFF", padding: "18px 44px", borderRadius: 10,
                fontSize: 15, fontWeight: 700, textDecoration: "none", display: "inline-block", transition: "all 0.3s",
              }}>
                Request Pickup on WhatsApp →
              </a>
            </div>
            <div style={{ marginTop: 20, color: t.textMuted, fontSize: 13 }}>
              📞 {COMPANY.phone} · 📧 {COMPANY.email}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${t.border}`, padding: "48px 36px 28px", background: t.bgAlt }}>
        <div className="footer-grid" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 36 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 6, background: t.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📦</div>
              <span style={{ fontWeight: 800, fontSize: 18 }}>{COMPANY.name}</span>
            </div>
            <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>Delivering trust across Nigeria. Same-day Lagos delivery. Next-day nationwide.</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: 1.5, marginBottom: 14, textTransform: "uppercase" }}>Services</div>
            {["Same-Day Delivery", "Interstate Shipping", "Corporate Logistics", "E-Commerce"].map((s) => (
              <div key={s} style={{ color: t.textMuted, fontSize: 12, marginBottom: 8 }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: 1.5, marginBottom: 14, textTransform: "uppercase" }}>Company</div>
            {["About Us", "Coverage", "Careers", "Blog"].map((s) => (
              <div key={s} style={{ color: t.textMuted, fontSize: 12, marginBottom: 8 }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: 1.5, marginBottom: 14, textTransform: "uppercase" }}>Contact</div>
            <div style={{ color: t.textMuted, fontSize: 12, lineHeight: 2 }}>
              {COMPANY.address}<br />{COMPANY.phone}<br />{COMPANY.email}
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1100, margin: "36px auto 0", paddingTop: 20, borderTop: `1px solid ${t.border}`, textAlign: "center", color: t.textMuted, fontSize: 11 }}>
          © 2026 {COMPANY.name}. All rights reserved. · Website by <a href="#" style={{ color: t.accent, textDecoration: "none", fontWeight: 700 }}>Elyte</a>
        </div>
      </footer>
    </div>
  );
}