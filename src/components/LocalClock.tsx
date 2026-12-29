"use client";

import { useEffect, useState } from "react";

export function LocalClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
      } catch {
        return "";
      }
    };

    const tick = () => setTime(format());
    const id = window.setInterval(tick, 30_000);
    const raf = window.requestAnimationFrame(tick);
    return () => {
      window.clearInterval(id);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  if (!time) {
    return <span>Chennai, India · © 2026 Pranav Shewale</span>;
  }

  return (
    <span>
      It&apos;s {time} where I am, in Chennai · © 2026 Pranav Shewale
    </span>
  );
}
