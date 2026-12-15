import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS_DATA } from "@/data/pages";

export function generateStaticParams() {
  return NEWS_DATA.articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_DATA.articles.find((a) => a.slug === slug);
  if (!article) return { title: "Newsroom" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = NEWS_DATA.articles.findIndex((a) => a.slug === slug);
  if (index < 0) notFound();

  const article = NEWS_DATA.articles[index];
  const prev = NEWS_DATA.articles[index - 1];
  const next = NEWS_DATA.articles[index + 1];

  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">
          {article.publication} · {article.date}
        </p>
        <h1 style={{ fontSize: "clamp(30px, 4.6vw, 68px)", maxWidth: "20ch" }}>
          {article.title}
        </h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">{article.summary}</p>
      </section>

      <section className="band band--light" data-header-theme="light">
        <div className="split">
          <div>
            <p className="eyebrow">Press Dispatch</p>
            <p
              className="font-tech"
              style={{
                fontSize: 13,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#555962",
                marginBottom: 20,
              }}
            >
              Published {article.date} · {article.publication}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
              {article.externalUrl && (
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary cursor-target"
                >
                  Read original on {article.publication} ↗
                </a>
              )}
              <Link href="/news/" className="link-arrow cursor-target">
                ← Back to Newsroom
              </Link>
            </div>
          </div>

          <div className="split__body">
            <div
              style={{
                marginBottom: 28,
                border: "1px solid var(--rule)",
                background: "#ffffff",
                padding: 8,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={article.clipImage}
                alt={article.title}
                style={{ width: "100%", height: "auto" }}
              />
            </div>

            {article.body.map((p) => (
              <p key={p}>{p}</p>
            ))}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 16,
                marginTop: 40,
                paddingTop: 24,
                borderTop: "1px solid var(--rule)",
              }}
            >
              {prev ? (
                <Link href={`/news/${prev.slug}/`} className="link-arrow">
                  ← Newer: {prev.shortDate}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={`/news/${next.slug}/`} className="link-arrow">
                  Older: {next.shortDate} →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
