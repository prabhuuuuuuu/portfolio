"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TactileContourCanvas, type ContactPoint } from "./TactileContourCanvas";
import { EASE_OUT_EXPO } from "@/lib/motion";

function CornerCross({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function PortraitStage() {
  const [contact, setContact] = useState<ContactPoint>({ active: false, nx: 0, ny: 0 });

  return (
    <motion.div
      className="portrait-stage"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.12 }}
    >
      <TactileContourCanvas onContactChange={setContact} />

      <CornerCross className="portrait-stage__corner portrait-stage__corner--tr" />

      <div className="portrait-stage__badge">
        <span className="status-pill__dot" aria-hidden />
        <span>
          {contact.active
            ? `tactile · ${contact.nx.toFixed(2)}, ${contact.ny.toFixed(2)}`
            : "Chennai, IN"}
        </span>
      </div>

      <div className="portrait-stage__artwork">
        <Image
          src="/images/hero.png"
          alt="Hand-drawn line-art portrait of Pranav Shewale"
          width={540}
          height={540}
          className="portrait-stage__img"
          priority
        />
      </div>

      <div className="portrait-stage__caption" aria-hidden>
        <span>{contact.active ? "pressure active" : "hover field to press"}</span>
      </div>
    </motion.div>
  );
}
