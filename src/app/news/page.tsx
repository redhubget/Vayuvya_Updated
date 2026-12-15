import type { Metadata } from "next";
import { NewsroomClient } from "@/components/NewsroomClient";

export const metadata: Metadata = {
  title: "Newsroom",
  description:
    "Vayuvya Defence in the press: engines, partnerships and milestones in indigenous aerospace propulsion.",
};

export default function NewsPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">Press &amp; Milestones</p>
        <h1>Newsroom.</h1>
        <div className="page-hero__rule" />
        <p className="page-hero__lead">
          Vayuvya Defence in the press: engines, partnerships and milestones in
          indigenous aerospace propulsion.
        </p>
      </section>

      <NewsroomClient />
    </>
  );
}
