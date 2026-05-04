import { useMemo } from "react";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import { catalogData, getCategories, categoryConfig } from "../data/catalog";
import "./HomePage.css";

const CategoryIcons = {
  Cars: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width="28"
      height="28"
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
      width="28"
      height="28"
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
      width="28"
      height="28"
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
      width="28"
      height="28"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 8h.01M10 8h4" />
    </svg>
  ),
};

export default function HomePage({ onItemClick }) {
  const categories = useMemo(() => getCategories(), []);

  return (
    <main className="home-page">
      <Hero
        totalItems={catalogData.length}
        totalCategories={Object.keys(categories).length}
      />

      {/* Category overview grid */}
      <section className="home-page__overview">
        <div className="home-page__overview-inner">
          <div className="home-page__overview-header">
            <div className="home-page__overview-label">
              <span className="home-page__overview-line" />
              <span className="home-page__overview-text">
                Browse by Category
              </span>
            </div>
            <h2 className="home-page__overview-title">Collections</h2>
          </div>

          <div className="home-page__cat-grid">
            {Object.entries(categories).map(([cat, items]) => {
              const cfg = categoryConfig[cat] || {
                accent: "#F5A623",
                tagline: "",
                number: "01",
                stat: "",
              };
              return (
                <div
                  key={cat}
                  className="home-page__cat-card"
                  style={{ "--cat-accent": cfg.accent }}
                  onClick={() => {
                    const el = document.getElementById(`cat-${cat}`);
                    if (el)
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <span className="home-page__cat-num">{cfg.number}</span>

                  <div className="home-page__cat-card-top">
                    <div className="home-page__cat-icon">
                      {CategoryIcons[cat]}
                    </div>
                    <div className="home-page__cat-arrow">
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
                        <path d="M7 17l10-10M17 17V7H7" />
                      </svg>
                    </div>
                  </div>

                  <div className="home-page__cat-card-body">
                    <h3 className="home-page__cat-name">{cat}</h3>
                    <p className="home-page__cat-tagline">{cfg.tagline}</p>
                  </div>

                  <div className="home-page__cat-card-footer">
                    <span className="home-page__cat-count">
                      {items.length} items
                    </span>
                    <span className="home-page__cat-stat">{cfg.stat}</span>
                  </div>

                  <div className="home-page__cat-bar" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog sections */}
      <div className="home-page__catalog">
        {Object.entries(categories).map(([category, items]) => (
          <div id={`cat-${category}`} key={category}>
            <CategorySection
              category={category}
              items={items}
              onItemClick={onItemClick}
            />
          </div>
        ))}
      </div>

      <footer className="home-page__footer">
        <div className="home-page__footer-inner">
          <div className="home-page__footer-brand">
            <span className="home-page__footer-logo">NEXUS</span>
            <span className="home-page__footer-sep">·</span>
            <span className="home-page__footer-sub">Catalog</span>
          </div>
          <span className="home-page__footer-copy">
            Premium Collection — 2025 Edition
          </span>
        </div>
      </footer>
    </main>
  );
}
