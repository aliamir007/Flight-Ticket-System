import { useState, useEffect, useRef } from "react";

const COLORS = {
  burgundy: "#6B1A2A",
  burgundyDark: "#4A1020",
  burgundyLight: "#8B2A3E",
  gold: "#C9A84C",
  goldLight: "#E8C97A",
  goldDark: "#A07830",
  white: "#FAFAF8",
  offWhite: "#F5F0E8",
  darkGray: "#1A1A1A",
  midGray: "#3D3D3D",
  lightGray: "#8A8A8A",
  surface: "#FFFFFF",
  glass: "rgba(255,255,255,0.08)",
};

const DESTINATIONS = [
  { city: "Paris", code: "CDG", country: "France", price: 1240, img: "🗼" },
  { city: "Tokyo", code: "NRT", country: "Japan", price: 1890, img: "⛩️" },
  { city: "New York", code: "JFK", country: "USA", price: 980, img: "🗽" },
  { city: "London", code: "LHR", country: "UK", price: 870, img: "🎡" },
  { city: "Dubai", code: "DXB", country: "UAE", price: 620, img: "🏙️" },
  { city: "Sydney", code: "SYD", country: "Australia", price: 2100, img: "🦘" },
];

const FLIGHTS = [
  { id: "LX201", from: "KHI", to: "DXB", dep: "06:30", arr: "08:45", dur: "2h 15m", stops: 0, price: 620, seats: 12, aircraft: "A350" },
  { id: "LX345", from: "KHI", to: "LHR", dep: "09:15", arr: "14:30", dur: "9h 15m", stops: 1, price: 870, seats: 5, aircraft: "B787" },
  { id: "LX089", from: "KHI", to: "CDG", dep: "11:00", arr: "17:20", dur: "9h 20m", stops: 0, price: 1240, seats: 23, aircraft: "A380" },
  { id: "LX512", from: "KHI", to: "JFK", dep: "14:45", arr: "22:15", dur: "13h 30m", stops: 1, price: 980, seats: 8, aircraft: "B777" },
  { id: "LX778", from: "KHI", to: "NRT", dep: "23:00", arr: "12:30+1", dur: "10h 30m", stops: 0, price: 1890, seats: 3, aircraft: "A350" },
];

const TESTIMONIALS = [
  { name: "Alexandra V.", origin: "Moscow", text: "An extraordinary experience from boarding to landing. The First Class suite was beyond imagination.", stars: 5 },
  { name: "James T.", origin: "London", text: "Luxair's Business Class redefined my expectations. The cuisine was Michelin-worthy at 35,000 feet.", stars: 5 },
  { name: "Mei L.", origin: "Singapore", text: "Every detail speaks of luxury. The crew made me feel like royalty throughout the entire journey.", stars: 5 },
];

const SEAT_MAP = {
  first: Array.from({ length: 2 }, (_, r) =>
    Array.from({ length: 4 }, (_, c) => ({
      id: `F${r + 1}${String.fromCharCode(65 + c)}`,
      status: Math.random() > 0.5 ? "available" : "reserved",
      class: "first",
      price: 0,
    }))
  ),
  business: Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 6 }, (_, c) => ({
      id: `B${r + 1}${String.fromCharCode(65 + c)}`,
      status: Math.random() > 0.4 ? "available" : "reserved",
      class: "business",
      price: -600,
    }))
  ),
  economy: Array.from({ length: 12 }, (_, r) =>
    Array.from({ length: 6 }, (_, c) => ({
      id: `E${r + 1}${String.fromCharCode(65 + c)}`,
      status: Math.random() > 0.3 ? "available" : "reserved",
      class: "economy",
      price: -800,
    }))
  ),
};

function GoldDivider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "0 auto", maxWidth: 200 }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${COLORS.gold})` }} />
      <span style={{ color: COLORS.gold, fontSize: 8 }}>✦</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${COLORS.gold})` }} />
    </div>
  );
}

function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 9999,
      background: COLORS.burgundy, color: COLORS.white,
      padding: "12px 20px", borderRadius: 8,
      borderLeft: `3px solid ${COLORS.gold}`,
      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontSize: 14, animation: "slideIn 0.3s ease",
    }}>
      {message}
    </div>
  );
}

function NavBar({ currentPage, setPage, darkMode, setDarkMode, currency, setCurrency }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = [
    { id: "home", label: "Home" },
    { id: "search", label: "Flights" },
    { id: "dashboard", label: "My Trips" },
    { id: "admin", label: "Admin" },
  ];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: darkMode ? "rgba(15,5,10,0.95)" : "rgba(107,26,42,0.97)",
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid rgba(201,168,76,0.3)`,
      padding: "0 32px",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage("home")}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>✈</div>
          <div>
            <div style={{ color: COLORS.goldLight, fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 20, fontWeight: 700, letterSpacing: 2, lineHeight: 1 }}>LUXAIR</div>
            <div style={{ color: "rgba(201,168,76,0.6)", fontSize: 8, letterSpacing: 4, textTransform: "uppercase" }}>Premium Aviation</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 4 }}>
          {pages.map(p => (
            <button key={p.id} onClick={() => setPage(p.id)} style={{
              background: currentPage === p.id ? `rgba(201,168,76,0.15)` : "transparent",
              border: currentPage === p.id ? `1px solid rgba(201,168,76,0.4)` : "1px solid transparent",
              color: currentPage === p.id ? COLORS.goldLight : "rgba(255,255,255,0.7)",
              padding: "6px 16px", borderRadius: 4, cursor: "pointer",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 14, letterSpacing: 1,
              transition: "all 0.2s",
            }}>{p.label}</button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <select value={currency} onChange={e => setCurrency(e.target.value)} style={{
            background: "transparent", border: "1px solid rgba(201,168,76,0.3)",
            color: COLORS.goldLight, padding: "4px 8px", borderRadius: 4, fontSize: 12,
            cursor: "pointer", fontFamily: "'Cormorant Garamond', Georgia, serif",
          }}>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
            <option value="GBP">£ GBP</option>
            <option value="AED">د AED</option>
          </select>
          <button onClick={() => setDarkMode(!darkMode)} style={{
            background: "transparent", border: "1px solid rgba(201,168,76,0.3)",
            color: COLORS.goldLight, width: 32, height: 32, borderRadius: "50%",
            cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center",
          }}>{darkMode ? "☀" : "☾"}</button>
        </div>
      </div>
    </nav>
  );
}

function HomePage({ setPage, darkMode }) {
  const [tripType, setTripType] = useState("roundtrip");
  const [classType, setClassType] = useState("Economy");
  const [passengers, setPassengers] = useState(1);
  const [from, setFrom] = useState("Karachi (KHI)");
  const [to, setTo] = useState("");
  const [countdown, setCountdown] = useState({ h: 11, m: 47, s: 23 });

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 23, m: 59, s: 59 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const bg = darkMode ? "#0A0508" : "#1A0810";

  return (
    <div style={{ background: bg, minHeight: "100vh", color: COLORS.white, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>

      {/* Hero */}
      <div style={{
        minHeight: "100vh", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: `linear-gradient(160deg, #0A0508 0%, #1A0810 40%, #2A0A18 70%, #1A0810 100%)`,
        overflow: "hidden",
      }}>
        {/* Decorative stars */}
        {Array.from({ length: 40 }, (_, i) => (
          <div key={i} style={{
            position: "absolute",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: Math.random() > 0.8 ? 3 : 2,
            height: Math.random() > 0.8 ? 3 : 2,
            background: COLORS.gold,
            borderRadius: "50%",
            opacity: Math.random() * 0.6 + 0.2,
          }} />
        ))}

        {/* Large decorative plane */}
        <div style={{
          position: "absolute", right: "-5%", top: "15%",
          fontSize: 320, opacity: 0.04, transform: "rotate(-15deg)",
          userSelect: "none",
        }}>✈</div>

        <div style={{ textAlign: "center", zIndex: 2, padding: "120px 24px 60px" }}>
          <div style={{ color: COLORS.gold, fontSize: 12, letterSpacing: 6, textTransform: "uppercase", marginBottom: 16, opacity: 0.8 }}>Welcome to</div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(56px, 8vw, 100px)",
            fontWeight: 300, margin: "0 0 8px",
            letterSpacing: 8,
            background: `linear-gradient(135deg, ${COLORS.white} 0%, ${COLORS.goldLight} 50%, ${COLORS.white} 100%)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>LUXAIR</h1>
          <div style={{ color: COLORS.gold, fontSize: 14, letterSpacing: 6, marginBottom: 8 }}>✦ PREMIUM AVIATION ✦</div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, fontWeight: 300, letterSpacing: 2, maxWidth: 500, margin: "0 auto 40px" }}>
            Redefining excellence at 35,000 feet above the world
          </p>

          {/* Search Panel */}
          <div style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: 16,
            padding: 32,
            maxWidth: 800,
            margin: "0 auto",
            textAlign: "left",
          }}>
            {/* Trip type tabs */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              {["roundtrip", "oneway", "multicity"].map(t => (
                <button key={t} onClick={() => setTripType(t)} style={{
                  background: tripType === t ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : "transparent",
                  border: `1px solid ${tripType === t ? COLORS.gold : "rgba(201,168,76,0.3)"}`,
                  color: tripType === t ? COLORS.darkGray : COLORS.goldLight,
                  padding: "6px 16px", borderRadius: 4, cursor: "pointer",
                  fontSize: 12, letterSpacing: 2, textTransform: "uppercase",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}>
                  {t === "roundtrip" ? "Round Trip" : t === "oneway" ? "One Way" : "Multi-City"}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>FROM</label>
                <input value={from} onChange={e => setFrom(e.target.value)} style={{
                  width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 16,
                  fontFamily: "'Cormorant Garamond', Georgia, serif", boxSizing: "border-box",
                }} placeholder="City or airport" />
              </div>
              <div>
                <label style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>TO</label>
                <input value={to} onChange={e => setTo(e.target.value)} style={{
                  width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 16,
                  fontFamily: "'Cormorant Garamond', Georgia, serif", boxSizing: "border-box",
                }} placeholder="City or airport" />
              </div>
              <div>
                <label style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>DEPARTURE</label>
                <input type="date" style={{
                  width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 14,
                  fontFamily: "'Cormorant Garamond', Georgia, serif", boxSizing: "border-box",
                  colorScheme: "dark",
                }} />
              </div>
              {tripType === "roundtrip" && (
                <div>
                  <label style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>RETURN</label>
                  <input type="date" style={{
                    width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 14,
                    fontFamily: "'Cormorant Garamond', Georgia, serif", boxSizing: "border-box",
                    colorScheme: "dark",
                  }} />
                </div>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
              <div>
                <label style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>PASSENGERS</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: 8, padding: "8px 16px" }}>
                  <button onClick={() => setPassengers(Math.max(1, passengers - 1))} style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", fontSize: 18, lineHeight: 1 }}>−</button>
                  <span style={{ flex: 1, textAlign: "center", color: COLORS.white, fontSize: 16 }}>{passengers}</span>
                  <button onClick={() => setPassengers(Math.min(9, passengers + 1))} style={{ background: "none", border: "none", color: COLORS.gold, cursor: "pointer", fontSize: 18, lineHeight: 1 }}>+</button>
                </div>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <label style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>CLASS</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["Economy", "Business", "First"].map(c => (
                    <button key={c} onClick={() => setClassType(c)} style={{
                      flex: 1, background: classType === c ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : "rgba(255,255,255,0.05)",
                      border: `1px solid ${classType === c ? COLORS.gold : "rgba(201,168,76,0.3)"}`,
                      color: classType === c ? COLORS.darkGray : COLORS.goldLight,
                      padding: "8px 4px", borderRadius: 8, cursor: "pointer",
                      fontSize: 12, letterSpacing: 1,
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}>{c}</button>
                  ))}
                </div>
              </div>
            </div>

            <button onClick={() => setPage("search")} style={{
              width: "100%", padding: "16px",
              background: `linear-gradient(135deg, ${COLORS.gold} 0%, ${COLORS.goldDark} 100%)`,
              border: "none", borderRadius: 8, cursor: "pointer",
              color: COLORS.darkGray, fontSize: 16, fontWeight: 700, letterSpacing: 3,
              textTransform: "uppercase", fontFamily: "'Cormorant Garamond', Georgia, serif",
            }}>
              ✈ Search Flights
            </button>
          </div>
        </div>
      </div>

      {/* Flash Sale Countdown */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.burgundyDark})`, padding: "20px 24px", textAlign: "center", borderTop: `1px solid rgba(201,168,76,0.3)`, borderBottom: `1px solid rgba(201,168,76,0.3)` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 24 }}>
          <div style={{ color: COLORS.goldLight, fontSize: 12, letterSpacing: 3 }}>✦ FLASH SALE — UP TO 40% OFF FIRST CLASS ✦</div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {[["HRS", countdown.h], ["MIN", countdown.m], ["SEC", countdown.s]].map(([label, val]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ background: COLORS.darkGray, border: `1px solid ${COLORS.gold}`, borderRadius: 6, padding: "8px 12px", minWidth: 44, color: COLORS.goldLight, fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{String(val).padStart(2, "0")}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, marginTop: 4, letterSpacing: 2 }}>{label}</div>
              </div>
            ))}
          </div>
          <button style={{ background: COLORS.gold, color: COLORS.darkGray, border: "none", padding: "8px 20px", borderRadius: 4, cursor: "pointer", fontSize: 12, fontWeight: 700, letterSpacing: 2, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            CLAIM OFFER
          </button>
        </div>
      </div>

      {/* Popular Destinations */}
      <div style={{ padding: "80px 24px", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 5, marginBottom: 12 }}>EXPLORE THE WORLD</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 40, fontWeight: 300, color: COLORS.white, margin: "0 0 16px", letterSpacing: 2 }}>Popular Destinations</h2>
            <GoldDivider />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
            {DESTINATIONS.map((d, i) => (
              <div key={i} onClick={() => setPage("search")} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,168,76,0.15)",
                borderRadius: 12, padding: "24px 20px",
                cursor: "pointer", textAlign: "center",
                transition: "all 0.3s",
                position: "relative", overflow: "hidden",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.5)"; e.currentTarget.style.background = "rgba(201,168,76,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>{d.img}</div>
                <div style={{ color: COLORS.white, fontSize: 18, fontWeight: 500, marginBottom: 4 }}>{d.city}</div>
                <div style={{ color: COLORS.lightGray, fontSize: 12, marginBottom: 12 }}>{d.country}</div>
                <div style={{ color: COLORS.gold, fontSize: 14 }}>from ${d.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Travel Packages */}
      <div style={{ padding: "60px 24px", background: darkMode ? "#0D0508" : "#120508" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 5, marginBottom: 12 }}>CURATED EXPERIENCES</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 40, fontWeight: 300, color: COLORS.white, margin: "0 0 16px" }}>Travel Packages</h2>
            <GoldDivider />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { title: "Mediterranean Escape", nights: "7 nights", price: 4200, tag: "MOST POPULAR", emoji: "🌊" },
              { title: "Far East Discovery", nights: "10 nights", price: 5800, tag: "BEST VALUE", emoji: "🏯" },
              { title: "European Grand Tour", nights: "14 nights", price: 7600, tag: "PREMIUM", emoji: "🏰" },
            ].map((pkg, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: 16, overflow: "hidden",
              }}>
                <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "40px 24px", textAlign: "center", fontSize: 60 }}>
                  {pkg.emoji}
                  <div style={{ marginTop: 8, display: "inline-block", background: COLORS.gold, color: COLORS.darkGray, fontSize: 9, letterSpacing: 2, padding: "3px 10px", borderRadius: 2 }}>{pkg.tag}</div>
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ color: COLORS.white, fontSize: 20, fontWeight: 400, margin: "0 0 8px" }}>{pkg.title}</h3>
                  <div style={{ color: COLORS.lightGray, fontSize: 13, marginBottom: 16 }}>{pkg.nights} • All inclusive</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ color: COLORS.lightGray, fontSize: 11 }}>From</div>
                      <div style={{ color: COLORS.gold, fontSize: 24, fontWeight: 300 }}>${pkg.price.toLocaleString()}</div>
                    </div>
                    <button style={{ background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`, border: "none", borderRadius: 6, padding: "10px 20px", color: COLORS.darkGray, fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 1 }}>
                      VIEW PACKAGE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: "80px 24px", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 5, marginBottom: 12 }}>GUEST EXPERIENCES</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 40, fontWeight: 300, color: COLORS.white, margin: "0 0 16px" }}>What Our Guests Say</h2>
            <GoldDivider />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28 }}>
                <div style={{ color: COLORS.gold, fontSize: 20, marginBottom: 12 }}>{"★".repeat(t.stars)}</div>
                <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 16 }}>
                  <div style={{ color: COLORS.white, fontSize: 15, fontWeight: 500 }}>{t.name}</div>
                  <div style={{ color: COLORS.lightGray, fontSize: 12 }}>{t.origin}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ padding: "60px 24px", background: `linear-gradient(135deg, ${COLORS.burgundyDark} 0%, ${COLORS.burgundy} 100%)`, borderTop: `1px solid rgba(201,168,76,0.2)` }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 5, marginBottom: 12 }}>STAY INFORMED</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 32, fontWeight: 300, color: COLORS.white, margin: "0 0 8px" }}>Exclusive Offers & Updates</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: 28, fontSize: 14 }}>Subscribe to receive priority access to flash sales and exclusive packages</p>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="email" placeholder="Your email address" style={{
              flex: 1, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(201,168,76,0.3)",
              borderRadius: 8, padding: "14px 20px", color: COLORS.white, fontSize: 14,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
            }} />
            <button style={{ background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`, border: "none", borderRadius: 8, padding: "14px 24px", color: COLORS.darkGray, fontWeight: 700, letterSpacing: 2, fontSize: 12, cursor: "pointer" }}>
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "#080308", padding: "48px 24px", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 32, marginBottom: 40 }}>
            <div>
              <div style={{ color: COLORS.goldLight, fontSize: 20, fontWeight: 700, letterSpacing: 3, marginBottom: 8 }}>LUXAIR</div>
              <p style={{ color: COLORS.lightGray, fontSize: 13, lineHeight: 1.7 }}>Redefining luxury aviation for the world's most discerning travelers.</p>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {["𝕏", "in", "f", "◎"].map((s, i) => (
                  <div key={i} style={{ width: 32, height: 32, border: "1px solid rgba(201,168,76,0.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.gold, fontSize: 12, cursor: "pointer" }}>{s}</div>
                ))}
              </div>
            </div>
            {[
              { title: "Destinations", links: ["Europe", "Asia Pacific", "Middle East", "Americas", "Africa"] },
              { title: "Services", links: ["First Class", "Business Class", "Economy", "Cargo", "Charter"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Sustainability", "Contact"] },
            ].map((col, i) => (
              <div key={i}>
                <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>{col.title.toUpperCase()}</div>
                {col.links.map((l, j) => (
                  <div key={j} style={{ color: COLORS.lightGray, fontSize: 13, marginBottom: 8, cursor: "pointer" }}>{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(201,168,76,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>© 2026 Luxair. All rights reserved.</div>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>Privacy Policy · Terms of Service · Cookie Policy</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchPage({ setPage, setSelectedFlight, darkMode }) {
  const [sortBy, setSortBy] = useState("recommended");
  const [priceRange, setPriceRange] = useState(3000);
  const [filterStops, setFilterStops] = useState("all");
  const [filterClass, setFilterClass] = useState("all");
  const [compareList, setCompareList] = useState([]);
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSkeleton(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const bg = darkMode ? "#0D0508" : "#0F0508";

  const filtered = FLIGHTS
    .filter(f => f.price <= priceRange)
    .filter(f => filterStops === "all" ? true : filterStops === "direct" ? f.stops === 0 : f.stops > 0)
    .sort((a, b) => sortBy === "price" ? a.price - b.price : sortBy === "fastest" ? a.dur.localeCompare(b.dur) : 0);

  const toggleCompare = (id) => {
    setCompareList(prev => prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "32px 24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", color: COLORS.white }}>
          <div style={{ fontSize: 12, letterSpacing: 3, color: COLORS.gold, marginBottom: 8 }}>FLIGHT SEARCH RESULTS</div>
          <h1 style={{ fontSize: 28, fontWeight: 300, margin: "0 0 4px" }}>Karachi → Dubai</h1>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>Monday, 15 June 2026 · 1 Passenger · Economy</div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px", display: "grid", gridTemplateColumns: "260px 1fr", gap: 24 }}>
        {/* Filters */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 24, height: "fit-content" }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>FILTERS</div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ color: COLORS.white, fontSize: 13, marginBottom: 12 }}>Max Price: ${priceRange}</div>
            <input type="range" min="500" max="3000" step="50" value={priceRange} onChange={e => setPriceRange(+e.target.value)}
              style={{ width: "100%", accentColor: COLORS.gold }} />
            <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.lightGray, fontSize: 11, marginTop: 4 }}>
              <span>$500</span><span>$3,000</span>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ color: COLORS.white, fontSize: 13, marginBottom: 12 }}>Stops</div>
            {[["all", "All"], ["direct", "Direct"], ["1stop", "1+ Stop"]].map(([v, l]) => (
              <label key={v} style={{ display: "flex", alignItems: "center", gap: 8, color: filterStops === v ? COLORS.gold : COLORS.lightGray, fontSize: 13, marginBottom: 8, cursor: "pointer" }}>
                <input type="radio" name="stops" checked={filterStops === v} onChange={() => setFilterStops(v)} style={{ accentColor: COLORS.gold }} />
                {l}
              </label>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ color: COLORS.white, fontSize: 13, marginBottom: 12 }}>Class</div>
            {[["all", "All Classes"], ["economy", "Economy"], ["business", "Business"], ["first", "First Class"]].map(([v, l]) => (
              <label key={v} style={{ display: "flex", alignItems: "center", gap: 8, color: filterClass === v ? COLORS.gold : COLORS.lightGray, fontSize: 13, marginBottom: 8, cursor: "pointer" }}>
                <input type="radio" name="class" checked={filterClass === v} onChange={() => setFilterClass(v)} style={{ accentColor: COLORS.gold }} />
                {l}
              </label>
            ))}
          </div>
        </div>

        {/* Results */}
        <div>
          {/* Sort */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            <span style={{ color: COLORS.lightGray, fontSize: 13, alignSelf: "center" }}>Sort by:</span>
            {[["recommended", "Recommended"], ["price", "Cheapest"], ["fastest", "Fastest"]].map(([v, l]) => (
              <button key={v} onClick={() => setSortBy(v)} style={{
                background: sortBy === v ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : "rgba(255,255,255,0.05)",
                border: `1px solid ${sortBy === v ? COLORS.gold : "rgba(201,168,76,0.2)"}`,
                color: sortBy === v ? COLORS.darkGray : COLORS.lightGray,
                padding: "6px 16px", borderRadius: 4, cursor: "pointer",
                fontSize: 12, fontFamily: "'Cormorant Garamond', Georgia, serif",
              }}>{l}</button>
            ))}
            <span style={{ color: COLORS.lightGray, fontSize: 13, alignSelf: "center", marginLeft: "auto" }}>{filtered.length} flights found</span>
          </div>

          {compareList.length > 0 && (
            <div style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: 8, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: COLORS.gold, fontSize: 13 }}>✦ Comparing {compareList.length} flight(s)</span>
              <button style={{ background: COLORS.gold, border: "none", borderRadius: 4, padding: "6px 14px", color: COLORS.darkGray, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>COMPARE NOW</button>
            </div>
          )}

          {showSkeleton ? (
            Array.from({ length: 3 }, (_, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.1)", borderRadius: 12, padding: 24, marginBottom: 12, height: 100, animation: "pulse 1.5s infinite" }}>
                <div style={{ height: 12, background: "rgba(255,255,255,0.08)", borderRadius: 4, width: "60%", marginBottom: 8 }} />
                <div style={{ height: 12, background: "rgba(255,255,255,0.05)", borderRadius: 4, width: "40%" }} />
              </div>
            ))
          ) : filtered.map(f => (
            <div key={f.id} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 12, padding: "20px 24px", marginBottom: 12,
              display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 20, alignItems: "center",
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.burgundyDark})`, border: `1px solid rgba(201,168,76,0.3)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 4 }}>✈</div>
                <div style={{ color: COLORS.lightGray, fontSize: 10, letterSpacing: 1 }}>LUXAIR</div>
                <div style={{ color: COLORS.gold, fontSize: 10 }}>{f.id}</div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: COLORS.white, fontSize: 22, fontWeight: 300 }}>{f.dep}</div>
                  <div style={{ color: COLORS.lightGray, fontSize: 11 }}>{f.from}</div>
                </div>
                <div style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ color: COLORS.gold, fontSize: 10, marginBottom: 4 }}>{f.dur}</div>
                  <div style={{ height: 1, background: "rgba(201,168,76,0.3)", position: "relative" }}>
                    {f.stops > 0 && <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 6, height: 6, borderRadius: "50%", background: COLORS.gold }} />}
                  </div>
                  <div style={{ color: COLORS.lightGray, fontSize: 10, marginTop: 4 }}>{f.stops === 0 ? "Direct" : `${f.stops} stop`}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ color: COLORS.white, fontSize: 22, fontWeight: 300 }}>{f.arr}</div>
                  <div style={{ color: COLORS.lightGray, fontSize: 11 }}>{f.to}</div>
                </div>
                <div style={{ textAlign: "center", paddingLeft: 16, borderLeft: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ color: COLORS.lightGray, fontSize: 10 }}>Aircraft</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>{f.aircraft}</div>
                  <div style={{ color: f.seats < 5 ? "#E74C3C" : COLORS.gold, fontSize: 10, marginTop: 2 }}>{f.seats < 5 ? `Only ${f.seats} left!` : `${f.seats} seats`}</div>
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{ color: COLORS.lightGray, fontSize: 10 }}>from</div>
                <div style={{ color: COLORS.gold, fontSize: 28, fontWeight: 300 }}>${f.price}</div>
                <div style={{ color: COLORS.lightGray, fontSize: 10 }}>per person</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <button onClick={() => { setSelectedFlight(f); setPage("seats"); }} style={{
                  background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`,
                  border: "none", borderRadius: 8, padding: "12px 20px",
                  color: COLORS.darkGray, fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 1, whiteSpace: "nowrap",
                }}>SELECT FLIGHT</button>
                <button onClick={() => toggleCompare(f.id)} style={{
                  background: compareList.includes(f.id) ? "rgba(201,168,76,0.15)" : "transparent",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: 8, padding: "6px 12px",
                  color: COLORS.gold, fontSize: 11, cursor: "pointer",
                }}>{compareList.includes(f.id) ? "✓ Added" : "+ Compare"}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeatPage({ flight, setPage, darkMode }) {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeClass, setActiveClass] = useState("economy");
  const bg = darkMode ? "#0D0508" : "#0F0508";
  const basePrice = flight ? flight.price : 620;

  const toggleSeat = (seat) => {
    if (seat.status === "reserved") return;
    setSelectedSeats(prev =>
      prev.find(s => s.id === seat.id) ? prev.filter(s => s.id !== seat.id) : [...prev, seat]
    );
  };

  const totalPrice = basePrice + selectedSeats.reduce((sum, s) => sum + (s.price || 0), 0);
  const classSurcharge = { first: 2400, business: 900, economy: 0 };

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.gold, marginBottom: 6 }}>SEAT SELECTION</div>
          <h1 style={{ color: COLORS.white, fontWeight: 300, fontSize: 24, margin: 0 }}>Choose your seats on Flight {flight?.id || "LX201"}</h1>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24, display: "grid", gridTemplateColumns: "1fr 300px", gap: 24 }}>
        <div>
          {/* Class selector */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {["first", "business", "economy"].map(c => (
              <button key={c} onClick={() => setActiveClass(c)} style={{
                background: activeClass === c ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : "rgba(255,255,255,0.05)",
                border: `1px solid ${activeClass === c ? COLORS.gold : "rgba(201,168,76,0.2)"}`,
                color: activeClass === c ? COLORS.darkGray : COLORS.lightGray,
                padding: "8px 20px", borderRadius: 6, cursor: "pointer",
                fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 13, letterSpacing: 1,
              }}>
                {c === "first" ? "✦ First Class" : c === "business" ? "◆ Business" : "Economy"}
                {c !== "economy" && <span style={{ fontSize: 10, display: "block", opacity: 0.7 }}>+${classSurcharge[c]}</span>}
              </button>
            ))}
          </div>

          {/* Seat legend */}
          <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
            {[
              { color: "rgba(255,255,255,0.08)", label: "Available" },
              { color: "#4A1020", label: "Reserved" },
              { color: COLORS.gold, label: "Selected" },
            ].map(({ color, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 24, height: 24, background: color, border: "1px solid rgba(201,168,76,0.3)", borderRadius: 4 }} />
                <span style={{ color: COLORS.lightGray, fontSize: 12 }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Plane nose */}
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <div style={{ display: "inline-block", background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "50% 50% 0 0 / 100% 100% 0 0", padding: "16px 60px 8px", color: COLORS.gold, fontSize: 24 }}>✈</div>
          </div>

          {/* Seat map */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 24 }}>
            {activeClass === "first" && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, textAlign: "center", marginBottom: 16, borderBottom: "1px solid rgba(201,168,76,0.2)", paddingBottom: 8 }}>✦ FIRST CLASS SUITE ✦</div>
                {SEAT_MAP.first.map((row, ri) => (
                  <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 24, marginBottom: 8 }}>
                    {row.map((seat, si) => {
                      const isSel = selectedSeats.find(s => s.id === seat.id);
                      return (
                        <div key={si}>
                          {si === 2 && <span style={{ display: "inline-block", width: 32 }} />}
                          <div onClick={() => toggleSeat(seat)} style={{
                            width: 52, height: 52, borderRadius: 8,
                            background: isSel ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : seat.status === "reserved" ? "#2A1020" : "rgba(201,168,76,0.08)",
                            border: `1px solid ${isSel ? COLORS.gold : seat.status === "reserved" ? "#4A1020" : "rgba(201,168,76,0.3)"}`,
                            cursor: seat.status === "reserved" ? "not-allowed" : "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: isSel ? COLORS.darkGray : COLORS.lightGray, fontSize: 10,
                            transition: "all 0.2s",
                          }}>{seat.id}</div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}

            {activeClass === "business" && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, textAlign: "center", marginBottom: 16, borderBottom: "1px solid rgba(201,168,76,0.2)", paddingBottom: 8 }}>◆ BUSINESS CLASS ◆</div>
                {SEAT_MAP.business.map((row, ri) => (
                  <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 6 }}>
                    {row.map((seat, si) => {
                      const isSel = selectedSeats.find(s => s.id === seat.id);
                      return (
                        <div key={si}>
                          {si === 3 && <span style={{ display: "inline-block", width: 16 }} />}
                          <div onClick={() => toggleSeat(seat)} style={{
                            width: 38, height: 38, borderRadius: 6,
                            background: isSel ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : seat.status === "reserved" ? "#2A1020" : "rgba(255,255,255,0.05)",
                            border: `1px solid ${isSel ? COLORS.gold : seat.status === "reserved" ? "#4A1020" : "rgba(201,168,76,0.2)"}`,
                            cursor: seat.status === "reserved" ? "not-allowed" : "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: isSel ? COLORS.darkGray : COLORS.lightGray, fontSize: 9,
                          }}>{seat.id}</div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}

            {activeClass === "economy" && (
              <div>
                <div style={{ color: COLORS.lightGray, fontSize: 11, letterSpacing: 3, textAlign: "center", marginBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 8 }}>ECONOMY</div>
                {SEAT_MAP.economy.map((row, ri) => (
                  <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 4 }}>
                    <span style={{ color: COLORS.lightGray, fontSize: 10, width: 20, alignSelf: "center", textAlign: "center" }}>{ri + 1}</span>
                    {row.map((seat, si) => {
                      const isSel = selectedSeats.find(s => s.id === seat.id);
                      return (
                        <div key={si}>
                          {si === 3 && <span style={{ display: "inline-block", width: 12 }} />}
                          <div onClick={() => toggleSeat(seat)} style={{
                            width: 30, height: 30, borderRadius: 4,
                            background: isSel ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : seat.status === "reserved" ? "#2A1020" : "rgba(255,255,255,0.06)",
                            border: `1px solid ${isSel ? COLORS.gold : seat.status === "reserved" ? "rgba(74,16,32,0.5)" : "rgba(255,255,255,0.1)"}`,
                            cursor: seat.status === "reserved" ? "not-allowed" : "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: isSel ? COLORS.darkGray : COLORS.lightGray, fontSize: 8,
                          }}>{seat.id}</div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Summary Panel */}
        <div>
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 12, padding: 24, position: "sticky", top: 96 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>BOOKING SUMMARY</div>

            <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: COLORS.lightGray, fontSize: 13 }}>Base Fare</span>
                <span style={{ color: COLORS.white, fontSize: 13 }}>${basePrice}</span>
              </div>
              {selectedSeats.length > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ color: COLORS.lightGray, fontSize: 13 }}>Seat(s): {selectedSeats.map(s => s.id).join(", ")}</span>
                  <span style={{ color: COLORS.white, fontSize: 13 }}>{selectedSeats.length > 0 ? `+$0` : ""}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: COLORS.lightGray, fontSize: 13 }}>Taxes & Fees</span>
                <span style={{ color: COLORS.white, fontSize: 13 }}>${Math.round(basePrice * 0.12)}</span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
              <span style={{ color: COLORS.white, fontSize: 16 }}>Total</span>
              <span style={{ color: COLORS.gold, fontSize: 24, fontWeight: 300 }}>${Math.round(totalPrice * 1.12)}</span>
            </div>

            {selectedSeats.length === 0 && (
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, textAlign: "center", marginBottom: 16 }}>Please select your seat to continue</div>
            )}

            <button onClick={() => selectedSeats.length > 0 && setPage("passenger")} style={{
              width: "100%", padding: 14,
              background: selectedSeats.length > 0 ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})` : "rgba(255,255,255,0.1)",
              border: "none", borderRadius: 8, cursor: selectedSeats.length > 0 ? "pointer" : "not-allowed",
              color: selectedSeats.length > 0 ? COLORS.darkGray : COLORS.lightGray,
              fontSize: 13, fontWeight: 700, letterSpacing: 2,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
            }}>CONTINUE →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PassengerPage({ setPage, darkMode }) {
  const [baggageOption, setBaggageOption] = useState("1");
  const [meal, setMeal] = useState("standard");
  const bg = darkMode ? "#0D0508" : "#0F0508";

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.25)",
    borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 14,
    fontFamily: "'Cormorant Garamond', Georgia, serif", boxSizing: "border-box",
  };

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.gold, marginBottom: 6 }}>STEP 3 OF 5</div>
          <h1 style={{ color: COLORS.white, fontWeight: 300, fontSize: 24, margin: 0 }}>Passenger Information</h1>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
        {/* Personal Details */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>PERSONAL DETAILS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 2fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>TITLE</label>
              <select style={{ ...inputStyle }}>
                <option>Mr.</option><option>Ms.</option><option>Mrs.</option><option>Dr.</option>
              </select>
            </div>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>FIRST NAME</label>
              <input style={inputStyle} placeholder="As on passport" />
            </div>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>LAST NAME</label>
              <input style={inputStyle} placeholder="As on passport" />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>DATE OF BIRTH</label>
              <input type="date" style={{ ...inputStyle, colorScheme: "dark" }} />
            </div>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>NATIONALITY</label>
              <select style={{ ...inputStyle }}>
                <option>Pakistani</option><option>American</option><option>British</option><option>Emirati</option>
              </select>
            </div>
          </div>
        </div>

        {/* Passport */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>PASSPORT INFORMATION</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>PASSPORT NUMBER</label>
              <input style={inputStyle} placeholder="e.g. AB1234567" />
            </div>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>ISSUING COUNTRY</label>
              <input style={inputStyle} placeholder="Country" />
            </div>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>EXPIRY DATE</label>
              <input type="date" style={{ ...inputStyle, colorScheme: "dark" }} />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>CONTACT DETAILS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>EMAIL ADDRESS</label>
              <input type="email" style={inputStyle} placeholder="your@email.com" />
            </div>
            <div>
              <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>PHONE NUMBER</label>
              <input type="tel" style={inputStyle} placeholder="+92 300 0000000" />
            </div>
          </div>
        </div>

        {/* Baggage */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>BAGGAGE ALLOWANCE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[
              { val: "1", label: "1 × 23kg", price: "Included", free: true },
              { val: "2", label: "2 × 23kg", price: "+$65", free: false },
              { val: "3", label: "1 × 32kg", price: "+$85", free: false },
            ].map(opt => (
              <div key={opt.val} onClick={() => setBaggageOption(opt.val)} style={{
                background: baggageOption === opt.val ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${baggageOption === opt.val ? COLORS.gold : "rgba(201,168,76,0.2)"}`,
                borderRadius: 8, padding: "16px", cursor: "pointer", textAlign: "center",
              }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>🧳</div>
                <div style={{ color: COLORS.white, fontSize: 13 }}>{opt.label}</div>
                <div style={{ color: opt.free ? "#2ECC71" : COLORS.gold, fontSize: 12, marginTop: 4 }}>{opt.price}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Meals */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 24 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>MEAL PREFERENCE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 10 }}>
            {[
              { val: "standard", label: "Standard", emoji: "🍽️" },
              { val: "vegetarian", label: "Vegetarian", emoji: "🥗" },
              { val: "halal", label: "Halal", emoji: "☪️" },
              { val: "vegan", label: "Vegan", emoji: "🌱" },
              { val: "kosher", label: "Kosher", emoji: "✡️" },
              { val: "gluten", label: "Gluten Free", emoji: "🌾" },
            ].map(m => (
              <div key={m.val} onClick={() => setMeal(m.val)} style={{
                background: meal === m.val ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${meal === m.val ? COLORS.gold : "rgba(201,168,76,0.2)"}`,
                borderRadius: 8, padding: "12px 8px", cursor: "pointer", textAlign: "center",
              }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{m.emoji}</div>
                <div style={{ color: meal === m.val ? COLORS.gold : COLORS.lightGray, fontSize: 11 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={() => setPage("summary")} style={{
          width: "100%", padding: 16,
          background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`,
          border: "none", borderRadius: 8, cursor: "pointer",
          color: COLORS.darkGray, fontSize: 15, fontWeight: 700, letterSpacing: 3,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}>CONTINUE TO SUMMARY →</button>
      </div>
    </div>
  );
}

function SummaryPage({ flight, setPage, darkMode }) {
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const basePrice = flight?.price || 620;
  const taxes = Math.round(basePrice * 0.12);
  const discount = promoApplied ? Math.round(basePrice * 0.1) : 0;
  const total = basePrice + taxes - discount;
  const bg = darkMode ? "#0D0508" : "#0F0508";

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.gold, marginBottom: 6 }}>STEP 4 OF 5</div>
          <h1 style={{ color: COLORS.white, fontWeight: 300, fontSize: 24, margin: 0 }}>Booking Summary</h1>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: 24 }}>
        {/* Flight Summary */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>FLIGHT DETAILS</div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "16px", background: "rgba(201,168,76,0.05)", borderRadius: 8 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.burgundyDark})`, border: `1px solid ${COLORS.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>✈</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.white, fontSize: 18 }}>Karachi (KHI) → Dubai (DXB)</div>
              <div style={{ color: COLORS.lightGray, fontSize: 13, marginTop: 4 }}>Mon, 15 Jun 2026 · Flight {flight?.id || "LX201"} · Economy · Seat 14C</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: COLORS.gold, fontSize: 22, fontWeight: 300 }}>{flight?.dep || "06:30"} → {flight?.arr || "08:45"}</div>
              <div style={{ color: COLORS.lightGray, fontSize: 12 }}>{flight?.dur || "2h 15m"} · Direct</div>
            </div>
          </div>
        </div>

        {/* Passenger */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>PASSENGER</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: COLORS.white, fontSize: 16 }}>Mr. John Doe</div>
              <div style={{ color: COLORS.lightGray, fontSize: 12, marginTop: 4 }}>Passport: AB1234567 · Meal: Standard · Baggage: 1×23kg</div>
            </div>
            <div style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: 6, padding: "4px 12px", color: COLORS.gold, fontSize: 11 }}>Seat 14C</div>
          </div>
        </div>

        {/* Price */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28, marginBottom: 20 }}>
          <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>FARE BREAKDOWN</div>
          {[
            ["Base Fare", `$${basePrice}`],
            ["Taxes & Charges", `$${taxes}`],
            promoApplied ? ["Promo Discount (LUXAIR10)", `-$${discount}`] : null,
          ].filter(Boolean).map(([label, val]) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ color: COLORS.lightGray, fontSize: 14 }}>{label}</span>
              <span style={{ color: label.includes("Discount") ? "#2ECC71" : COLORS.white, fontSize: 14 }}>{val}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid rgba(201,168,76,0.2)", paddingTop: 16, display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: COLORS.white, fontSize: 18 }}>Total Amount</span>
            <span style={{ color: COLORS.gold, fontSize: 28, fontWeight: 300 }}>${total}</span>
          </div>
        </div>

        {/* Promo */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
          <input value={promo} onChange={e => setPromo(e.target.value)} placeholder="Promo code (try: LUXAIR10)" style={{
            flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 14,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
          }} />
          <button onClick={() => { if (promo === "LUXAIR10") setPromoApplied(true); }} style={{
            background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`,
            border: "none", borderRadius: 8, padding: "12px 24px",
            color: COLORS.darkGray, fontWeight: 700, cursor: "pointer",
            fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: 1,
          }}>APPLY</button>
        </div>

        <button onClick={() => setPage("payment")} style={{
          width: "100%", padding: 16,
          background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`,
          border: "none", borderRadius: 8, cursor: "pointer",
          color: COLORS.darkGray, fontSize: 15, fontWeight: 700, letterSpacing: 3,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}>PROCEED TO PAYMENT →</button>
      </div>
    </div>
  );
}

function PaymentPage({ setPage, showToast, darkMode }) {
  const [cardNum, setCardNum] = useState("");
  const [payMethod, setPayMethod] = useState("card");
  const [success, setSuccess] = useState(false);
  const bg = darkMode ? "#0D0508" : "#0F0508";

  const handlePay = () => {
    setSuccess(true);
    showToast("🎉 Booking confirmed! Check your email for details.");
    setTimeout(() => setPage("dashboard"), 3000);
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.25)",
    borderRadius: 8, padding: "12px 16px", color: COLORS.white, fontSize: 14,
    fontFamily: "'Cormorant Garamond', Georgia, serif", boxSizing: "border-box",
  };

  if (success) {
    return (
      <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
        <div style={{ textAlign: "center", padding: 48 }}>
          <div style={{ fontSize: 80, marginBottom: 24, animation: "bounce 0.5s ease" }}>✈</div>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, margin: "0 auto 24px", boxShadow: `0 0 40px rgba(201,168,76,0.4)` }}>✓</div>
          <h2 style={{ color: COLORS.white, fontSize: 36, fontWeight: 300, marginBottom: 8 }}>Booking Confirmed!</h2>
          <p style={{ color: COLORS.gold, fontSize: 18, marginBottom: 8 }}>Confirmation: LX-2026-KHI-DXB-4821</p>
          <p style={{ color: COLORS.lightGray, fontSize: 14 }}>A confirmation has been sent to your email. Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.gold, marginBottom: 6 }}>STEP 5 OF 5</div>
          <h1 style={{ color: COLORS.white, fontWeight: 300, fontSize: 24, margin: 0 }}>Secure Payment</h1>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: 24, display: "grid", gridTemplateColumns: "1fr 300px", gap: 24 }}>
        <div>
          {/* Payment Methods */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {[
              { val: "card", label: "💳 Card" },
              { val: "wallet", label: "📱 Digital Wallet" },
              { val: "bank", label: "🏦 Bank Transfer" },
            ].map(m => (
              <button key={m.val} onClick={() => setPayMethod(m.val)} style={{
                flex: 1, background: payMethod === m.val ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${payMethod === m.val ? COLORS.gold : "rgba(201,168,76,0.2)"}`,
                borderRadius: 8, padding: "12px 8px", cursor: "pointer",
                color: payMethod === m.val ? COLORS.gold : COLORS.lightGray,
                fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 13,
              }}>{m.label}</button>
            ))}
          </div>

          {payMethod === "card" && (
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28 }}>
              {/* Card Preview */}
              <div style={{
                background: `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.burgundyDark})`,
                borderRadius: 16, padding: "24px 28px",
                border: "1px solid rgba(201,168,76,0.3)",
                marginBottom: 24, minHeight: 160, position: "relative",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                  <div style={{ color: COLORS.goldLight, fontSize: 16, fontWeight: 700, letterSpacing: 3 }}>LUXAIR</div>
                  <div style={{ color: COLORS.gold, fontSize: 28 }}>◉</div>
                </div>
                <div style={{ color: COLORS.white, fontSize: 20, letterSpacing: 4, marginBottom: 16 }}>
                  {cardNum ? cardNum.replace(/\d{4}(?=.)/g, "$& ") : "•••• •••• •••• ••••"}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>CARDHOLDER NAME</div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>VALID THRU</div>
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>CARD NUMBER</label>
                <input maxLength={16} value={cardNum} onChange={e => setCardNum(e.target.value.replace(/\D/g, ""))} placeholder="1234 5678 9012 3456" style={inputStyle} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div style={{ gridColumn: "span 1" }}>
                  <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>CARDHOLDER</label>
                  <input placeholder="Full Name" style={inputStyle} />
                </div>
                <div>
                  <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>EXPIRY</label>
                  <input placeholder="MM/YY" maxLength={5} style={inputStyle} />
                </div>
                <div>
                  <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, letterSpacing: 2, display: "block", marginBottom: 6 }}>CVV</label>
                  <input type="password" placeholder="•••" maxLength={3} style={inputStyle} />
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.4)", fontSize: 12, marginBottom: 20 }}>
                <span>🔒</span> SSL encrypted · PCI DSS compliant · 256-bit security
              </div>
            </div>
          )}

          {payMethod === "wallet" && (
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 28 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {["Apple Pay", "Google Pay", "PayPal", "Stripe"].map(w => (
                  <div key={w} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 10, padding: 20, textAlign: "center", cursor: "pointer" }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{w === "Apple Pay" ? "🍎" : w === "Google Pay" ? "G" : w === "PayPal" ? "P" : "💳"}</div>
                    <div style={{ color: COLORS.lightGray, fontSize: 13 }}>{w}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div>
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 12, padding: 24 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 16 }}>ORDER SUMMARY</div>
            {[["Base Fare", "$620"], ["Taxes", "$74"], ["Baggage", "Included"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ color: COLORS.lightGray, fontSize: 13 }}>{k}</span>
                <span style={{ color: COLORS.white, fontSize: 13 }}>{v}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(201,168,76,0.2)", paddingTop: 16, marginBottom: 20, display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: COLORS.white, fontSize: 16 }}>Total</span>
              <span style={{ color: COLORS.gold, fontSize: 24, fontWeight: 300 }}>$694</span>
            </div>
            <button onClick={handlePay} style={{
              width: "100%", padding: 16,
              background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`,
              border: "none", borderRadius: 8, cursor: "pointer",
              color: COLORS.darkGray, fontSize: 14, fontWeight: 700, letterSpacing: 2,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
            }}>🔒 PAY $694</button>
            <div style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 11, marginTop: 12 }}>By completing this purchase you agree to our Terms & Conditions</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardPage({ setPage, darkMode }) {
  const [activeTab, setActiveTab] = useState("trips");
  const bg = darkMode ? "#0D0508" : "#0F0508";

  const trips = [
    { id: "LX-4821", route: "KHI → DXB", date: "15 Jun 2026", status: "confirmed", flight: "LX201" },
    { id: "LX-3214", route: "DXB → LHR", date: "28 Jun 2026", status: "pending", flight: "LX345" },
  ];

  const history = [
    { id: "LX-1092", route: "KHI → CDG", date: "10 Jan 2026", price: "$1,240" },
    { id: "LX-0841", route: "LHR → KHI", date: "02 Dec 2025", price: "$870" },
  ];

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "32px 24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: COLORS.darkGray, fontWeight: 700 }}>J</div>
          <div>
            <div style={{ color: COLORS.gold, fontSize: 12, letterSpacing: 3 }}>WELCOME BACK</div>
            <h1 style={{ color: COLORS.white, fontWeight: 300, fontSize: 28, margin: "4px 0" }}>John Doe</h1>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>✦ Gold Member · 42,500 Miles</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 16 }}>
            {[["2", "Upcoming Trips"], ["4,200", "Miles Earned"], ["2", "Saved Dest."]].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center", padding: "12px 20px", background: "rgba(255,255,255,0.08)", borderRadius: 10, border: "1px solid rgba(201,168,76,0.2)" }}>
                <div style={{ color: COLORS.gold, fontSize: 22, fontWeight: 300 }}>{v}</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: "1px solid rgba(201,168,76,0.15)", paddingBottom: 0 }}>
          {[["trips", "Upcoming Trips"], ["history", "History"], ["saved", "Saved Destinations"], ["rewards", "Rewards"], ["profile", "Profile"]].map(([v, l]) => (
            <button key={v} onClick={() => setActiveTab(v)} style={{
              background: "none", border: "none", borderBottom: activeTab === v ? `2px solid ${COLORS.gold}` : "2px solid transparent",
              color: activeTab === v ? COLORS.gold : COLORS.lightGray,
              padding: "10px 16px", cursor: "pointer",
              fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 14, letterSpacing: 1,
              marginBottom: -1,
            }}>{l}</button>
          ))}
        </div>

        {activeTab === "trips" && (
          <div>
            {trips.map(t => (
              <div key={t.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 24, marginBottom: 16, display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.burgundyDark})`, border: `1px solid ${COLORS.gold}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>✈</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: COLORS.white, fontSize: 18 }}>{t.route}</div>
                  <div style={{ color: COLORS.lightGray, fontSize: 13, marginTop: 4 }}>{t.date} · {t.flight}</div>
                </div>
                <div style={{ background: t.status === "confirmed" ? "rgba(46,204,113,0.15)" : "rgba(201,168,76,0.15)", border: `1px solid ${t.status === "confirmed" ? "rgba(46,204,113,0.4)" : "rgba(201,168,76,0.4)"}`, borderRadius: 6, padding: "4px 14px", color: t.status === "confirmed" ? "#2ECC71" : COLORS.gold, fontSize: 12 }}>{t.status === "confirmed" ? "✓ Confirmed" : "⏳ Pending"}</div>
                <button style={{ background: "transparent", border: `1px solid rgba(201,168,76,0.3)`, borderRadius: 8, padding: "8px 20px", color: COLORS.gold, cursor: "pointer", fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 12 }}>View Details</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "history" && (
          <div>
            {history.map(h => (
              <div key={h.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.1)", borderRadius: 12, padding: 20, marginBottom: 12, display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 16 }}>{h.route}</div>
                  <div style={{ color: COLORS.lightGray, fontSize: 12, marginTop: 4 }}>{h.date} · {h.id}</div>
                </div>
                <div style={{ color: COLORS.gold, fontSize: 18 }}>{h.price}</div>
                <button style={{ background: "transparent", border: `1px solid rgba(201,168,76,0.2)`, borderRadius: 6, padding: "6px 14px", color: COLORS.lightGray, cursor: "pointer", fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 11 }}>Re-book</button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "saved" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
            {DESTINATIONS.slice(0, 4).map((d, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 20, textAlign: "center", cursor: "pointer" }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>{d.img}</div>
                <div style={{ color: COLORS.white, fontSize: 16 }}>{d.city}</div>
                <div style={{ color: COLORS.gold, fontSize: 13, marginTop: 4 }}>from ${d.price}</div>
                <div style={{ color: COLORS.gold, fontSize: 18, marginTop: 8 }}>♥</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "rewards" && (
          <div>
            <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.burgundyDark})`, border: "1px solid rgba(201,168,76,0.3)", borderRadius: 16, padding: 28, marginBottom: 24 }}>
              <div style={{ color: COLORS.gold, fontSize: 12, letterSpacing: 3, marginBottom: 8 }}>GOLD TIER MEMBER</div>
              <div style={{ color: COLORS.white, fontSize: 14, marginBottom: 16 }}>42,500 Miles Available</div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 8, height: 8, overflow: "hidden", marginBottom: 8 }}>
                <div style={{ width: "68%", height: "100%", background: `linear-gradient(to right, ${COLORS.gold}, ${COLORS.goldDark})`, borderRadius: 8 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.5)", fontSize: 12 }}>
                <span>Gold: 40,000 miles</span>
                <span>Platinum: 62,500 miles (20,000 to go)</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {[["Free Upgrade", "15,000 miles"], ["Lounge Access", "8,000 miles"], ["Extra Baggage", "5,000 miles"], ["Priority Boarding", "3,000 miles"]].map(([r, m]) => (
                <div key={r} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 20, textAlign: "center" }}>
                  <div style={{ color: COLORS.gold, fontSize: 24, marginBottom: 8 }}>✦</div>
                  <div style={{ color: COLORS.white, fontSize: 15, marginBottom: 6 }}>{r}</div>
                  <div style={{ color: COLORS.lightGray, fontSize: 12, marginBottom: 12 }}>{m}</div>
                  <button style={{ background: "transparent", border: `1px solid rgba(201,168,76,0.3)`, borderRadius: 6, padding: "6px 16px", color: COLORS.gold, cursor: "pointer", fontSize: 11 }}>Redeem</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              { label: "FULL NAME", value: "John Doe" },
              { label: "EMAIL", value: "john@example.com" },
              { label: "PHONE", value: "+92 300 1234567" },
              { label: "PASSPORT", value: "AB1234567 (valid)" },
              { label: "NATIONALITY", value: "Pakistani" },
              { label: "MEMBER SINCE", value: "January 2023" },
            ].map(({ label, value }) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 10, padding: 20 }}>
                <div style={{ color: COLORS.gold, fontSize: 10, letterSpacing: 2, marginBottom: 6 }}>{label}</div>
                <div style={{ color: COLORS.white, fontSize: 15 }}>{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AdminPage({ darkMode }) {
  const bg = darkMode ? "#0D0508" : "#0F0508";

  const revenueData = [
    { month: "Jan", rev: 420 }, { month: "Feb", rev: 380 }, { month: "Mar", rev: 520 },
    { month: "Apr", rev: 490 }, { month: "May", rev: 650 }, { month: "Jun", rev: 710 },
  ];
  const maxRev = Math.max(...revenueData.map(d => d.rev));

  return (
    <div style={{ background: bg, minHeight: "100vh", paddingTop: 80, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${COLORS.burgundyDark}, ${COLORS.burgundy})`, padding: "24px", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 4 }}>ADMIN CONTROL CENTER</div>
            <h1 style={{ color: COLORS.white, fontWeight: 300, fontSize: 24, margin: 0 }}>Operations Dashboard</h1>
          </div>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>Last updated: Just now · Live</div>
        </div>
      </div>

      <div style={{ maxWidth: 1300, margin: "0 auto", padding: 24 }}>
        {/* KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Revenue", value: "$2.4M", change: "+12.3%", up: true, emoji: "💰" },
            { label: "Active Bookings", value: "1,847", change: "+8.1%", up: true, emoji: "✈" },
            { label: "Passengers Today", value: "6,312", change: "+5.7%", up: true, emoji: "👥" },
            { label: "On-Time Rate", value: "94.2%", change: "-0.8%", up: false, emoji: "⏱" },
            { label: "Avg. Load Factor", value: "87.4%", change: "+3.2%", up: true, emoji: "📊" },
          ].map((kpi, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{kpi.label}</div>
                <span style={{ fontSize: 20 }}>{kpi.emoji}</span>
              </div>
              <div style={{ color: COLORS.white, fontSize: 28, fontWeight: 300, marginBottom: 6 }}>{kpi.value}</div>
              <div style={{ color: kpi.up ? "#2ECC71" : "#E74C3C", fontSize: 12 }}>{kpi.change} vs last month</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, marginBottom: 24 }}>
          {/* Revenue Chart */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 24 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>MONTHLY REVENUE (USD THOUSANDS)</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 160 }}>
              {revenueData.map((d, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ color: COLORS.gold, fontSize: 11 }}>${d.rev}k</div>
                  <div style={{
                    width: "100%", height: `${(d.rev / maxRev) * 120}px`,
                    background: `linear-gradient(to top, ${COLORS.gold}, rgba(201,168,76,0.4))`,
                    borderRadius: "4px 4px 0 0", minHeight: 8,
                  }} />
                  <div style={{ color: COLORS.lightGray, fontSize: 11 }}>{d.month}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Routes */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 24 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3, marginBottom: 20 }}>TOP ROUTES</div>
            {[
              { route: "KHI → DXB", pct: 92, bookings: 1240 },
              { route: "KHI → LHR", pct: 78, bookings: 980 },
              { route: "KHI → CDG", pct: 65, bookings: 820 },
              { route: "KHI → JFK", pct: 54, bookings: 640 },
            ].map((r, i) => (
              <div key={i} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: COLORS.white, fontSize: 13 }}>{r.route}</span>
                  <span style={{ color: COLORS.lightGray, fontSize: 12 }}>{r.bookings} bookings</span>
                </div>
                <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 4, height: 4, overflow: "hidden" }}>
                  <div style={{ width: `${r.pct}%`, height: "100%", background: `linear-gradient(to right, ${COLORS.gold}, ${COLORS.goldDark})`, borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Flight Management */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ color: COLORS.gold, fontSize: 11, letterSpacing: 3 }}>ACTIVE FLIGHTS</div>
            <button style={{ background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldDark})`, border: "none", borderRadius: 6, padding: "8px 20px", color: COLORS.darkGray, fontSize: 11, fontWeight: 700, cursor: "pointer", letterSpacing: 1 }}>+ ADD FLIGHT</button>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
                  {["Flight", "Route", "Departure", "Arrival", "Status", "Load", "Actions"].map(h => (
                    <th key={h} style={{ color: COLORS.gold, fontSize: 10, letterSpacing: 2, padding: "8px 12px", textAlign: "left", fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FLIGHTS.map((f, i) => {
                  const statuses = ["On Time", "Boarding", "Delayed", "On Time", "Departed"];
                  const loads = [92, 78, 65, 88, 95];
                  const statusColors = { "On Time": "#2ECC71", "Boarding": COLORS.gold, "Delayed": "#E74C3C", "Departed": COLORS.lightGray };
                  return (
                    <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <td style={{ padding: "12px", color: COLORS.white, fontSize: 14 }}>{f.id}</td>
                      <td style={{ padding: "12px", color: COLORS.lightGray, fontSize: 13 }}>{f.from} → {f.to}</td>
                      <td style={{ padding: "12px", color: COLORS.lightGray, fontSize: 13 }}>{f.dep}</td>
                      <td style={{ padding: "12px", color: COLORS.lightGray, fontSize: 13 }}>{f.arr}</td>
                      <td style={{ padding: "12px" }}>
                        <span style={{ color: statusColors[statuses[i]], fontSize: 12 }}>● {statuses[i]}</span>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: 4, height: 4, overflow: "hidden" }}>
                            <div style={{ width: `${loads[i]}%`, height: "100%", background: loads[i] > 90 ? "#2ECC71" : COLORS.gold, borderRadius: 4 }} />
                          </div>
                          <span style={{ color: COLORS.lightGray, fontSize: 11, minWidth: 30 }}>{loads[i]}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: 4, padding: "4px 10px", color: COLORS.gold, cursor: "pointer", fontSize: 11 }}>Edit</button>
                          <button style={{ background: "rgba(231,76,60,0.1)", border: "1px solid rgba(231,76,60,0.3)", borderRadius: 4, padding: "4px 10px", color: "#E74C3C", cursor: "pointer", fontSize: 11 }}>Cancel</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(true);
  const [currency, setCurrency] = useState("USD");
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => setToast(msg);

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        input::placeholder { color: rgba(255,255,255,0.3); }
        select option { background: #1A0810; color: white; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0A0508; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 3px; }
        @keyframes slideIn { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes bounce { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-20px) rotate(10deg); } }
      `}</style>

      <NavBar currentPage={page} setPage={setPage} darkMode={darkMode} setDarkMode={setDarkMode} currency={currency} setCurrency={setCurrency} />

      {page === "home" && <HomePage setPage={setPage} darkMode={darkMode} />}
      {page === "search" && <SearchPage setPage={setPage} setSelectedFlight={setSelectedFlight} darkMode={darkMode} />}
      {page === "seats" && <SeatPage flight={selectedFlight} setPage={setPage} darkMode={darkMode} />}
      {page === "passenger" && <PassengerPage setPage={setPage} darkMode={darkMode} />}
      {page === "summary" && <SummaryPage flight={selectedFlight} setPage={setPage} darkMode={darkMode} />}
      {page === "payment" && <PaymentPage setPage={setPage} showToast={showToast} darkMode={darkMode} />}
      {page === "dashboard" && <DashboardPage setPage={setPage} darkMode={darkMode} />}
      {page === "admin" && <AdminPage darkMode={darkMode} />}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
