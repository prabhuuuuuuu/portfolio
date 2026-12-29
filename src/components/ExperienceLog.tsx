"use client";

import { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Experience } from "@/lib/portfolio-data";
import { durationMonths, formatDuration, nowMonth } from "@/lib/experience-dates";

type Props = {
  items: Experience[];
  active: number | null;
  onActive: (index: number | null) => void;
};

export function ExperienceLog({ items, active, onActive }: Props) {
  const durations = useMemo(() => {
    const now = nowMonth();
    return items.map((i) => durationMonths(i, now));
  }, [items]);

  return (
    <div className="xp-list">
      {items.map((item, i) => {
        const current = !item.end;
        const isActive = active === i;

        return (
          <article
            key={item.company}
            className="xp-row"
            style={
              isActive
                ? {
                    background: "var(--surface-band)",
                    borderRadius: 8,
                    paddingInline: 12,
                    marginInline: -12,
                  }
                : undefined
            }
            onMouseEnter={() => onActive(i)}
            onMouseLeave={() => onActive(null)}
          >
            <div className="xp-row__left">
              <span className="xp-row__dates">
                {current && <span className="live-dot" aria-hidden />}
                {item.dates}
              </span>
              <span className="xp-row__dur">{formatDuration(durations[i])}</span>
            </div>

            <div>
              <div className="xp-row__top">
                <h2 className="xp-row__role">
                  {item.role} · <span className="xp-row__company">{item.company}</span>
                </h2>
                <span className="xp-row__metric">{item.metric}</span>
              </div>

              <ul className="xp-row__bullets">
                {item.bullets.map((bullet, b) => (
                  <li key={b}>{bullet}</li>
                ))}
              </ul>

              <div className="xp-row__foot">
                <span>{item.tags.join(" | ")}</span>
                {(item.siteHref || item.paperHref) && (
                  <div className="xp-row__links">
                    {item.siteHref && (
                      <a href={item.siteHref} target="_blank" rel="noreferrer">
                        <span>{item.siteLabel ?? "Website"}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                    {item.paperHref && (
                      <a href={item.paperHref} target="_blank" rel="noreferrer">
                        <span>{item.paperLabel ?? "Paper"}</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
