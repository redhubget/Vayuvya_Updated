import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "From the workshop and the stage: Vayuvya Defence’s engines, team and events.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Visual Log · 37 Plates</p>
        <h1>Gallery.</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">
          From the workshop and the stage: Vayuvya Defence’s engines, team and
          events.
        </p>
      </section>

      <GalleryClient />
    </>
  );
}
