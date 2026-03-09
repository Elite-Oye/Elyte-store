import { useState, useEffect, useRef } from "react";
import "./restaurant.css";
import { Link } from 'react-router-dom'
/* ════════════════════════════════════════════
   RESTAURANT TEMPLATE — "Saveur"
   A premium restaurant/lounge website template
   Designed for Lagos food & nightlife businesses
   ════════════════════════════════════════════ */

const RESTAURANT = {
  name: "Saveur",
  tagline: "Where Every Bite Tells a Story",
  about: "Nestled in the heart of Lekki, Saveur brings you an exquisite fusion of African and continental cuisine. Every dish is crafted with locally sourced ingredients and served in an atmosphere that celebrates Lagos nightlife at its finest.",
  phone: "+234 800 000 0000",
  whatsapp: "https://wa.me/2348107982490",
  address: "15 Admiralty Way, Lekki Phase 1, Lagos",
  hours: { weekday: "12:00 PM – 11:00 PM", weekend: "12:00 PM – 1:00 AM", sunday: "1:00 PM – 10:00 PM" },
  socials: { instagram: "#", tiktok: "#" },
};

const menuCategories = [
  {
    name: "Starters",
    items: [
      { name: "Pepper Soup Trilogy", desc: "Goat, catfish & assorted meat in signature spiced broth", price: "₦4,500" },
      { name: "Grilled Suya Skewers", desc: "Tender beef strips with yaji spice, served with onion salad", price: "₦3,800" },
      { name: "Spring Rolls", desc: "Crispy vegetable rolls with sweet chili dipping sauce", price: "₦2,500" },
      { name: "Calamari Rings", desc: "Lightly battered squid with garlic aioli", price: "₦5,200" },
    ],
  },
  {
    name: "Mains",
    items: [
      { name: "Jollof Rice Royale", desc: "Smoky party jollof with grilled chicken and fried plantain", price: "₦6,500" },
      { name: "Grilled Sea Bass", desc: "Fresh catch with coconut rice and pepper sauce", price: "₦12,000" },
      { name: "Ofada Rice Special", desc: "Local rice with designer stew, assorted meats and ponmo", price: "₦7,800" },
      { name: "Lamb Chops", desc: "Herb-crusted lamb with mashed potatoes and red wine jus", price: "₦15,000" },
      { name: "Efo Riro & Pounded Yam", desc: "Rich spinach stew with your choice of protein", price: "₦5,500" },
    ],
  },
  {
    name: "Desserts",
    items: [
      { name: "Puff Puff Bites", desc: "Golden puff puffs dusted in cinnamon sugar with chocolate drizzle", price: "₦2,000" },
      { name: "Chapman Sorbet", desc: "Frozen chapman with fresh fruit garnish", price: "₦2,500" },
      { name: "Coconut Panna Cotta", desc: "Creamy coconut custard with passion fruit coulis", price: "₦3,200" },
    ],
  },
  {
    name: "Drinks",
    items: [
      { name: "Signature Chapman", desc: "Our house chapman with premium grenadine and citrus", price: "₦2,000" },
      { name: "Zobo Mojito", desc: "Hibiscus infusion with mint, lime and sparkling water", price: "₦2,500" },
      { name: "Palm Wine Cocktail", desc: "Fresh palm wine blended with pineapple and ginger", price: "₦3,000" },
      { name: "Classic Smoothies", desc: "Mango, banana, or mixed berry with yoghurt", price: "₦2,200" },
    ],
  },
];

const galleryItems = [
  { label: "Main Dining", color: "#D4A574" },
  { label: "Lounge Area", color: "#8B6F47" },
  { label: "Private Dining", color: "#C4956A" },
  { label: "Bar Counter", color: "#A0845C" },
  { label: "Outdoor Terrace", color: "#B89068" },
  { label: "Kitchen", color: "#9C7E5A" },
];

/* ─── palette ─── */
const themes = {
  dark: {
    bg: "#0F0A06", bgAlt: "#1A1209", card: "#1E160D", surface: "#261C12",
    text: "#F5EDE4", textMuted: "#A09080", accent: "#D4915A", accentHover: "#E0A06A",
    border: "#332818", gold: "#D4915A", goldSoft: "#D4915A30",
    heroGrad: "linear-gradient(180deg, #0F0A06 0%, #1A0F08 50%, #0F0A06 100%)",
  },
  light: {
    bg: "#FDF8F3", bgAlt: "#F7F0E8", card: "#FFFFFF", surface: "#F0E8DD",
    text: "#2C1810", textMuted: "#7A6555", accent: "#B5703C", accentHover: "#9A5E30",
    border: "#E5D8CA", gold: "#B5703C", goldSoft: "#B5703C20",
    heroGrad: "linear-gradient(180deg, #FDF8F3 0%, #F7EFE5 50%, #FDF8F3 100%)",
  },
};

/* ─── useInView ─── */
function useInView() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.unobserve(el); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

/* ─── animated counter ─── */
function Counter({ end, suffix = "", duration = 2000, visible }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setVal(end); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [visible, end, duration]);
  return <span>{val}{suffix}</span>;
}

/* ════════ MAIN COMPONENT ════════ */
export default function RestaurantTemplate() {
  const [dark, setDark] = useState(true);
  const t = dark ? themes.dark : themes.light;
  const [menuCat, setMenuCat] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [heroRef, heroVis] = useInView();
  const [aboutRef, aboutVis] = useInView();
  const [menuRef, menuVis] = useInView();
  const [galleryRef, galleryVis] = useInView();
  const [statsRef, statsVis] = useInView();
  const [reserveRef, reserveVis] = useInView();

  /* Set CSS variables for dynamic theme values */
  useEffect(() => {
    document.documentElement.style.setProperty("--text", t.text);
    document.documentElement.style.setProperty("--accent", t.accent);
    document.documentElement.style.setProperty("--accent-glow", `${t.accent}50`);
    document.documentElement.style.setProperty("--surface", t.surface);
    document.documentElement.style.setProperty("--scrollbar-thumb", `${t.accent}40`);
  }, [dark, t]);

  const navLinks = ["About", "Menu", "Gallery", "Reserve"];

  return (
    <div style={{ fontFamily: "'Outfit',sans-serif", background: t.bg, color: t.text, minHeight: "100vh", transition: "all 0.5s ease", overflowX: "hidden" }}>

      {/* ══════ NAV ══════ */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, padding: "14px 36px", display: "flex", justifyContent: "space-between", alignItems: "center", background: `${t.bg}E8`, backdropFilter: "blur(24px)", borderBottom: `1px solid ${t.border}` }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 26, color: t.accent, fontStyle: "italic", letterSpacing: 1 }}>
          {RESTAURANT.name}
          
        </div>
     <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
  <Link to="/" style={{ 
    color: t.accent, textDecoration: "none", fontSize: 12, fontWeight: 600,
    padding: "6px 16px", borderRadius: 50, border: `1px solid ${t.accent}40`,
    letterSpacing: 0.5, transition: "all 0.3s", whiteSpace: "nowrap"
  }}>
    ← Elyte
  </Link>
  {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-a" style={{ color: t.textMuted, textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.3s", letterSpacing: 0.5 }}>{l}</a>
          ))}
          <button onClick={() => setDark(!dark)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 50, width: 36, height: 36, cursor: "pointer", fontSize: 14, color: t.textMuted, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {dark ? "☀" : "☾"}
          </button>
          <a href={RESTAURANT.whatsapp} target="_blank" rel="noreferrer" style={{ background: t.accent, color: "#FFF", padding: "10px 24px", borderRadius: 50, fontSize: 13, fontWeight: 600, textDecoration: "none", letterSpacing: 0.5 }}>
            Reserve a Table
          </a>
        </div>
        <button className="nav-mobile-btn" onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "none", border: "none", color: t.text, fontSize: 24, cursor: "pointer", alignItems: "center" }}>
          {mobileMenu ? "✕" : "☰"}
        </button>
      </nav>

      {/* mobile menu */}
      {mobileMenu && (
        <div style={{ position: "fixed", top: 64, left: 0, right: 0, bottom: 0, background: `${t.bg}F5`, backdropFilter: "blur(20px)", zIndex: 190, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
          {navLinks.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMobileMenu(false)} style={{ color: t.text, textDecoration: "none", fontSize: 24, fontFamily: "'Playfair Display',serif", fontWeight: 600 }}>{l}</a>
          ))}
          <button onClick={() => { setDark(!dark); setMobileMenu(false); }} style={{ background: t.surface, border: "none", padding: "12px 28px", borderRadius: 50, color: t.text, fontSize: 14, cursor: "pointer" }}>
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      )}

      {/* ══════ HERO ══════ */}
      <section ref={heroRef} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "140px 32px 80px", position: "relative", background: t.heroGrad }}>
        {/* decorative elements */}
        <div style={{ position: "absolute", top: "15%", left: "8%", width: 200, height: 200, borderRadius: "50%", background: `${t.accent}08`, filter: "blur(80px)", animation: "breathe 4s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 160, height: 160, borderRadius: "50%", background: `${t.accent}06`, filter: "blur(60px)", animation: "breathe 5s ease-in-out infinite 1s" }} />

        <div className={heroVis ? "anim-fade-up" : ""} style={{ opacity: heroVis ? undefined : 0 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 32, border: `1px solid ${t.border}`, borderRadius: 50, padding: "8px 20px" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.accent, animation: "breathe 2s ease-in-out infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: t.textMuted, letterSpacing: 3, textTransform: "uppercase" }}>Est. 2024 · Lekki, Lagos</span>
          </div>
        </div>

        <h1 className={`hero-h1 ${heroVis ? "anim-fade-up d2" : ""}`} style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: 72, lineHeight: 1.05, marginBottom: 24, opacity: heroVis ? undefined : 0, maxWidth: 800 }}>
          Where Every<br />
          <span style={{ color: t.accent, fontStyle: "italic" }}>Bite</span> Tells<br />a Story
        </h1>

        <p className={`hero-sub ${heroVis ? "anim-fade-up d3" : ""}`} style={{ fontSize: 18, color: t.textMuted, maxWidth: 520, lineHeight: 1.7, marginBottom: 40, opacity: heroVis ? undefined : 0, fontWeight: 300 }}>
          An exquisite fusion of African and continental flavours, served in the heart of Lagos' most vibrant neighbourhood.
        </p>

        <div className={heroVis ? "anim-fade-up d4" : ""} style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", opacity: heroVis ? undefined : 0 }}>
          <a href={RESTAURANT.whatsapp} target="_blank" rel="noreferrer" className="reserve-btn" style={{ background: t.accent, color: "#FFF", padding: "16px 40px", borderRadius: 50, fontSize: 15, fontWeight: 600, textDecoration: "none", transition: "all 0.3s", letterSpacing: 0.5 }}>
            Reserve a Table →
          </a>
          <a href="#menu" style={{ border: `1px solid ${t.border}`, color: t.text, padding: "16px 40px", borderRadius: 50, fontSize: 15, fontWeight: 500, textDecoration: "none", transition: "all 0.3s" }}>
            Explore Menu
          </a>
        </div>

        {/* scroll indicator */}
        <div style={{ position: "absolute", bottom: 40, animation: "float 2s ease-in-out infinite" }}>
          <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${t.accent}, transparent)`, margin: "0 auto" }} />
        </div>
      </section>

      {/* ══════ ABOUT ══════ */}
      <section id="about" ref={aboutRef} className="section-pad" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="about-grid" style={{ display: "flex", gap: 60, alignItems: "center" }}>
            <div style={{ flex: 1 }} className={aboutVis ? "anim-slide-right" : ""}>
              {/* image placeholder */}
              <div style={{ background: `linear-gradient(145deg, ${t.accent}20, ${t.accent}08)`, borderRadius: 20, height: 420, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${t.border}`, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(45deg, transparent, transparent 10px, ${t.accent}05 10px, ${t.accent}05 20px)` }} />
                <div style={{ textAlign: "center", zIndex: 1 }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🍽️</div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, color: t.accent, fontStyle: "italic" }}>Your restaurant photo here</div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 8 }}>800 × 600px recommended</div>
                </div>
              </div>
            </div>
            <div style={{ flex: 1 }} className={aboutVis ? "anim-slide-left d2" : ""}>
              <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4, textTransform: "uppercase" }}>Our Story</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 38, lineHeight: 1.15, marginTop: 12, marginBottom: 20 }}>
                A taste of Lagos,<br /><span style={{ color: t.accent, fontStyle: "italic" }}>elevated.</span>
              </h2>
              <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>{RESTAURANT.about}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { icon: "🕐", label: "Mon – Fri", val: RESTAURANT.hours.weekday },
                  { icon: "🌙", label: "Saturday", val: RESTAURANT.hours.weekend },
                  { icon: "☀️", label: "Sunday", val: RESTAURANT.hours.sunday },
                  { icon: "📍", label: "Location", val: "Lekki Phase 1" },
                ].map((h, i) => (
                  <div key={i} style={{ background: t.card, border: `1px solid ${t.border}`, borderRadius: 12, padding: "14px 16px" }}>
                    <div style={{ fontSize: 16, marginBottom: 4 }}>{h.icon}</div>
                    <div style={{ fontSize: 11, color: t.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>{h.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 500, marginTop: 2 }}>{h.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ MENU ══════ */}
      <section id="menu" ref={menuRef} className="section-pad" style={{ padding: "120px 36px", background: t.bgAlt }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }} className={menuVis ? "anim-fade-up" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4 }}>OUR MENU</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 42, marginTop: 12 }}>
              Crafted with <span style={{ color: t.accent, fontStyle: "italic" }}>passion</span>
            </h2>
          </div>

          {/* category tabs */}
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 40, flexWrap: "wrap" }}>
            {menuCategories.map((cat, i) => (
              <button key={cat.name} className="cat-btn" onClick={() => setMenuCat(i)} style={{
                background: menuCat === i ? t.accent : "transparent",
                color: menuCat === i ? "#FFF" : t.textMuted,
                border: `1px solid ${menuCat === i ? t.accent : t.border}`,
                padding: "10px 24px", borderRadius: 50, fontSize: 13, fontWeight: 600,
                cursor: "pointer", transition: "all 0.3s", fontFamily: "'Outfit',sans-serif",
              }}>{cat.name}</button>
            ))}
          </div>

          {/* menu items */}
          <div className="menu-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 4 }}>
            {menuCategories[menuCat].items.map((item, i) => (
              <div key={`${menuCat}-${i}`} className="menu-item" style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "22px 20px", borderRadius: 12, transition: "all 0.3s", cursor: "default",
                borderBottom: `1px solid ${t.border}`,
                animation: `fadeUp 0.4s ease ${i * 0.08}s forwards`, opacity: 0,
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 17, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.5, fontWeight: 300 }}>{item.desc}</div>
                </div>
                <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 18, color: t.accent, marginLeft: 24, whiteSpace: "nowrap" }}>{item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ GALLERY ══════ */}
      <section id="gallery" ref={galleryRef} className="section-pad" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }} className={galleryVis ? "anim-fade-up" : ""}>
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4 }}>GALLERY</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 42, marginTop: 12 }}>
              The <span style={{ color: t.accent, fontStyle: "italic" }}>ambiance</span>
            </h2>
          </div>
          <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {galleryItems.map((g, i) => (
              <div key={i} className={`gallery-cell ${galleryVis ? `anim-scale-in d${i + 1}` : ""}`} style={{
                background: `linear-gradient(135deg, ${g.color}30, ${g.color}10)`,
                borderRadius: 16, height: i < 2 ? 260 : 200, display: "flex", alignItems: "center", justifyContent: "center",
                border: `1px solid ${t.border}`, transition: "all 0.4s", cursor: "pointer",
                position: "relative", overflow: "hidden", opacity: galleryVis ? undefined : 0,
              }}>
                <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(135deg, transparent, transparent 20px, ${g.color}08 20px, ${g.color}08 40px)` }} />
                <div style={{ textAlign: "center", zIndex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, letterSpacing: 2, textTransform: "uppercase" }}>{g.label}</div>
                  <div style={{ fontSize: 10, color: t.textMuted, marginTop: 4, opacity: 0.6 }}>Click to view</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════ STATS ══════ */}
      <section ref={statsRef} style={{ padding: "80px 36px", background: t.bgAlt, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div className="stats-grid" style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 24, textAlign: "center" }}>
          {[
            { end: 5, suffix: "+", label: "Years Serving Lagos" },
            { end: 120, suffix: "+", label: "Menu Items" },
            { end: 15, suffix: "K+", label: "Happy Customers" },
            { end: 4.8, suffix: "★", label: "Google Rating" },
          ].map((s, i) => (
            <div key={i} className={statsVis ? `anim-fade-up d${i + 1}` : ""} style={{ opacity: statsVis ? undefined : 0 }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: 40, color: t.accent }}>
                <Counter end={s.end} suffix={s.suffix} visible={statsVis} />
              </div>
              <div style={{ fontSize: 13, color: t.textMuted, marginTop: 6, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════ RESERVE ══════ */}
      <section id="reserve" ref={reserveRef} className="section-pad" style={{ padding: "120px 36px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }} className={reserveVis ? "anim-scale-in" : ""}>
          <div style={{ background: `linear-gradient(135deg, ${t.accent}12, ${t.accent}04)`, border: `1px solid ${t.accent}25`, borderRadius: 24, padding: "72px 48px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: `${t.accent}08`, filter: "blur(60px)" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: t.accent, letterSpacing: 4 }}>RESERVATION</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 38, marginTop: 12, marginBottom: 16, lineHeight: 1.15 }}>
              Ready for an<br /><span style={{ fontStyle: "italic", color: t.accent }}>unforgettable</span> evening?
            </h2>
            <p style={{ color: t.textMuted, fontSize: 15, lineHeight: 1.7, marginBottom: 36, maxWidth: 460, margin: "0 auto 36px" }}>
              Send us a message on WhatsApp to book your table. Walk-ins are welcome, but reservations guarantee your spot.
            </p>
            <a href={RESTAURANT.whatsapp} target="_blank" rel="noreferrer" className="reserve-btn" style={{
              background: t.accent, color: "#FFF", padding: "18px 48px", borderRadius: 50,
              fontSize: 16, fontWeight: 600, textDecoration: "none", display: "inline-block",
              transition: "all 0.3s", letterSpacing: 0.5,
            }}>
              Book on WhatsApp →
            </a>
            <div style={{ marginTop: 20, color: t.textMuted, fontSize: 13 }}>
              Or call us: <span style={{ color: t.text, fontWeight: 600 }}>{RESTAURANT.phone}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════ FOOTER ══════ */}
      <footer style={{ borderTop: `1px solid ${t.border}`, padding: "56px 36px 32px", background: t.bgAlt }}>
        <div className="footer-grid" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40 }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 28, color: t.accent, fontStyle: "italic", marginBottom: 12 }}>{RESTAURANT.name}</div>
            <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>Where Every Bite Tells a Story. Premium dining experience in the heart of Lekki, Lagos.</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Visit Us</div>
            <p style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.7 }}>{RESTAURANT.address}</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Hours</div>
            <div style={{ color: t.textMuted, fontSize: 13, lineHeight: 1.8 }}>
              Mon–Fri: {RESTAURANT.hours.weekday}<br />
              Sat: {RESTAURANT.hours.weekend}<br />
              Sun: {RESTAURANT.hours.sunday}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Connect</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a href={RESTAURANT.socials.instagram} style={{ color: t.textMuted, fontSize: 13, textDecoration: "none" }}>Instagram</a>
              <a href={RESTAURANT.socials.tiktok} style={{ color: t.textMuted, fontSize: 13, textDecoration: "none" }}>TikTok</a>
              <a href={RESTAURANT.whatsapp} target="_blank" rel="noreferrer" style={{ color: t.accent, fontSize: 13, textDecoration: "none", fontWeight: 600 }}>WhatsApp</a>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1100, margin: "40px auto 0", paddingTop: 24, borderTop: `1px solid ${t.border}`, textAlign: "center", color: t.textMuted, fontSize: 11, letterSpacing: 0.5 }}>
          © 2026 {RESTAURANT.name}. All rights reserved. · Website by <a href="#" style={{ color: t.accent, textDecoration: "none", fontWeight: 600 }}>Elyte</a>
        </div>
      </footer>
    </div>
  );
}