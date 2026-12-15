"use client";

import Link from "next/link";
import { useState } from "react";
import { NEWS_DATA, type NewsArticle } from "@/data/pages";

export function NewsroomClient() {
  const [filter, setFilter] = useState<string>("All publications");
  const [clipping, setClipping] = useState<NewsArticle | null>(null);

  const cover =
    NEWS_DATA.articles.find((a) => a.isCover) ?? NEWS_DATA.articles[0];

  const filtered =
    filter === "All publications"
      ? NEWS_DATA.articles
      : NEWS_DATA.articles.filter((a) => a.publication === filter);

  const monthOrder = ["March 2026", "February 2026", "December 2025"];
  const grouped = monthOrder
    .map((month) => ({
      month,
      items: filtered.filter((a) => a.monthGroup === month),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      {/* Counters & Cover Story */}
      <section className="band band--light" data-header-theme="light">
        <dl className="stats" style={{ borderTop: 0 }}>
          {NEWS_DATA.counters.map((c) => (
            <div key={c.label} className="stat">
              <dt className="sr-only">{c.label}</dt>
              <dd className="stat__value">{c.value}</dd>
              <p className="stat__label">{c.label}</p>
            </div>
          ))}
        </dl>

        {/* Cover Story */}
        <div
          className="split"
          style={{
            marginTop: 48,
            padding: "clamp(24px, 4vw, 48px)",
            border: "1px solid var(--rule)",
            background: "#fff8f3",
            alignItems: "center",
          }}
        >
          <div>
            <p className="eyebrow">Latest coverage · Cover Story</p>
            <p
              className="font-tech"
              style={{
                fontSize: 13,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#555962",
                margin: "0 0 12px",
              }}
            >
              {cover.publication} · {cover.date}
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(22px, 2.6vw, 34px)",
                fontWeight: 800,
                lineHeight: 1.15,
                margin: "0 0 16px",
              }}
            >
              <Link href={`/news/${cover.slug}/`}>{cover.title}</Link>
            </h2>
            <p
              style={{
                fontSize: 16,
                lineHeight: 1.65,
                maxWidth: 740,
                margin: "0 0 24px",
              }}
            >
              {cover.summary}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button
                type="button"
                className="btn-primary cursor-target"
                data-cursor-label="Clipping"
                onClick={() => setClipping(cover)}
              >
                Read the clipping
              </button>
              <Link
                href={`/news/${cover.slug}/`}
                className="link-arrow cursor-target"
                data-cursor-label="Story"
              >
                Story page ↗
              </Link>
              {cover.externalUrl && (
                <a
                  href={cover.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow cursor-target"
                  data-cursor-label="IDRW"
                >
                  Read the original on {cover.publication} ↗
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setClipping(cover)}
            className="cursor-target"
            data-cursor-label="Zoom"
            aria-label={`Read clipping: ${cover.title}`}
            style={{
              border: "1px solid var(--rule)",
              background: "#ffffff",
              padding: 8,
              width: "100%",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.clipImage}
              alt={cover.title}
              style={{
                width: "100%",
                height: "auto",
                maxHeight: 340,
                objectFit: "cover",
                objectPosition: "top center",
              }}
            />
          </button>
        </div>
      </section>

      {/* Press Log */}
      <section className="band">
        <p className="eyebrow">Archive</p>
        <h2 className="band__heading">The press log.</h2>
        <p className="section-description">
          Every story, newest first. Open a clipping to read it in full, or go
          to where it was first published.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            marginTop: 28,
          }}
          role="group"
          aria-label="Filter press coverage by publication"
        >
          {NEWS_DATA.publications.map((pub) => {
            const count =
              pub === "All publications"
                ? NEWS_DATA.articles.length
                : NEWS_DATA.articles.filter((a) => a.publication === pub)
                    .length;
            const active = filter === pub;
            return (
              <button
                key={pub}
                type="button"
                aria-pressed={active}
                className="cursor-target"
                data-cursor-label={String(count)}
                onClick={() => setFilter(pub)}
                style={{
                  padding: "10px 18px",
                  border: `1px solid ${active ? "var(--fire)" : "var(--line)"}`,
                  background: active
                    ? "rgba(255, 90, 28, 0.14)"
                    : "transparent",
                  fontFamily: "var(--font-secondary), Rajdhani, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: active ? "var(--bone)" : "var(--muted)",
                }}
              >
                {pub} ({count})
              </button>
            );
          })}
        </div>

        <div className="press-log">
          {grouped.map((group) => (
            <div key={group.month} className="press-month">
              <div className="press-month__label">{group.month}</div>
              <div>
                {group.items.map((article) => (
                  <article key={article.slug} className="log-entry">
                    <span
                      className="font-tech"
                      style={{
                        fontSize: 13,
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "var(--fire)",
                      }}
                    >
                      {article.shortDate}
                    </span>

                    <div>
                      <div
                        className="font-tech"
                        style={{
                          fontSize: 12,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "var(--muted)",
                          marginBottom: 6,
                        }}
                      >
                        {article.publication}
                      </div>
                      <h3 style={{ margin: "0 0 12px" }}>
                        <Link
                          href={`/news/${article.slug}/`}
                          className="font-display"
                          style={{
                            fontSize: "clamp(16px, 1.5vw, 20px)",
                            fontWeight: 700,
                            lineHeight: 1.3,
                          }}
                        >
                          {article.title}
                        </Link>
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 16,
                          alignItems: "center",
                        }}
                      >
                        <Link
                          href={`/news/${article.slug}/`}
                          className="font-tech"
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            color: "var(--bone)",
                          }}
                        >
                          Story page →
                        </Link>
                        {article.externalUrl && (
                          <a
                            href={article.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-tech"
                            style={{
                              fontSize: 12,
                              fontWeight: 700,
                              letterSpacing: "0.18em",
                              textTransform: "uppercase",
                              color: "var(--fire)",
                            }}
                          >
                            Read the original on {article.publication} ↗
                          </a>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="cursor-target"
                      data-cursor-label="Clipping"
                      aria-label={`Read clipping: ${article.title}`}
                      onClick={() => setClipping(article)}
                      style={{
                        width: "clamp(110px, 11vw, 168px)",
                        height: 92,
                        border: "1px solid var(--line)",
                        overflow: "hidden",
                        background: "#12141a",
                        padding: 0,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.clipImage}
                        alt=""
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "top center",
                        }}
                      />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Milestones and Recognition */}
      <section className="band band--light" data-header-theme="light">
        <p className="eyebrow">Track Record</p>
        <h2 className="band__heading">Milestones and recognition.</h2>

        <div
          className="tiles"
          style={{ "--cols": 3 } as React.CSSProperties}
          data-reveal=""
        >
          {NEWS_DATA.milestones.map((m, i) => (
            <div key={m} className="tile">
              <div className="tile__bar" />
              <p className="eyebrow" style={{ marginBottom: 6 }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <p style={{ fontSize: 15, fontWeight: 600, opacity: 0.92 }}>{m}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clipping Modal */}
      {clipping && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={clipping.title}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "rgba(8, 9, 11, 0.88)",
            backdropFilter: "blur(10px)",
            display: "grid",
            placeItems: "center",
            padding: 24,
            overflowY: "auto",
          }}
          onClick={() => setClipping(null)}
        >
          <div
            style={{
              width: "min(820px, 100%)",
              background: "var(--graphite)",
              border: "1px solid var(--fire)",
              padding: "clamp(20px, 3.5vw, 40px)",
              position: "relative",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setClipping(null)}
              style={{
                position: "sticky",
                top: 0,
                float: "right",
                border: "1px solid var(--tick)",
                background: "var(--ink)",
                padding: "6px 12px",
                fontFamily: "var(--font-secondary), Rajdhani, sans-serif",
                fontSize: 12,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              Close ✕
            </button>

            <p className="eyebrow">
              {clipping.publication} · {clipping.date}
            </p>
            <h3
              className="font-display"
              style={{ fontSize: 22, fontWeight: 700, margin: "0 0 18px" }}
            >
              {clipping.title}
            </h3>

            <div
              style={{
                marginBottom: 20,
                border: "1px solid var(--line)",
                background: "#fff",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={clipping.clipImage}
                alt={clipping.title}
                style={{ width: "100%", height: "auto" }}
              />
            </div>

            {clipping.body.map((para) => (
              <p
                key={para}
                style={{ fontSize: 15, lineHeight: 1.7, color: "#d4d0c8" }}
              >
                {para}
              </p>
            ))}

            <div
              style={{
                marginTop: 24,
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <Link
                href={`/news/${clipping.slug}/`}
                className="btn-primary"
                onClick={() => setClipping(null)}
              >
                Open full story page ↗
              </Link>
              {clipping.externalUrl && (
                <a
                  href={clipping.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Read original on {clipping.publication} ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
