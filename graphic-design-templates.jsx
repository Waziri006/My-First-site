import { useState } from "react";

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600;700&family=Barlow+Condensed:wght@400;600;700;800&display=swap');`;

// ── Color systems ──────────────────────────────────────────────
const themes = {
  event: {
    primary: "#1A0533",
    accent: "#E040FB",
    gold: "#FFD54F",
    light: "#F3E5F5",
    text: "#FFFFFF",
    sub: "#CE93D8",
  },
  social: {
    primary: "#0D1B2A",
    accent: "#00E5FF",
    warm: "#FF6B35",
    light: "#E8F4FD",
    text: "#FFFFFF",
    sub: "#B0BEC5",
  },
  business: {
    primary: "#0A2240",
    accent: "#FF6B00",
    silver: "#C0C7D0",
    light: "#F5F7FA",
    text: "#FFFFFF",
    sub: "#90A4AE",
  },
  general: {
    primary: "#1C1C2E",
    accent: "#7C4DFF",
    teal: "#00BFA5",
    light: "#EDE7F6",
    text: "#FFFFFF",
    sub: "#B39DDB",
  },
};

// ── Shared decorative SVG blobs ───────────────────────────────
function Blob({ color, style }) {
  return (
    <svg viewBox="0 0 200 200" style={{ position: "absolute", ...style }} xmlns="http://www.w3.org/2000/svg">
      <path fill={color} d="M44.8,-76.2C56.9,-69.2,63.5,-53.7,70.3,-38.9C77.1,-24.1,84.1,-10,83.4,3.7C82.8,17.4,74.5,30.6,65.1,42.6C55.7,54.6,45.2,65.4,32.4,71.4C19.6,77.4,4.4,78.6,-9.5,75.3C-23.4,72,-35.9,64.2,-47.2,55.3C-58.5,46.4,-68.5,36.4,-73.5,24.1C-78.5,11.8,-78.5,-2.8,-74.1,-15.4C-69.7,-28,-60.9,-38.6,-50.3,-47.1C-39.8,-55.6,-27.5,-62,-14.3,-68.9C-1,-75.8,13.2,-83.1,27,-83.3C40.9,-83.4,54.7,-76.5,44.8,-76.2Z" transform="translate(100 100)" />
    </svg>
  );
}

// ── 1. GENERAL PROFESSIONAL GRAPHIC ──────────────────────────
function GeneralDesign({ data }) {
  const t = themes.general;
  return (
    <div style={{
      width: "794px", height: "560px", background: t.primary, position: "relative",
      overflow: "hidden", fontFamily: "'Inter', sans-serif", display: "flex",
    }}>
      {/* Left accent strip */}
      <div style={{ width: "8px", background: `linear-gradient(to bottom, ${t.accent}, ${t.teal})`, flexShrink: 0 }} />

      {/* Decorative blobs */}
      <Blob color={t.accent + "18"} style={{ width: 320, top: -60, right: -60, opacity: 0.9 }} />
      <Blob color={t.teal + "14"} style={{ width: 240, bottom: -40, right: 80, opacity: 0.7 }} />

      {/* Left panel */}
      <div style={{ width: "52%", padding: "44px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: 2 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${t.accent}, ${t.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff" }}>
              {(data.logo || "L").charAt(0)}
            </div>
            <span style={{ color: t.sub, fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {data.logo || "Brand Name"}
            </span>
          </div>
          <div style={{ width: 40, height: 3, background: t.accent, marginBottom: 20, borderRadius: 2 }} />
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: 900, color: "#fff", lineHeight: 1.1, margin: "0 0 16px" }}>
            {data.title || "Creative Excellence"}
          </h1>
          <p style={{ fontSize: 15, color: t.sub, lineHeight: 1.65, margin: "0 0 28px", maxWidth: 280 }}>
            {data.subtitle || "Delivering premium design solutions that elevate your brand and captivate your audience."}
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: `linear-gradient(90deg, ${t.accent}, ${t.teal})`, padding: "12px 22px", borderRadius: 6, cursor: "pointer" }}>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: 13, letterSpacing: "0.06em" }}>GET STARTED</span>
            <span style={{ color: "#fff" }}>→</span>
          </div>
        </div>
        <div style={{ borderTop: "1px solid " + t.accent + "30", paddingTop: 16 }}>
          <p style={{ color: t.sub, fontSize: 12, margin: 0 }}>📧 {data.contact || "hello@yourbrand.com"} &nbsp;·&nbsp; 🌐 www.yourbrand.com</p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "44px 36px 44px 0", zIndex: 2, gap: 16 }}>
        {[
          { label: "Design Quality", val: "98%" },
          { label: "Client Satisfaction", val: "100%" },
          { label: "Projects Delivered", val: "500+" },
        ].map((item, i) => (
          <div key={i} style={{ background: "#fff08", borderRadius: 10, padding: "18px 20px", backdropFilter: "blur(10px)", border: "1px solid " + t.accent + "22" }}>
            <div style={{ color: t.accent, fontSize: 26, fontWeight: 800, fontFamily: "'Barlow Condensed', sans-serif" }}>{item.val}</div>
            <div style={{ color: t.sub, fontSize: 12, marginTop: 2, letterSpacing: "0.06em" }}>{item.label.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 2. EVENT FLYER (A4 portrait scaled) ──────────────────────
function EventFlyer({ data }) {
  const t = themes.event;
  return (
    <div style={{
      width: "420px", height: "594px", background: t.primary, position: "relative",
      overflow: "hidden", fontFamily: "'Inter', sans-serif",
    }}>
      {/* Top gradient header */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "52%", background: `linear-gradient(160deg, #2D0050 0%, #6A0080 60%, #9C27B0 100%)` }} />

      {/* Decorative circles */}
      {[{ size: 180, top: -60, right: -40, op: 0.12 }, { size: 100, top: 40, left: -20, op: 0.08 }].map((c, i) => (
        <div key={i} style={{ position: "absolute", width: c.size, height: c.size, borderRadius: "50%", border: `2px solid ${t.accent}`, top: c.top, right: c.right, left: c.left, opacity: c.op }} />
      ))}

      {/* Gold top bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${t.gold}, ${t.accent})` }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, padding: "32px 28px 0", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: t.gold + "22", border: `1px solid ${t.gold}55`, borderRadius: 20, padding: "5px 16px", marginBottom: 14 }}>
          <span style={{ color: t.gold, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>
            {data.organizer || "PRESENTS"}
          </span>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "34px", fontWeight: 900, color: "#fff", lineHeight: 1.1, margin: "0 0 6px" }}>
          {data.title || "Grand\nGala Night"}
        </h1>
        <p style={{ color: t.sub, fontSize: 13, margin: "0 0 20px", letterSpacing: "0.06em" }}>
          {data.subtitle || "An Unforgettable Evening of Elegance"}
        </p>

        {/* Stage image placeholder */}
        <div style={{ width: "100%", height: 140, background: `linear-gradient(135deg, #4A007070, #9C27B040)`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, border: "1px solid " + t.accent + "33", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 60%, #E040FB18 0%, transparent 70%)" }} />
          <span style={{ fontSize: 40 }}>🎭</span>
        </div>
      </div>

      {/* Info strip */}
      <div style={{ position: "relative", zIndex: 2, margin: "0 28px", background: "#fff08", borderRadius: 12, border: "1px solid " + t.accent + "33", backdropFilter: "blur(10px)", padding: "16px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[
            { icon: "📅", label: "Date", val: data.date || "Dec 31, 2026" },
            { icon: "🕗", label: "Time", val: data.time || "7:00 PM" },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, marginBottom: 2 }}>{item.icon}</div>
              <div style={{ color: t.sub, fontSize: 10, letterSpacing: "0.1em" }}>{item.label.toUpperCase()}</div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{item.val}</div>
            </div>
          ))}
        </div>
        <div style={{ height: 1, background: t.accent + "22", margin: "12px 0" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>📍</span>
          <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>{data.venue || "Grand Ballroom, City Convention Center"}</span>
        </div>
      </div>

      {/* Tickets CTA */}
      <div style={{ position: "relative", zIndex: 2, padding: "16px 28px" }}>
        <div style={{ background: `linear-gradient(90deg, ${t.accent}, #AB47BC)`, borderRadius: 8, padding: "13px", textAlign: "center", cursor: "pointer" }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, letterSpacing: "0.06em" }}>🎟 BOOK YOUR TICKETS NOW</span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 14 }}>
          {["📞 " + (data.contact || "+1 234 567 8900"), "📱 @" + (data.social || "GalaNight2026")].map((item, i) => (
            <span key={i} style={{ color: t.sub, fontSize: 11 }}>{item}</span>
          ))}
        </div>
      </div>

      {/* Bottom gold bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${t.accent}, ${t.gold})` }} />
    </div>
  );
}

// ── 3. SOCIAL MEDIA POSTER (1080×1080 scaled) ────────────────
function SocialPoster({ data }) {
  const t = themes.social;
  return (
    <div style={{
      width: "420px", height: "420px", background: t.primary, position: "relative",
      overflow: "hidden", fontFamily: "'Inter', sans-serif",
    }}>
      {/* Diagonal split */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(135deg, #0D1B2A 50%, #132438 50%)` }} />

      {/* Cyan glow */}
      <div style={{ position: "absolute", top: "20%", right: "10%", width: 200, height: 200, background: t.accent, borderRadius: "50%", filter: "blur(80px)", opacity: 0.08 }} />
      <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 150, height: 150, background: t.warm, borderRadius: "50%", filter: "blur(60px)", opacity: 0.1 }} />

      {/* Decorative grid lines */}
      {[0, 1, 2, 3].map(i => (
        <div key={i} style={{ position: "absolute", left: `${25 * i}%`, top: 0, bottom: 0, width: 1, background: "#ffffff05" }} />
      ))}

      {/* Top accent */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${t.warm}, ${t.accent})` }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, padding: "28px 32px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: `linear-gradient(135deg, ${t.warm}, ${t.accent})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff" }}>
              {(data.logo || "B").charAt(0)}
            </div>
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" }}>
              {data.logo || "BRAND"}
            </span>
          </div>
          <div style={{ background: t.accent + "20", border: `1px solid ${t.accent}40`, borderRadius: 20, padding: "3px 12px" }}>
            <span style={{ color: t.accent, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em" }}>NEW</span>
          </div>
        </div>

        {/* Main */}
        <div>
          <div style={{ width: 32, height: 2, background: t.warm, marginBottom: 12, borderRadius: 1 }} />
          <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "48px", fontWeight: 800, color: "#fff", lineHeight: 0.95, margin: "0 0 12px", textTransform: "uppercase", letterSpacing: "-0.01em" }}>
            {data.title || "Shape The Future"}
          </h1>
          <p style={{ color: t.sub, fontSize: 13, lineHeight: 1.55, margin: "0 0 18px", maxWidth: 260 }}>
            {data.subtitle || "Join thousands of creators building what's next. Limited time offer."}
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ background: `linear-gradient(90deg, ${t.warm}, #FF8C61)`, borderRadius: 6, padding: "10px 18px", cursor: "pointer" }}>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em" }}>LEARN MORE</span>
            </div>
            <div style={{ border: `1px solid ${t.accent}`, borderRadius: 6, padding: "10px 18px", cursor: "pointer" }}>
              <span style={{ color: t.accent, fontWeight: 700, fontSize: 12, letterSpacing: "0.06em" }}>FOLLOW US</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #ffffff10", paddingTop: 14 }}>
          <span style={{ color: t.sub, fontSize: 11 }}>📷 {data.social || "@yourbrand"}</span>
          <span style={{ color: t.sub, fontSize: 11 }}>{data.contact || "www.yourbrand.com"}</span>
        </div>
      </div>
    </div>
  );
}

// ── 4. BUSINESS ADVERTISEMENT ─────────────────────────────────
function BusinessAd({ data }) {
  const t = themes.business;
  return (
    <div style={{
      width: "794px", height: "420px", background: t.light, position: "relative",
      overflow: "hidden", fontFamily: "'Inter', sans-serif", display: "flex",
    }}>
      {/* Left dark panel */}
      <div style={{ width: "42%", background: t.primary, position: "relative", overflow: "hidden", flexShrink: 0 }}>
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, background: t.accent + "25", borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, border: `2px solid ${t.accent}30`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: 3, height: "100%", background: `linear-gradient(to bottom, ${t.accent}, transparent)` }} />

        <div style={{ position: "relative", zIndex: 2, padding: "36px 32px", height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{ width: 34, height: 34, background: t.accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 14 }}>
              {(data.logo || "A").charAt(0)}
            </div>
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{data.logo || "Apex Solutions"}</div>
              <div style={{ color: t.sub, fontSize: 10, letterSpacing: "0.08em" }}>PREMIUM BRAND</div>
            </div>
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", fontWeight: 900, color: "#fff", lineHeight: 1.15, margin: "0 0 12px" }}>
            {data.title || "Unlock Your Business Potential"}
          </h1>
          <p style={{ color: t.sub, fontSize: 13, lineHeight: 1.6, margin: "0 0 24px" }}>
            {data.subtitle || "Premium services tailored for growth-driven enterprises."}
          </p>

          {data.price ? (
            <div style={{ background: t.accent + "18", border: `1px solid ${t.accent}40`, borderRadius: 8, padding: "10px 14px", marginBottom: 20 }}>
              <div style={{ color: t.sub, fontSize: 10, letterSpacing: "0.1em" }}>STARTING FROM</div>
              <div style={{ color: t.accent, fontSize: 24, fontWeight: 800 }}>{data.price}</div>
            </div>
          ) : null}

          <div style={{ background: t.accent, borderRadius: 6, padding: "11px 18px", display: "inline-block", cursor: "pointer" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em" }}>GET FREE CONSULTATION →</span>
          </div>
        </div>
      </div>

      {/* Right content panel */}
      <div style={{ flex: 1, padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: t.accent, fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", marginBottom: 16 }}>
            WHY CHOOSE US
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {(data.benefits || ["Expert team with 10+ years of experience", "Proven track record of 500+ success stories", "24/7 dedicated customer support", "Guaranteed ROI within 90 days"]).map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ width: 20, height: 20, background: t.accent, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>
                  <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>
                </div>
                <span style={{ color: "#334155", fontSize: 13, lineHeight: 1.4 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div>
          <div style={{ display: "flex", gap: 16, marginBottom: 18 }}>
            {[{ val: "500+", label: "Clients" }, { val: "98%", label: "Satisfaction" }, { val: "10yr", label: "Experience" }].map((s, i) => (
              <div key={i} style={{ flex: 1, background: "#fff", borderRadius: 8, padding: "12px", textAlign: "center", boxShadow: "0 2px 8px #00000010" }}>
                <div style={{ color: t.accent, fontSize: 20, fontWeight: 800, fontFamily: "'Barlow Condensed', sans-serif" }}>{s.val}</div>
                <div style={{ color: "#64748B", fontSize: 10, letterSpacing: "0.08em" }}>{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#64748B" }}>
            <span>📞 {data.contact || "+1 800 APEX BIZ"}</span>
            <span>🌐 {data.website || "www.apexsolutions.com"}</span>
            <span>📍 {data.location || "New York, NY"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── EDITOR PANEL ──────────────────────────────────────────────
const tabs = [
  { id: "general", label: "📐 Professional", desc: "Landscape banner" },
  { id: "event", label: "🎭 Event Flyer", desc: "A4 portrait" },
  { id: "social", label: "📱 Social Poster", desc: "1080 × 1080" },
  { id: "business", label: "💼 Business Ad", desc: "Landscape banner" },
];

const defaultData = {
  general: { title: "Creative Excellence", subtitle: "Delivering premium design solutions that elevate your brand.", logo: "Studio", contact: "hello@yourbrand.com" },
  event: { title: "Grand Gala Night", subtitle: "An Unforgettable Evening of Elegance", date: "Dec 31, 2026", time: "7:00 PM", venue: "Grand Ballroom, City Convention Center", organizer: "ABC Events Presents", contact: "+1 234 567 8900", social: "GalaNight2026" },
  social: { title: "Shape The Future", subtitle: "Join thousands of creators building what's next.", logo: "Brand", social: "@yourbrand", contact: "www.yourbrand.com" },
  business: { title: "Unlock Your Business Potential", subtitle: "Premium services for growth-driven enterprises.", logo: "Apex Solutions", price: "$299/mo", contact: "+1 800 APEX BIZ", website: "www.apexsolutions.com", location: "New York, NY", benefits: ["Expert team with 10+ years of experience", "Proven track record of 500+ success stories", "24/7 dedicated customer support", "Guaranteed ROI within 90 days"] },
};

const fieldDefs = {
  general: [
    { key: "logo", label: "Brand / Logo Name" },
    { key: "title", label: "Main Title" },
    { key: "subtitle", label: "Subtitle / Tagline" },
    { key: "contact", label: "Contact Email" },
  ],
  event: [
    { key: "organizer", label: "Organizer Tagline" },
    { key: "title", label: "Event Title" },
    { key: "subtitle", label: "Event Tagline" },
    { key: "date", label: "Date" },
    { key: "time", label: "Time" },
    { key: "venue", label: "Venue" },
    { key: "contact", label: "Phone Number" },
    { key: "social", label: "Social Handle" },
  ],
  social: [
    { key: "logo", label: "Brand Name" },
    { key: "title", label: "Headline" },
    { key: "subtitle", label: "Short Description" },
    { key: "social", label: "Social Handle" },
    { key: "contact", label: "Website" },
  ],
  business: [
    { key: "logo", label: "Company Name" },
    { key: "title", label: "Main Headline" },
    { key: "subtitle", label: "Sub-headline" },
    { key: "price", label: "Price / Offer" },
    { key: "contact", label: "Phone" },
    { key: "website", label: "Website" },
    { key: "location", label: "Location" },
  ],
};

export default function App() {
  const [active, setActive] = useState("general");
  const [data, setData] = useState(defaultData);

  const update = (key, val) => setData(d => ({ ...d, [active]: { ...d[active], [key]: val } }));

  const renderPreview = () => {
    const d = data[active];
    if (active === "general") return <GeneralDesign data={d} />;
    if (active === "event") return <EventFlyer data={d} />;
    if (active === "social") return <SocialPoster data={d} />;
    if (active === "business") return <BusinessAd data={d} />;
  };

  const isWide = active === "general" || active === "business";

  return (
    <>
      <style>{fonts}</style>
      <div style={{ minHeight: "100vh", background: "#0F0F1A", color: "#fff", fontFamily: "'Inter', sans-serif" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid #ffffff10", padding: "18px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>Design Studio</span>
            <span style={{ color: "#7C4DFF", fontSize: 12, marginLeft: 10, background: "#7C4DFF18", padding: "2px 8px", borderRadius: 12 }}>Pro Templates</span>
          </div>
          <span style={{ color: "#64748B", fontSize: 12 }}>4 Professional Templates</span>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, padding: "16px 28px 0", borderBottom: "1px solid #ffffff08" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)} style={{
              background: active === t.id ? "#7C4DFF" : "transparent",
              border: active === t.id ? "none" : "1px solid #ffffff15",
              borderRadius: "8px 8px 0 0", padding: "10px 16px", cursor: "pointer",
              color: active === t.id ? "#fff" : "#94A3B8", fontSize: 13, fontWeight: active === t.id ? 600 : 400,
              display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1,
            }}>
              <span>{t.label}</span>
              <span style={{ fontSize: 10, opacity: 0.7 }}>{t.desc}</span>
            </button>
          ))}
        </div>

        {/* Main layout */}
        <div style={{ display: "flex", gap: 0, minHeight: "calc(100vh - 130px)" }}>
          {/* Editor sidebar */}
          <div style={{ width: 260, background: "#13131F", borderRight: "1px solid #ffffff08", padding: "24px 20px", overflowY: "auto" }}>
            <div style={{ fontSize: 11, color: "#4B5563", letterSpacing: "0.12em", marginBottom: 16 }}>EDIT CONTENT</div>
            {fieldDefs[active].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", color: "#94A3B8", fontSize: 11, letterSpacing: "0.08em", marginBottom: 5 }}>
                  {f.label.toUpperCase()}
                </label>
                <input
                  value={data[active][f.key] || ""}
                  onChange={e => update(f.key, e.target.value)}
                  placeholder={f.label}
                  style={{
                    width: "100%", background: "#1E1E30", border: "1px solid #ffffff10",
                    borderRadius: 6, padding: "8px 10px", color: "#fff", fontSize: 12,
                    outline: "none", boxSizing: "border-box",
                  }}
                />
              </div>
            ))}
            {active === "business" && (
              <div>
                <label style={{ display: "block", color: "#94A3B8", fontSize: 11, letterSpacing: "0.08em", marginBottom: 5 }}>
                  BENEFITS (ONE PER LINE)
                </label>
                <textarea
                  value={(data[active].benefits || []).join("\n")}
                  onChange={e => update("benefits", e.target.value.split("\n").filter(Boolean))}
                  rows={4}
                  style={{
                    width: "100%", background: "#1E1E30", border: "1px solid #ffffff10",
                    borderRadius: 6, padding: "8px 10px", color: "#fff", fontSize: 12,
                    outline: "none", resize: "vertical", boxSizing: "border-box",
                  }}
                />
              </div>
            )}
          </div>

          {/* Preview area */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px", background: "#0A0A14" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <div style={{ color: "#4B5563", fontSize: 11, letterSpacing: "0.14em" }}>PREVIEW</div>
              <div style={{
                boxShadow: "0 24px 80px #00000060, 0 0 0 1px #ffffff08",
                borderRadius: isWide ? 8 : 4,
                overflow: "hidden",
                transform: "scale(1)",
              }}>
                {renderPreview()}
              </div>
              <div style={{ color: "#374151", fontSize: 11 }}>
                {tabs.find(t => t.id === active)?.desc} · All content is editable
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
