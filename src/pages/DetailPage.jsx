import { useState, useEffect } from "react";
import { categoryConfig } from "../data/catalog";
import "./DetailPage.css";

const CategoryIcons = {
  Cars: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 17H3a2 2 0 0 1-2-2v-4l3-5h12l3 5v4a2 2 0 0 1-2 2h-2" />
      <circle cx="7.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="17.5" r="2.5" />
      <path d="M5 9h14" />
    </svg>
  ),
  Bikes: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="18.5" cy="17.5" r="3.5" />
      <path d="M15 6h-5l-1 4 4 3H8" />
      <path d="M15 6l3 5.5" />
      <path d="M8 10H5.5" />
      <circle cx="15" cy="5" r="1" />
    </svg>
  ),
  Phones: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M12 18h.01" />
      <path d="M9 6h6" />
    </svg>
  ),
  Computers: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 8h.01M10 8h4" />
    </svg>
  ),
};

export default function DetailPage({ item, onBack }) {
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const config = categoryConfig[item.category] || {
    accent: "#F5A623",
    gradient: "none",
    tagline: "",
  };

  const CategoryIcon = CategoryIcons[item.category] || null;

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 40);
    return () => clearTimeout(t);
  }, []);

  // Back: go home and scroll to the category section this item belongs to
  const handleBack = () => {
    onBack(item.category);
  };

  return (
    <main className={`detail-page ${loaded ? "detail-page--loaded" : ""}`}>
      <div
        className="detail-page__bg"
        style={{
          "--cat-gradient": config.gradient,
          "--cat-accent": config.accent,
        }}
      />

      <div className="detail-page__inner">
        {/* Breadcrumb nav */}
        <nav className="detail-page__breadcrumb">
          <button className="detail-page__back-btn" onClick={handleBack}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Catalog
          </button>
          <span className="detail-page__breadcrumb-sep">›</span>
          <span
            className="detail-page__breadcrumb-cat"
            style={{ color: config.accent }}
          >
            <span
              className="detail-page__breadcrumb-icon"
              style={{ color: config.accent }}
            >
              {CategoryIcon}
            </span>
            {item.category}
          </span>
          <span className="detail-page__breadcrumb-sep">›</span>
          <span className="detail-page__breadcrumb-name">{item.itemname}</span>
        </nav>

        <div className="detail-page__layout">
          {/* Image column */}
          <div className="detail-page__image-col">
            <div
              className="detail-page__image-frame"
              style={{ "--cat-accent": config.accent }}
            >
              <div
                className="detail-page__image-glow"
                style={{ background: config.accent }}
              />
              {!imgError ? (
                <img
                  src={item.image}
                  alt={item.itemname}
                  className="detail-page__image"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div
                  className="detail-page__image-fallback"
                  style={{ color: config.accent }}
                >
                  <span className="detail-page__fallback-icon">
                    {CategoryIcon}
                  </span>
                </div>
              )}
              <div className="detail-page__corner detail-page__corner--tl" />
              <div className="detail-page__corner detail-page__corner--br" />
            </div>

            {/* Category strip */}
            <div
              className="detail-page__category-strip"
              style={{ "--cat-accent": config.accent }}
            >
              <span
                className="detail-page__category-icon"
                style={{ color: config.accent }}
              >
                {CategoryIcon}
              </span>
              <div>
                <p className="detail-page__category-label">Category</p>
                <p className="detail-page__category-name">{item.category}</p>
              </div>
              <span className="detail-page__category-tagline">
                {config.tagline}
              </span>
            </div>
          </div>

          {/* Info column */}
          <div className="detail-page__info-col">
            <span
              className="detail-page__category-tag"
              style={{
                color: config.accent,
                borderColor: config.accent + "44",
                background: config.accent + "11",
              }}
            >
              <span
                className="detail-page__tag-icon"
                style={{ color: config.accent }}
              >
                {CategoryIcon}
              </span>
              {item.category}
            </span>

            <h1 className="detail-page__title">{item.itemname}</h1>

            <div
              className="detail-page__divider"
              style={{ background: config.accent }}
            />

            <p className="detail-page__props-heading">Specifications</p>
            <div className="detail-page__props-grid">
              {item.itemprops.map((prop, i) => (
                <div
                  className="detail-page__prop"
                  key={prop.label}
                  style={{
                    "--cat-accent": config.accent,
                    animationDelay: `${0.08 + i * 0.06}s`,
                  }}
                >
                  <span className="detail-page__prop-label">{prop.label}</span>
                  <span className="detail-page__prop-value">{prop.value}</span>
                </div>
              ))}
            </div>

            <div className="detail-page__stat-strip">
              <div className="detail-page__stat">
                <span className="detail-page__stat-num">
                  {item.itemprops.length}
                </span>
                <span className="detail-page__stat-label">Specs</span>
              </div>
              <div className="detail-page__stat-sep" />
              <div className="detail-page__stat">
                <span
                  className="detail-page__stat-num"
                  style={{ fontSize: "18px", letterSpacing: "0.02em" }}
                >
                  {item.category}
                </span>
                <span className="detail-page__stat-label">Category</span>
              </div>
              <div className="detail-page__stat-sep" />
              <div className="detail-page__stat">
                <span className="detail-page__stat-num">2025</span>
                <span className="detail-page__stat-label">Edition</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
