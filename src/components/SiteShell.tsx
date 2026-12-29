"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { personSchema } from "@/lib/portfolio-data";
import { AlpineBackdrop } from "@/components/portfolio/AlpineBackdrop";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isCobaltNative = pathname === "/" || pathname.startsWith("/notes");

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  if (isCobaltNative) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <AlpineBackdrop />
      <div className="page-shell">
        <Header />
        <main className="site-main-subpage">
          <div className="wrap">{children}</div>
        </main>
        <Footer />
      </div>
    </>
  );
}
