import "./Hero.css";

const TICKER = [
  "Cars",
  "Bikes",
  "Phones",
  "Computers",
  "Performance",
  "Precision",
  "Excellence",
  "Innovation",
  "Speed",
  "Power",
  "Design",
  "Technology",
];

export default function Hero({ totalItems, totalCategories }) {
  return (
    <header className="hero">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__orb hero__orb--4" />
        <div className="hero__grid" />
        <div className="hero__vignette" />
      </div>

      {/* Status bar */}
      <div className="hero__topbar">
        <div className="hero__topbar-inner">
          <div className="hero__topbar-left">
            <span className="hero__live-dot" />
            <span>Premium Catalog — 2025 Edition</span>
          </div>
          <div className="hero__topbar-right">
            <span>{totalCategories} Categories</span>
            <span className="hero__topbar-sep">·</span>
            <span>{totalItems} Items</span>
            <span className="hero__topbar-sep">·</span>
            <span>Curated Collection</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="hero__content">
        <div className="hero__eyebrow">
          <span className="hero__eyebrow-line" />
          <span>World-Class Collection</span>
          <span className="hero__eyebrow-line" />
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">Discover</span>
          <span className="hero__title-line hero__title-line--ghost">
            Premium
          </span>
          <span className="hero__title-line hero__title-line--accent">
            Catalog
          </span>
        </h1>

        <div className="hero__sub">
          <span className="hero__sub-line" />
          <p className="hero__sub-text">
            The definitive collection of world-class vehicles, flagship devices,
            and pro computing systems — all in one place.
          </p>
          <span className="hero__sub-line" />
        </div>

        <div className="hero__stats">
          {[
            { num: totalItems, label: "Total Items" },
            { num: totalCategories, label: "Categories" },
            { num: "2025", label: "Edition" },
            { num: "100%", label: "Curated" },
          ].map((s, i) => (
            <div key={i} className="hero__stat">
              <span className="hero__stat-num">{s.num}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="hero__scroll">
          <span className="hero__scroll-label">Scroll to explore</span>
          <div className="hero__scroll-track">
            <div className="hero__scroll-bar" />
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="hero__ticker">
        <div className="hero__ticker-track">
          {[...TICKER, ...TICKER].map((item, i) => (
            <span key={i} className="hero__ticker-item">
              <span className="hero__ticker-dot">◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
