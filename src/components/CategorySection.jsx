import { useRef } from "react";
import ItemCard from "./ItemCard";
import { categoryConfig } from "../data/catalog";
import "./CategorySection.css";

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

export default function CategorySection({ category, items, onItemClick }) {
  const scrollRef = useRef(null);
  const config = categoryConfig[category] || {
    accent: "#F5A623",
    tagline: "",
    number: "01",
  };

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;

    const scrollAmount = 360;
    const maxScroll = el.scrollWidth - el.clientWidth;

    const isAtEnd = el.scrollLeft >= maxScroll - 5;
    const isAtStart = el.scrollLeft <= 5;

    if (dir === 1 && isAtEnd) {
      // wrap to start
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && isAtStart) {
      // wrap to end
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="cat-section" style={{ "--cat-accent": config.accent }}>
      <div className="cat-section__header">
        <div className="cat-section__left">
          <span className="cat-section__number">{config.number}</span>
          <div className="cat-section__icon-wrap">
            {CategoryIcons[category]}
          </div>
          <div className="cat-section__title-group">
            <h2 className="cat-section__title">{category}</h2>
            <p className="cat-section__tagline">{config.tagline}</p>
          </div>
          <span className="cat-section__count">{items.length} items</span>
        </div>

        <div className="cat-section__right">
          <button
            className="cat-section__btn"
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
          >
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
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="cat-section__btn"
            onClick={() => scroll(1)}
            aria-label="Scroll right"
          >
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
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="cat-section__rule">
        <div className="cat-section__rule-line" />
        <span className="cat-section__rule-label">{category}</span>
      </div>

      <div className="cat-section__scroll-container" ref={scrollRef}>
        {items.map((item, i) => (
          <div className="cat-section__card-wrapper" key={item.itemname}>
            <ItemCard item={item} onClick={onItemClick} index={i} />
          </div>
        ))}
        <div className="cat-section__scroll-end" />
      </div>
    </section>
  );
}
