"use client";

import { useState } from "react";
import { experience } from "@/lib/portfolio-data";
import { ExperienceLog } from "@/components/ExperienceLog";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

export function ExperienceSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="experience" className="sheet-section">
      <div className="band-head band-head--first">
        <div className="band-head__left">
          <h1>Experience &amp; Research</h1>
          <span className="band-head__num">{experience.length} ROLES</span>
        </div>
        <span className="eyebrow">2024 — Present</span>
      </div>

      <div className="band-body">
        <ExperienceTimeline items={experience} active={active} onActive={setActive} />
        <ExperienceLog items={experience} active={active} onActive={setActive} />
      </div>
    </section>
  );
}
