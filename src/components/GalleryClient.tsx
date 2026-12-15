"use client";

import { useState } from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/pages";

export function GalleryClient() {
  const [category, setCategory] = useState<GalleryCategory>("All photographs");
  const [cursor, setCursor] = useState(0);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  const visible =
    category === "All photographs"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === category);

  const activePhoto = visible[cursor] ?? visible[0];

  const handleCategory = (cat: GalleryCategory) => {
    setCategory(cat);
    setCursor(0);
  };

  return (
    <>
      <section className="band band--graphite">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
            marginBottom: 32,
          }}
        >
          <div
            role="tablist"
            aria-label="Albums"
            style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const selected = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="cursor-target"
                  data-cursor-label="Album"
                  onClick={() => handleCategory(cat)}
                  style={{
                    padding: "10px 18px",
                    border: `1px solid ${selected ? "var(--fire)" : "var(--line)"}`,
                    background: selected
                      ? "rgba(255, 90, 28, 0.14)"
                      : "transparent",
                    fontFamily: "var(--font-secondary), Rajdhani, sans-serif",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: selected ? "var(--bone)" : "var(--muted)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span
            className="font-tech"
            style={{
              fontSize: 13,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--fire)",
            }}
          >
            Photo {cursor + 1} of {visible.length}
          </span>
        </div>

        {/* Featured Carousel Stage */}
        {activePhoto && (
          <div
            style={{
              border: "1px solid var(--line)",
              background: "var(--ink)",
              marginBottom: 40,
            }}
          >
            <div
              style={{
                height: "clamp(280px, 52vh, 560px)",
                background: "#08090b",
                overflow: "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "18px 24px",
                borderTop: "1px solid var(--line)",
              }}
            >
              <p style={{ margin: 0, fontSize: 16, color: "var(--bone)" }}>
                {activePhoto.caption}
              </p>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  className="btn-outline cursor-target"
                  style={{ padding: "8px 16px" }}
                  data-cursor-label="Prev"
                  onClick={() =>
                    setCursor((c) => (c - 1 + visible.length) % visible.length)
                  }
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="btn-outline cursor-target"
                  style={{ padding: "8px 16px" }}
                  data-cursor-label="Next"
                  onClick={() => setCursor((c) => (c + 1) % visible.length)}
                >
                  Next →
                </button>
                <button
                  type="button"
                  className="btn-primary cursor-target"
                  style={{ padding: "8px 16px" }}
                  data-cursor-label="Expand"
                  onClick={() => setLightbox(activePhoto)}
                >
                  Lightbox ↗
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Archive Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 18,
          }}
        >
          {visible.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className="cursor-target"
              data-cursor-label={`#${String(photo.id).padStart(2, "0")}`}
              onClick={() => {
                setCursor(idx);
                setLightbox(photo);
              }}
              style={{
                textAlign: "left",
                border: `1px solid ${
                  idx === cursor ? "var(--fire)" : "var(--line)"
                }`,
                background: "var(--ink)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  aspectRatio: "16 / 10",
                  width: "100%",
                  overflow: "hidden",
                  background: "#0d0f12",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
              <div style={{ padding: "14px 16px", borderTop: "1px solid var(--line)" }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    lineHeight: 1.45,
                    color: "#d4d0c8",
                  }}
                >
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Dialog */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "rgba(8, 9, 11, 0.9)",
            backdropFilter: "blur(12px)",
            display: "grid",
            placeItems: "center",
            padding: 24,
          }}
          onClick={() => setLightbox(null)}
        >
          <div
            style={{
              width: "min(960px, 100%)",
              border: "1px solid var(--fire)",
              background: "var(--ink)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ height: "clamp(300px, 65vh, 640px)", background: "#08090b" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "16px 24px",
                borderTop: "1px solid var(--line)",
              }}
            >
              <span style={{ fontSize: 15 }}>{lightbox.caption}</span>
              <button
                type="button"
                className="btn-outline"
                style={{ padding: "8px 16px" }}
                onClick={() => setLightbox(null)}
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
