import { useEffect, useState } from "react";

const HERO_IMAGE =
  "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&w=1400";

const BUSINESS = {
  name: "Tom's Restaurant & Pizza Place",
  heroTitle: "Tom's Pizza",
  heroLocation: "Thompson",
  address: "236 Cree Rd, Thompson, MB",
  phone: "204-677-1999",
  tel: "tel:2046771999",
  hours: "Call for today's hours",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=236+Cree+Rd,+Thompson,+MB",
};

const HIGHLIGHTS = [
  {
    key: "Pizza",
    badge: "01 · House Classic",
    title: "Pizza",
    text: "Freshly baked pies ready for takeout or delivery across Thompson.",
    image:
      "https://images.pexels.com/photos/16055182/pexels-photo-16055182/free-photo-of-pizza-with-pepperoni.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Freshly baked pepperoni pizza",
  },
  {
    key: "Pasta",
    badge: "02 · Comfort Food",
    title: "Pasta",
    text: "Hearty local favourite plates made hot to order by phone.",
    image:
      "https://images.pexels.com/photos/6287494/pexels-photo-6287494.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Italian pasta dish with rich tomato sauce",
  },
  {
    key: "Greek Salads",
    badge: "03 · Fresh & Crisp",
    title: "Greek Salad",
    text: "Classic crisp salad pairing nicely with any pizza or pasta order.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&auto=format&fit=crop",
    alt: "Fresh plated restaurant meal and Greek salad",
  },
];

const MENU_TABS = ["All", "Pizza", "Pasta", "Greek Salads", "Sides & Drinks"];

const MENU_NOTES = {
  Pizza: "Ask about today's pizza options and sizes when you call.",
  Pasta: "Made hot to order for takeout or delivery.",
  "Greek Salads": "Freshly prepared to pair with any meal.",
  "Sides & Drinks": "Call to check what sides and cold drinks are available today.",
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,800;0,9..144,900;1,9..144,600&display=swap');

:root {
  --red: #8f2217;
  --red-deep: #5c130c;
  --cream: #faf2e6;
  --cream-2: #f1e5d2;
  --card: #fffdf8;
  --ink: #1e1916;
  --muted: #6c5f56;
  --gold: #d4a33e;
  --gold-soft: #f0d08a;
  --olive: #445a3a;
  --border: #e4d5be;
  --shadow-lg: 0 22px 50px rgba(30, 25, 22, 0.14);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: 'DM Sans', system-ui, sans-serif;
  background: var(--cream);
  color: var(--ink);
  line-height: 1.55;
  overflow-x: hidden;
}

.wrap { max-width: 1120px; margin: 0 auto; padding: 0 22px; }

/* Progress Bar */
.progress-track {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 60;
  background: transparent;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--gold), #f3ce7a, var(--red));
  transition: width 0.08s linear;
}

/* Header */
header {
  position: fixed;
  top: 3px;
  left: 0;
  right: 0;
  z-index: 40;
  padding: 15px 0;
  background: rgba(28, 16, 13, 0.78);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(250, 242, 230, 0.14);
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
header.scrolled {
  top: 0;
  padding: 11px 0;
  background: rgba(28, 16, 13, 0.94);
  border-bottom: 1px solid rgba(212, 163, 62, 0.25);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.brand {
  color: var(--cream);
  text-decoration: none;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.3px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
}
.brand-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 0 4px rgba(212, 163, 62, 0.22);
}
nav { display: flex; align-items: center; gap: 22px; }
nav a {
  color: rgba(250, 242, 230, 0.88);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  position: relative;
  transition: color 0.2s ease;
}
nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background: var(--gold);
  transition: width 0.25s ease;
}
nav a:hover { color: var(--gold-soft); }
nav a:hover::after { width: 100%; }
.nav-cta {
  background: var(--gold);
  color: var(--ink) !important;
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: 800 !important;
  display: none;
}
.nav-cta::after { display: none; }
@media (min-width: 720px) { .nav-cta { display: inline-flex; } }

/* Hero */
.hero {
  position: relative;
  min-height: 92vh;
  display: flex;
  align-items: center;
  color: var(--cream);
  padding: 120px 0 92px;
  overflow: hidden;
  background: #1c100d;
}
.hero-bg {
  position: absolute;
  inset: -4%;
  background-size: cover;
  background-position: center;
  animation: kenBurns 18s ease-in-out infinite alternate;
  filter: saturate(1.12);
}
@keyframes kenBurns {
  from { transform: scale(1) translate3d(0, 0, 0); }
  to { transform: scale(1.09) translate3d(-1.5%, -1%, 0); }
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 75% 30%, rgba(143, 34, 23, 0.35), transparent 55%),
    linear-gradient(108deg, rgba(22, 12, 10, 0.94) 0%, rgba(92, 19, 12, 0.78) 52%, rgba(22, 12, 10, 0.45) 100%);
}
.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 36px;
  align-items: center;
}
@media (min-width: 860px) {
  .hero-grid { grid-template-columns: 1.35fr 0.65fr; }
}

.pill-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(250, 242, 230, 0.11);
  border: 1px solid rgba(212, 163, 62, 0.4);
  backdrop-filter: blur(6px);
  color: var(--gold-soft);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  margin-bottom: 18px;
  animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #6ee787;
  box-shadow: 0 0 0 0 rgba(110, 231, 135, 0.7);
  animation: pulseRing 2s infinite;
}
@keyframes pulseRing {
  0% { box-shadow: 0 0 0 0 rgba(110, 231, 135, 0.7); }
  70% { box-shadow: 0 0 0 8px rgba(110, 231, 135, 0); }
  100% { box-shadow: 0 0 0 0 rgba(110, 231, 135, 0); }
}

.hero h1 {
  font-family: 'Fraunces', Georgia, serif;
  font-size: clamp(2.9rem, 7vw, 5.4rem);
  line-height: 0.98;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 18px;
  animation: fadeUp 0.85s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.hero h1 em {
  font-style: italic;
  color: var(--gold-soft);
  display: block;
}
.sub {
  max-width: 50ch;
  color: #f3e6d6;
  font-size: 1.12rem;
  margin-bottom: 30px;
  animation: fadeUp 0.85s 0.16s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  animation: fadeUp 0.85s 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-badge-wrap {
  display: none;
  justify-content: flex-end;
  animation: fadeUp 1s 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@media (min-width: 860px) { .hero-badge-wrap { display: flex; } }

.stamp-card {
  width: 240px;
  padding: 24px;
  border-radius: 26px;
  background: rgba(28, 16, 13, 0.58);
  border: 1px solid rgba(212, 163, 62, 0.38);
  backdrop-filter: blur(12px);
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.38);
}
.stamp-ring {
  width: 112px;
  height: 112px;
  margin: 0 auto 14px;
  animation: spinSlow 24s linear infinite;
}
@keyframes spinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.stamp-label {
  font-size: 11px;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: var(--gold-soft);
  font-weight: 800;
}
.stamp-phone {
  margin-top: 6px;
  color: var(--cream);
  font-family: 'Fraunces', serif;
  font-size: 1.28rem;
  font-weight: 800;
}
.stamp-addr {
  margin-top: 4px;
  font-size: 12px;
  color: rgba(250, 242, 230, 0.72);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: 14px;
  font-weight: 800;
  font-size: 15px;
  text-decoration: none;
  cursor: pointer;
  border: none;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, background 0.2s ease;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(0,0,0,0.16); }
.btn:active { transform: translateY(0); }
.btn-gold {
  background: linear-gradient(135deg, #e0b351, var(--gold));
  color: var(--ink);
}
.btn-line {
  background: rgba(30, 25, 22, 0.35);
  color: var(--cream);
  border: 1.5px solid rgba(250, 242, 230, 0.55);
  backdrop-filter: blur(6px);
}
.btn-olive { background: var(--olive); color: var(--cream); }
.btn-copy {
  background: var(--cream-2);
  color: var(--ink);
  padding: 10px 15px;
  font-size: 13px;
  border-radius: 10px;
}

/* Marquee */
.marquee {
  background: var(--ink);
  color: var(--gold-soft);
  overflow: hidden;
  white-space: nowrap;
  padding: 14px 0;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2.2px;
  border-top: 1px solid rgba(212, 163, 62, 0.25);
  border-bottom: 1px solid rgba(212, 163, 62, 0.25);
}
.marquee-inner {
  display: inline-block;
  animation: marquee 24s linear infinite;
}
.marquee:hover .marquee-inner { animation-play-state: paused; }
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* Reveal Animations */
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal.in-view {
  opacity: 1;
  transform: translateY(0);
}

/* Sections */
section { padding: 72px 0; }
.section-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  margin-bottom: 30px;
}
.section-eyebrow {
  color: var(--olive);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 6px;
}
h2 {
  font-family: 'Fraunces', Georgia, serif;
  font-size: clamp(2rem, 4vw, 2.9rem);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.02em;
}
.section-note {
  color: var(--muted);
  font-size: 14px;
  max-width: 36ch;
}

/* Highlight Cards */
.grid {
  display: grid;
  gap: 22px;
  grid-template-columns: repeat(auto-fit, minmax(265px, 1fr));
}
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 22px;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  padding: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease;
}
.card:hover {
  transform: translateY(-7px);
  box-shadow: var(--shadow-lg);
  border-color: rgba(212, 163, 62, 0.65);
}
.card-img-wrap {
  position: relative;
  width: 100%;
  height: 225px;
  overflow: hidden;
  background: #e9dfd0;
}
.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.card:hover .card-img { transform: scale(1.09); }
.img-chip {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(30, 25, 22, 0.72);
  backdrop-filter: blur(8px);
  color: var(--gold-soft);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}
.card-body { padding: 22px 24px 24px; }
.card h3 {
  font-family: 'Fraunces', serif;
  font-size: 1.55rem;
  font-weight: 800;
  margin-bottom: 8px;
  color: var(--ink);
}
.card p { color: var(--muted); font-size: 14.5px; margin-bottom: 16px; }
.card-link {
  color: var(--red);
  font-size: 13.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: gap 0.2s ease;
}
.card:hover .card-link { gap: 11px; }

/* Editorial Band */
.band {
  background: var(--ink);
  color: var(--cream);
  padding: 64px 0;
  position: relative;
  overflow: hidden;
}
.band-grid {
  display: grid;
  gap: 28px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  align-items: center;
}
.band h2 { color: var(--cream); margin-bottom: 10px; }
.band p { color: rgba(250, 242, 230, 0.78); font-size: 15px; }
.band-stat {
  border-left: 2px solid var(--gold);
  padding-left: 18px;
}
.band-stat strong {
  display: block;
  font-family: 'Fraunces', serif;
  color: var(--gold-soft);
  font-size: 1.35rem;
  margin-bottom: 4px;
}

/* Menu Section */
.tabs { display: flex; flex-wrap: wrap; gap: 9px; margin-bottom: 24px; }
.tab {
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--ink);
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.tab:hover { border-color: var(--gold); transform: translateY(-1px); }
.tab.active {
  background: var(--red);
  color: var(--cream);
  border-color: var(--red);
  box-shadow: 0 8px 18px rgba(143, 34, 23, 0.28);
}

.menu-grid { animation: tabFade 0.35s ease; }
@keyframes tabFade {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.menu-card {
  background: var(--card);
  border: 1.5px dashed #d8c6aa;
  border-radius: 20px;
  padding: 24px;
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.menu-card:hover {
  transform: translateY(-3px);
  border-style: solid;
  border-color: var(--gold);
  box-shadow: 0 12px 26px rgba(30, 25, 22, 0.08);
}
.menu-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.menu-head h3 {
  font-family: 'Fraunces', serif;
  font-size: 1.35rem;
}
.soon {
  background: #eee1cc;
  color: var(--olive);
  font-size: 11px;
  font-weight: 800;
  padding: 5px 11px;
  border-radius: 999px;
}
.menu-card p { color: var(--muted); font-size: 14px; }
.menu-card a { color: var(--red); font-weight: 800; text-decoration: none; }

/* Visit Section */
.visit-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 26px;
  padding: 32px;
  display: grid;
  gap: 20px;
  box-shadow: var(--shadow-lg);
}
.info-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.6px;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 4px;
}
.info-val { font-size: 1.2rem; font-weight: 800; }
.info-val a { color: var(--red); text-decoration: none; }
.visit-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--border);
}
.row-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.service-note { color: var(--olive); font-weight: 700; font-size: 14.5px; }

/* Toast */
.toast {
  position: fixed;
  left: 50%;
  bottom: 92px;
  transform: translateX(-50%) translateY(20px);
  background: var(--ink);
  color: var(--gold-soft);
  padding: 11px 20px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  opacity: 0;
  pointer-events: none;
  z-index: 70;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
  transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* Scroll to top */
.to-top {
  position: fixed;
  right: 20px;
  bottom: 84px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(212, 163, 62, 0.45);
  background: var(--ink);
  color: var(--gold-soft);
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  z-index: 35;
  opacity: 0;
  pointer-events: none;
  transform: translateY(10px);
  transition: all 0.25s ease;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.22);
}
.to-top.show { opacity: 1; pointer-events: auto; transform: translateY(0); }
.to-top:hover { background: var(--red); color: var(--cream); }

footer {
  text-align: center;
  padding: 32px 20px 108px;
  color: var(--muted);
  font-size: 13px;
  border-top: 1px solid var(--border);
}

.call-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(250, 242, 230, 0.94);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--border);
  padding: 10px 16px;
  display: flex;
  justify-content: center;
  z-index: 30;
}
.call-bar a {
  width: 100%;
  max-width: 480px;
  background: linear-gradient(135deg, var(--red), var(--red-deep));
  color: var(--cream);
  animation: gentleGlow 2.8s ease-in-out infinite;
}
@keyframes gentleGlow {
  0%, 100% { box-shadow: 0 4px 14px rgba(143, 34, 23, 0.3); }
  50% { box-shadow: 0 6px 24px rgba(143, 34, 23, 0.55); }
}

@media (min-width: 768px) {
  .call-bar { display: none; }
  .to-top { bottom: 26px; }
  .toast { bottom: 28px; }
  footer { padding-bottom: 38px; }
}
`;

export default function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setProgress(Math.min(100, (y / max) * 100));
      setScrolled(y > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const visibleCategories =
    activeTab === "All"
      ? MENU_TABS.filter((t) => t !== "All")
      : [activeTab];

  const jumpToCategory = (category) => {
    setActiveTab(category);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__tomsToast);
    window.__tomsToast = window.setTimeout(() => setToast(""), 2000);
  };

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied`);
    } catch {
      showToast(`Copy: ${value}`);
    }
  };

  const tickerText =
    "PIZZA  •  PASTA  •  GREEK SALAD  •  TAKEOUT & DELIVERY  •  THOMPSON, MB  •  ";

  return (
    <>
      <style>{CSS}</style>

      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <header className={scrolled ? "scrolled" : ""}>
        <div className="wrap nav">
          <a className="brand" href="#top">
            <span className="brand-dot" />
            {BUSINESS.name}
          </a>
          <nav aria-label="Main">
            <a href="#serve">Serve</a>
            <a href="#menu">Menu</a>
            <a href="#visit">Visit</a>
            <a className="nav-cta" href={BUSINESS.tel}>
              Call Now
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <div className="hero">
          <div
            className="hero-bg"
            style={{ backgroundImage: `url(${HERO_IMAGE})` }}
            aria-hidden="true"
          />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div>
              <div className="pill-top">
                <span className="pulse-dot" />
                Local Favourite · Thompson, MB
              </div>
              <h1>
                {BUSINESS.heroTitle}
                <em>{BUSINESS.heroLocation}</em>
              </h1>
              <p className="sub">
                Serving Pizza, Pasta, and Greek Salad for takeout and delivery.
                Give us a quick call to place your order fresh.
              </p>
              <div className="actions">
                <a className="btn btn-gold" href={BUSINESS.tel}>
                  Call to Order · {BUSINESS.phone}
                </a>
                <a className="btn btn-line" href="#menu">
                  See the Menu ↓
                </a>
              </div>
            </div>

            <div className="hero-badge-wrap">
              <div className="stamp-card">
                <svg className="stamp-ring" viewBox="0 0 120 120" aria-hidden="true">
                  <defs>
                    <path
                      id="circlePath"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <circle cx="60" cy="60" r="30" fill="rgba(212,163,62,0.16)" />
                  <text
                    x="60"
                    y="66"
                    textAnchor="middle"
                    fontSize="24"
                  >
                    🍕
                  </text>
                  <text
                    fill="#f0d08a"
                    fontSize="8.8"
                    fontWeight="800"
                    letterSpacing="2.2"
                  >
                    <textPath href="#circlePath">
                      TAKEOUT • DELIVERY • THOMPSON MB •
                    </textPath>
                  </text>
                </svg>
                <div className="stamp-label">Phone Orders</div>
                <div className="stamp-phone">{BUSINESS.phone}</div>
                <div className="stamp-addr">{BUSINESS.address}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-inner">{tickerText.repeat(6)}</div>
        </div>

        <section id="serve">
          <div className="wrap reveal">
            <div className="section-head">
              <div>
                <p className="section-eyebrow">What We Serve</p>
                <h2>House Favourites</h2>
              </div>
              <p className="section-note">
                Tap any card to jump right to that section of the menu preview.
              </p>
            </div>
            <div className="grid">
              {HIGHLIGHTS.map((item) => (
                <button
                  type="button"
                  className="card"
                  key={item.key}
                  onClick={() => jumpToCategory(item.key)}
                >
                  <div className="card-img-wrap">
                    <img
                      className="card-img"
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <span className="img-chip">{item.badge}</span>
                  </div>
                  <div className="card-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="card-link">View category →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="band">
          <div className="wrap band-grid reveal">
            <div>
              <p className="section-eyebrow" style={{ color: "#f0d08a" }}>
                Easy Ordering
              </p>
              <h2>Straight to your table.</h2>
              <p>
                No complicated apps or extra fees. Call directly to order takeout
                or delivery right from {BUSINESS.address}.
              </p>
            </div>
            <div className="band-stat">
              <strong>Takeout &amp; Delivery</strong>
              <p>Available via phone order.</p>
            </div>
            <div className="band-stat">
              <strong>Local Staple</strong>
              <p>Pizza, pasta, and Greek salads in Thompson.</p>
            </div>
          </div>
        </div>

        <section id="menu">
          <div className="wrap reveal">
            <div className="section-head">
              <div>
                <p className="section-eyebrow">Menu Preview</p>
                <h2>Our Menu</h2>
              </div>
              <p className="section-note">
                Full items and pricing coming soon. Call {BUSINESS.phone} to
                order today.
              </p>
            </div>

            <div className="tabs">
              {MENU_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`tab ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid menu-grid" key={activeTab}>
              {visibleCategories.map((name) => (
                <div className="menu-card" key={name}>
                  <div className="menu-head">
                    <h3>{name}</h3>
                    <span className="soon">Call for details</span>
                  </div>
                  <p>
                    {MENU_NOTES[name]} Call{" "}
                    <a href={BUSINESS.tel}>{BUSINESS.phone}</a> to place your
                    order.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visit">
          <div className="wrap reveal">
            <p className="section-eyebrow">Find Us</p>
            <h2 style={{ marginBottom: 24 }}>Location &amp; Hours</h2>
            <div className="visit-card">
              <div className="visit-row">
                <div>
                  <div className="info-label">Address</div>
                  <div className="info-val">{BUSINESS.address}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-copy"
                  onClick={() => copyText(BUSINESS.address, "Address")}
                >
                  Copy Address
                </button>
              </div>

              <div className="visit-row">
                <div>
                  <div className="info-label">Phone</div>
                  <div className="info-val">
                    <a href={BUSINESS.tel}>{BUSINESS.phone}</a>
                  </div>
                </div>
                <div className="row-actions">
                  <button
                    type="button"
                    className="btn btn-copy"
                    onClick={() => copyText(BUSINESS.phone, "Phone number")}
                  >
                    Copy
                  </button>
                  <a className="btn btn-gold" href={BUSINESS.tel}>
                    Call Now
                  </a>
                </div>
              </div>

              <div>
                <div className="info-label">Hours</div>
                <div className="info-val">{BUSINESS.hours}</div>
              </div>

              <p className="service-note">
                Takeout &amp; delivery available via phone order.
              </p>

              <a
                className="btn btn-olive"
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>
          {BUSINESS.name} • {BUSINESS.address}
        </p>
      </footer>

      <button
        type="button"
        className={`to-top ${scrolled ? "show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>

      <div className={`toast ${toast ? "show" : ""}`} role="status">
        {toast}
      </div>

      <div className="call-bar">
        <a className="btn" href={BUSINESS.tel}>
          Call to Order · {BUSINESS.phone}
        </a>
      </div>
    </>
  );
}
