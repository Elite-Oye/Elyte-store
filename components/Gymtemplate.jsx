import { useState, useEffect, useRef } from "react";
import "./gym.css";
import { Link } from 'react-router-dom'
/* ════════════════════════════════════════════
   GYM TEMPLATE — "IRONFORGE"
   A high-energy gym / fitness studio template
   Designed for Lagos fitness businesses
   ════════════════════════════════════════════ */

const GYM = {
  name: "IRONFORGE",
  tagline: "Forge Your Strongest Self",
  about: "Born in the heart of Lagos, IronForge isn't just a gym — it's a movement. We built this space for people who show up every day, who push past limits, and who believe that discipline is the ultimate freedom. Whether you're a beginner or a beast, this is where you level up.",
  phone: "+234 800 000 0000",
  whatsapp: "https://wa.me/2348107982490",
  address: "22 Akin Adesola Street, Victoria Island, Lagos",
  hours: { weekday: "5:00 AM – 10:00 PM", weekend: "6:00 AM – 8:00 PM", sunday: "7:00 AM – 6:00 PM" },
  socials: { instagram: "#", tiktok: "#", youtube: "#" },
};

const classes = [
  { name: "Strength Training", time: "6:00 AM", trainer: "Coach Tunde", duration: "60 min", level: "All Levels", icon: "🏋️", desc: "Build raw power with compound lifts and progressive overload." },
  { name: "HIIT Burn", time: "7:30 AM", trainer: "Coach Bimpe", duration: "45 min", level: "Intermediate", icon: "🔥", desc: "High-intensity intervals that torch fat and build endurance." },
  { name: "Boxing Fit", time: "12:00 PM", trainer: "Coach Emeka", duration: "50 min", level: "All Levels", icon: "🥊", desc: "Cardio boxing combinations that build coordination and power." },
  { name: "Yoga Flow", time: "5:30 PM", trainer: "Coach Amara", duration: "55 min", level: "All Levels", icon: "🧘", desc: "Dynamic stretching and mindful movement for recovery." },
  { name: "Calisthenics", time: "6:30 PM", trainer: "Coach Oye", duration: "60 min", level: "Intermediate", icon: "💪", desc: "Master your bodyweight. Pull-ups, muscle-ups, handstands and more." },
  { name: "Night Grind", time: "8:00 PM", trainer: "Coach Tunde", duration: "60 min", level: "Advanced", icon: "⚡", desc: "Late-night intensity for those who train after the 9-5." },
];

const plans = [
  { name: "Starter", price: "₦25,000", period: "/month", features: ["Gym floor access", "Locker room", "1 class per week", "Basic fitness assessment"], popular: false },
  { name: "Pro", price: "₦45,000", period: "/month", features: ["Full gym access", "Unlimited classes", "Personal program", "Nutrition guide", "Locker + towel service", "InBody scan monthly"], popular: true },
  { name: "Elite", price: "₦80,000", period: "/month", features: ["Everything in Pro", "4 PT sessions/month", "Priority booking", "Guest passes (2/month)", "Recovery zone access", "Quarterly body assessment"], popular: false },
];

const trainers = [
  { name: "Coach Tunde", role: "Head Trainer · Strength", exp: "8 years", color: "#C8FF2E" },
  { name: "Coach Bimpe", role: "HIIT & Cardio Specialist", exp: "5 years", color: "#FF6B2E" },
  { name: "Coach Emeka", role: "Boxing & Combat", exp: "10 years", color: "#2EC8FF" },
  { name: "Coach Amara", role: "Yoga & Mobility", exp: "6 years", color: "#FF2EC8" },
];

/* ─── themes ─── */
const themes = {
  dark: {
    bg: "#0A0A0B", bgAlt: "#111113", card: "#161618", surface: "#1C1C1F",
    text: "#F5F5F3", textMuted: "#88888C", accent: "#C8FF2E", accentDark: "#0A0A0B",
    border: "#2A2A2E", red: "#FF4444", gradient: "linear-gradient(135deg, #C8FF2E, #8BFF2E)",
  },
  light: {
    bg: "#F8F8F6", bgAlt: "#F0F0EC", card: "#FFFFFF", surface: "#E8E8E4",
    text: "#0A0A0B", textMuted: "#6B6B70", accent: "#0A0A0B", accentDark: "#FFFFFF",
    border: "#DDDDD8", red: "#E03030", gradient: "linear-gradient(135deg, #0A0A0B, #333338)",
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

export default function GymTemplate() {
  const [dark, setDark] = useState(true);
  const t = dark ? themes.dark : themes.light;
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activePlan, setActivePlan] = useState(1);

  const [heroRef, heroVis] = useInView();
  const [classRef, classVis] = useInView();
  const [trainerRef, trainerVis] = useInView();
  const [planRef, planVis] = useInView();
  const [statsRef, statsVis] = useInView();
  const [ctaRef, ctaVis] = useInView();

  /* Set CSS variables for dynamic theme values */
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.style.setProperty("--accent-fade", `${t.accent}40`);
    document.documentElement.style.setProperty("--text", t.text);
  }, [dark, t]);

  const navItems = ["Classes", "Trainers", "Plans", "Join"];

  return (
    <div style={{ fontFamily: "'Space Grotesk',sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "all 0.4s", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, padding: "14px 36px", display: "flex", justifyContent: "space-between", alignItems: "center", background: `${t.bg}E8`, backdropFilter: "blur(20px)", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 30, letterSpacing: 4, color: t.accent }}>{GYM.name}</div>
        <div className="nav-desk" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <Link to="/" style={{ 
            color: t.accent, textDecoration: "none", fontSize: 11, fontWeight: 700,
            padding: "6px 16px", borderRadius: 6, border: `1px solid ${t.accent}40`,
            letterSpacing: 1.5, textTransform: "uppercase", transition: "all 0.3s", whiteSpace: "nowrap"
          }}>
            ← ELYTE
          </Link>
          {navItems.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{ color: t.textMuted, textDecoration: "none", fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", transition: "color 0.3s" }}>{l}</a>
          ))}
          <button onClick={() => setDark(!dark)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 50, width: 36, height: 36, cursor: "pointer", fontSize: 14, color: t.textMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {dark ? "☀" : "☾"}
          </button>
          <a href={GYM.whatsapp} target="_blank" rel="noreferrer" style={{ background: t.accent, color: t.accentDark, padding: "10px 24px", borderRadius: 6, fontSize: 12, fontWeight: 700, textDecoration: "none", letterSpacing: 1.5, textTransform: "uppercase" }}>
            Join Now
          </a>
        </div>
        <button className="mob-btn" onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "none", border: "none", color: t.text, fontSize: 24, cursor: "pointer", alignItems: "center" }}>
          {mobileMenu ? "✕" : "☰"}
        </button>
      </nav>

      {mobileMenu && (
        <div style={{ position: "fixed", inset: 0, top: 60, background: `${t.bg}F8`, backdropFilter: "blur(20px)", zIndex: 190, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
          {navItems.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileMenu(false)} style={{ color: t.text, textDecoration: "none", fontSize: 22, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: 3 }}>{l}</a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section ref={heroRef} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "140px 36px 80px", position: "relative", overflow: "hidden" }}>
        
        <div style={{ position: "absolute", top: "10%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: `${t.accent}06`, filter: "blur(100px)" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "-5%", width: 300, height: 300, borderRadius: "50%", background: `${t.accent}04`, filter: "blur(80px)" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", position: "relative" }}>
          
          <div className={heroVis ? "sr" : ""} style={{ opacity: heroVis ? undefined : 0 }}>
            
            <div style={{ display: "inline-block", border: `1px solid ${t.accent}40`, borderRadius: 4, padding: "6px 16px", marginBottom: 28 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 3, textTransform: "uppercase" }}>🔥 NO EXCUSES. JUST RESULTS.</span>
            </div>
          </div>

          <h1 className={`hero-title ${heroVis ? "fu d1" : ""}`} style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 100, lineHeight: 0.95, letterSpacing: 3, marginBottom: 24, opacity: heroVis ? undefined : 0 }}>
            FORGE<br />YOUR<br />
            <span style={{ color: t.accent, WebkitTextStroke: dark ? "none" : `2px ${t.accent}` }}>STRONGEST</span><br />SELF
          </h1>

          <p className={heroVis ? "fu d3" : ""} style={{ fontSize: 17, color: t.textMuted, maxWidth: 500, lineHeight: 1.7, marginBottom: 36, opacity: heroVis ? undefined : 0, fontWeight: 300 }}>
            Lagos' most intense training facility. World-class equipment, expert coaches, and a community that pushes you past every limit.
          </p>

          <div className={heroVis ? "fu d4" : ""} style={{ display: "flex", gap: 14, flexWrap: "wrap", opacity: heroVis ? undefined : 0 }}>
            <a href={GYM.whatsapp} target="_blank" rel="noreferrer" className="join-btn" style={{ background: t.accent, color: t.accentDark, padding: "16px 40px", borderRadius: 6, fontSize: 13, fontWeight: 700, textDecoration: "none", letterSpacing: 2, textTransform: "uppercase", transition: "all 0.3s" }}>
              Start Training →
            </a>
            <a href="#classes" style={{ border: `1px solid ${t.border}`, color: t.text, padding: "16px 40px", borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: "none", letterSpacing: 1, textTransform: "uppercase" }}>
              View Classes
            </a>
          </div>

          <div className={heroVis ? "fu d5" : ""} style={{ display: "flex", gap: 40, marginTop: 56, opacity: heroVis ? undefined : 0 }}>
            {[{ n: "500+", l: "Active Members" }, { n: "15+", l: "Weekly Classes" }, { n: "6", l: "Expert Coaches" }].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: t.accent, letterSpacing: 2 }}>{s.n}</div>
                <div style={{ fontSize: 11, color: t.textMuted, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow: "hidden", padding: "16px 0", borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}`, background: t.bgAlt }}>
        <div style={{ display: "flex", animation: "marquee 15s linear infinite", whiteSpace: "nowrap" }}>
          {[...Array(2)].map((_, r) => (
            <div key={r} style={{ display: "flex", gap: 40, paddingRight: 40 }}>
              {["STRENGTH", "HIIT", "BOXING", "YOGA", "CALISTHENICS", "CARDIO", "CROSSFIT", "MOBILITY"].map((w, i) => (
                <span key={i} style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 4, color: i % 2 === 0 ? t.accent : t.textMuted }}>{w} ●</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CLASSES */}
      <section id="classes" ref={classRef} className="sec" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }} className={classVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4 }}>DAILY SCHEDULE</span>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 52, letterSpacing: 3, marginTop: 8 }}>CLASS <span style={{ color: t.accent }}>LINEUP</span></h2>
          </div>
          <div className="class-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {classes.map((c, i) => (
              <div key={i} className={`class-card ${classVis ? `fu d${Math.min(i + 1, 6)}` : ""}`} style={{
                background: t.card, border: `1px solid ${t.border}`, borderRadius: 14, padding: "24px 28px",
                transition: "all 0.3s", cursor: "default", opacity: classVis ? undefined : 0,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{c.icon}</div>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, letterSpacing: 2 }}>{c.name}</div>
                  </div>
                  <div style={{ background: `${t.accent}15`, border: `1px solid ${t.accent}30`, borderRadius: 6, padding: "4px 12px" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 1 }}>{c.level}</span>
                  </div>
                </div>
                <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.6, marginBottom: 16, fontWeight: 300 }}>{c.desc}</p>
                <div style={{ display: "flex", gap: 20, fontSize: 12, color: t.textMuted }}>
                  <span>🕐 {c.time}</span>
                  <span>⏱ {c.duration}</span>
                  <span>👤 {c.trainer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section id="trainers" ref={trainerRef} className="sec" style={{ padding: "120px 36px", background: t.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ marginBottom: 48 }} className={trainerVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4 }}>THE TEAM</span>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 52, letterSpacing: 3, marginTop: 8 }}>MEET YOUR <span style={{ color: t.accent }}>COACHES</span></h2>
          </div>
          <div className="trainer-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16 }}>
            {trainers.map((tr, i) => (
              <div key={i} className={`trainer-card ${trainerVis ? `fu d${i + 1}` : ""}`} style={{
                background: t.card, border: `1px solid ${t.border}`, borderRadius: 16, overflow: "hidden",
                transition: "all 0.4s", opacity: trainerVis ? undefined : 0,
              }}>
                <div style={{ height: 200, background: `linear-gradient(135deg, ${tr.color}20, ${tr.color}08)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, background: `repeating-conic-gradient(${tr.color}08 0% 25%, transparent 0% 50%) 0 0 / 20px 20px` }} />
                  <div style={{ width: 70, height: 70, borderRadius: "50%", background: `${tr.color}25`, border: `2px solid ${tr.color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, zIndex: 1 }}>
                    💪
                  </div>
                </div>
                <div style={{ padding: "20px 22px" }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 2 }}>{tr.name}</div>
                  <div style={{ color: tr.color, fontSize: 12, fontWeight: 600, marginTop: 2 }}>{tr.role}</div>
                  <div style={{ color: t.textMuted, fontSize: 11, marginTop: 8 }}>{tr.exp} experience</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" ref={planRef} className="sec" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }} className={planVis ? "fu" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4 }}>MEMBERSHIP</span>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 52, letterSpacing: 3, marginTop: 8 }}>CHOOSE YOUR <span style={{ color: t.accent }}>PLAN</span></h2>
          </div>
          <div className="plan-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {plans.map((p, i) => (
              <div key={i} className={`plan-card ${planVis ? `fu d${i + 1}` : ""}`} onClick={() => setActivePlan(i)} style={{
                background: p.popular ? t.accent : t.card,
                color: p.popular ? t.accentDark : t.text,
                border: `2px solid ${p.popular ? t.accent : activePlan === i ? t.accent : t.border}`,
                borderRadius: 16, padding: "36px 28px", transition: "all 0.3s", cursor: "pointer",
                transform: p.popular ? "scale(1.03)" : "none", position: "relative",
                opacity: planVis ? undefined : 0,
              }}>
                {p.popular && (
                  <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: t.accentDark, color: t.accent, padding: "4px 18px", borderRadius: 4, fontSize: 10, fontWeight: 700, fontFamily: "'Bebas Neue',sans-serif", letterSpacing: 3 }}>MOST POPULAR</div>
                )}
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 3, marginBottom: 8 }}>{p.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 24 }}>
                  <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 44, letterSpacing: 1 }}>{p.price}</span>
                  <span style={{ fontSize: 13, opacity: 0.7 }}>{p.period}</span>
                </div>
                {p.features.map((f, j) => (
                  <div key={j} style={{ padding: "10px 0", borderTop: `1px solid ${p.popular ? `${t.accentDark}20` : t.border}`, fontSize: 13, display: "flex", alignItems: "center", gap: 10, fontWeight: 400 }}>
                    <span style={{ color: p.popular ? t.accentDark : t.accent, fontWeight: 700, fontSize: 14 }}>✓</span> {f}
                  </div>
                ))}
                <a href={GYM.whatsapp} target="_blank" rel="noreferrer" style={{
                  display: "block", textAlign: "center", marginTop: 24,
                  background: p.popular ? t.accentDark : t.accent,
                  color: p.popular ? t.accent : t.accentDark,
                  padding: "14px", borderRadius: 8, fontSize: 12, fontWeight: 700,
                  textDecoration: "none", letterSpacing: 2, textTransform: "uppercase",
                  fontFamily: "'Bebas Neue',sans-serif",
                }}>Join Now →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{ padding: "80px 36px", background: t.bgAlt, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div className="stats-row" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 24, textAlign: "center" }}>
          {[
            { end: 500, suffix: "+", label: "Active Members" },
            { end: 15, suffix: "+", label: "Classes Weekly" },
            { end: 3, suffix: "", label: "Locations in Lagos" },
            { end: 98, suffix: "%", label: "Retention Rate" },
          ].map((s, i) => (
            <div key={i} className={statsVis ? `fu d${i + 1}` : ""} style={{ opacity: statsVis ? undefined : 0 }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, color: t.accent, letterSpacing: 2 }}>
                <Counter end={s.end} suffix={s.suffix} visible={statsVis} />
              </div>
              <div style={{ fontSize: 12, color: t.textMuted, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="join" ref={ctaRef} className="sec" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }} className={ctaVis ? "si" : ""}>
          <div style={{ background: t.card, border: `2px solid ${t.accent}30`, borderRadius: 20, padding: "72px 40px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -80, right: -80, width: 250, height: 250, borderRadius: "50%", background: `${t.accent}06`, filter: "blur(60px)" }} />
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 5, color: t.accent, marginBottom: 16 }}>STOP WAITING</div>
            <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, letterSpacing: 3, marginBottom: 16, lineHeight: 1 }}>
              YOUR STRONGEST<br /><span style={{ color: t.accent }}>CHAPTER</span> STARTS NOW
            </h2>
            <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.7, marginBottom: 36, maxWidth: 450, margin: "0 auto 36px" }}>
              Walk in a beginner. Walk out a beast. Your first session is free — no commitment, no pressure. Just results.
            </p>
            <a href={GYM.whatsapp} target="_blank" rel="noreferrer" className="join-btn" style={{
              background: t.accent, color: t.accentDark, padding: "18px 52px", borderRadius: 8,
              fontSize: 14, fontWeight: 700, textDecoration: "none", display: "inline-block",
              letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Bebas Neue',sans-serif", transition: "all 0.3s",
            }}>
              Claim Free Session →
            </a>
            <div style={{ marginTop: 20, color: t.textMuted, fontSize: 13 }}>
              📍 {GYM.address}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${t.border}`, padding: "48px 36px 28px", background: t.bgAlt }}>
        <div className="footer-cols" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 36 }}>
          <div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, letterSpacing: 4, color: t.accent, marginBottom: 12 }}>{GYM.name}</div>
            <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>Lagos' premier training facility. Where discipline meets results.</p>
          </div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 3, marginBottom: 14, color: t.text }}>HOURS</div>
            <div style={{ color: t.textMuted, fontSize: 12, lineHeight: 2 }}>
              Mon–Fri: {GYM.hours.weekday}<br />Sat: {GYM.hours.weekend}<br />Sun: {GYM.hours.sunday}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 3, marginBottom: 14, color: t.text }}>CONTACT</div>
            <div style={{ color: t.textMuted, fontSize: 12, lineHeight: 2 }}>
              {GYM.phone}<br />{GYM.address}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 3, marginBottom: 14, color: t.text }}>FOLLOW</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {["Instagram", "TikTok", "YouTube"].map((s) => (
                <a key={s} href="#" style={{ color: t.textMuted, fontSize: 12, textDecoration: "none" }}>{s}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1100, margin: "36px auto 0", paddingTop: 20, borderTop: `1px solid ${t.border}`, textAlign: "center", color: t.textMuted, fontSize: 11, letterSpacing: 0.5 }}>
          © 2026 {GYM.name}. All rights reserved. · Website by <a href="#" style={{ color: t.accent, textDecoration: "none", fontWeight: 700 }}>Elyte</a>
        </div>
      </footer>
    </div>
  );
}