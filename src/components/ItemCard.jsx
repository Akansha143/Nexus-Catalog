import { useState } from "react";
import { categoryConfig } from "../data/catalog";
import "./ItemCard.css";

export default function ItemCard({ item, onClick, index }) {
  const [imgError, setImgError] = useState(false);
  const config = categoryConfig[item.category] || {
    accent: "#F5A623",
    emoji: "📦",
  };
  const firstProp = item.itemprops[0];
  const secondProp = item.itemprops[1];

  return (
    <article
      className="item-card"
      onClick={() => onClick(item)}
      style={{ "--accent": config.accent, animationDelay: `${index * 50}ms` }}
    >
      {/* Watermark index */}
      <span className="item-card__index">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Image */}
      <div className="item-card__image-wrap">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.itemname}
            className="item-card__image"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="item-card__image-fallback">{config.emoji}</div>
        )}
        <div className="item-card__image-overlay" />
        {/* <div className="item-card__cat-pill">{item.category}</div> */}
      </div>

      {/* Body */}
      <div className="item-card__body">
        <h3 className="item-card__name">{item.itemname}</h3>

        <div className="item-card__specs">
          {firstProp && (
            <div className="item-card__spec">
              <span className="item-card__spec-label">{firstProp.label}</span>
              <span className="item-card__spec-value">{firstProp.value}</span>
            </div>
          )}
          {secondProp && (
            <div className="item-card__spec">
              <span className="item-card__spec-label">{secondProp.label}</span>
              <span className="item-card__spec-value">{secondProp.value}</span>
            </div>
          )}
        </div>

        <div className="item-card__cta">
          <span className="item-card__cta-text">View Details</span>
          <div className="item-card__cta-arrow">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      <div className="item-card__accent-bar" />
    </article>
  );
}
