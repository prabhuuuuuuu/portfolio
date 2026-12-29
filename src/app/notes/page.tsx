import { Suspense } from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/portfolio-data";
import { CobaltNotesPage } from "@/components/cobalt/CobaltNotesPage";

export const metadata: Metadata = pageMetadata(
  "Research Notes & Full PDFs",
  "Full multi-page annotated robotics PDFs, Sentrix research breakdowns, and handwritten Samsung Notes by Pranav Prashant Shewale.",
  "/notes",
);

export default function NotesPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100svh",
            background: "#fefefe",
            color: "#231ccb",
            display: "grid",
            placeItems: "center",
            fontFamily: "Georgia, serif",
          }}
        >
          loading research archive…
        </div>
      }
    >
      <CobaltNotesPage />
    </Suspense>
  );
}
