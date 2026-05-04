import { useState, useEffect } from "react";
import { categoryConfig } from "../data/catalog";
import "./Navbar.css";

export default function Navbar({ onBack, showBack, currentCategory }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const config = currentCategory ? categoryConfig[currentCategory] : null;

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        {/* Left */}
        <div className="navbar__left">
          {showBack && (
            <button className="navbar__back" onClick={onBack}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              Back
            </button>
          )}
        </div>

        {/* Center — Logo */}
        <div className="navbar__logo">
          {/* Hex icon with gradient stroke */}
          <div className="navbar__logo-icon">
            <svg
              viewBox="0 0 34 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="hexGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#F5A623" />
                  <stop offset="100%" stopColor="#FFD580" />
                </linearGradient>
              </defs>
              {/* Outer hex */}
              <polygon
                points="17,3 29,10 29,24 17,31 5,24 5,10"
                fill="none"
                stroke="url(#hexGrad)"
                strokeWidth="1.4"
              />
              {/* Inner hex fill */}
              <polygon
                points="17,9 23,12.5 23,19.5 17,23 11,19.5 11,12.5"
                fill="#F5A623"
                fillOpacity="0.12"
              />
              {/* Center dot */}
              <circle
                cx="17"
                cy="16"
                r="2.2"
                fill="#F5A623"
                fillOpacity="0.9"
              />
            </svg>
          </div>

          {/* NEXUS wordmark */}
          <span className="navbar__logo-wordmark">NEXUS</span>

          {/* Separator dot */}
          <span className="navbar__logo-dot" />

          {/* CATALOG sub */}
          <span className="navbar__logo-sub">Catalog</span>
        </div>

        {/* Right */}
        <div className="navbar__right">
          {config && currentCategory ? (
            <span
              className="navbar__category-badge"
              style={{
                color: config.accent,
                borderColor: config.accent + "44",
                background: config.accent + "11",
              }}
            >
              {currentCategory}
            </span>
          ) : (
            <div className="navbar__nav-links">
              {["Cars", "Bikes", "Phones", "Computers"].map((cat) => (
                <button
                  key={cat}
                  className="navbar__nav-link"
                  onClick={() => {
                    const el = document.getElementById(`cat-${cat}`);
                    if (el)
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
