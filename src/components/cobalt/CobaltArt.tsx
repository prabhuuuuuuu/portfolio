"use client";

import React from "react";

export type IconName =
  | "arrow"
  | "back"
  | "mail"
  | "x"
  | "xlogo"
  | "linkedin"
  | "github"
  | "globe"
  | "file"
  | "copy"
  | "check"
  | "star"
  | "cpu"
  | "book";

export function CobaltIcon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M6 18 L 18 6 M 9 6 H 18 V 15" />,
    back: <path d="M19 12 H 5 M 11 5 L 4.5 12 L 11 19" />,
    mail: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="1.5" />
        <path d="M3 6 L 12 13 L 21 6" />
      </>
    ),
    x: <path d="M5 5 L 19 19 M 19 5 L 5 19" />,
    xlogo: (
      <path
        fill="currentColor"
        stroke="none"
        d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3Z"
        transform="translate(1.5 1.5) scale(0.875)"
      />
    ),
    linkedin: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
        <path d="M7.5 10.5 V 17" />
        <circle cx="7.5" cy="7.2" r="0.6" fill="currentColor" />
        <path d="M11.5 17 V 10.5 M 11.5 13.4 C 11.5 11.4, 12.9 10.4, 14.4 10.4 C 15.9 10.4, 16.8 11.4, 16.8 13.2 V 17" />
      </>
    ),
    github: (
      <path d="M9 19.5 C 4.6 20.9, 4.6 17.2, 2.8 16.8 M 15 22 V 18.3 C 15.1 17.3, 14.7 16.4, 14.1 15.8 C 16.9 15.5, 19.9 14.4, 19.9 9.6 C 19.9 8.4, 19.4 7.2, 18.6 6.3 C 19 5.3, 19 4.1, 18.5 3 C 18.5 3, 17.4 2.7, 15 4.3 C 13 3.8, 11 3.8, 9 4.3 C 6.6 2.7, 5.5 3, 5.5 3 C 5 4.1, 5 5.3, 5.4 6.3 C 4.6 7.2, 4.1 8.4, 4.1 9.6 C 4.1 14.4, 7.1 15.5, 9.9 15.8 C 9.3 16.4, 8.9 17.3, 9 18.3 V 22" />
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4.2" ry="9" />
        <path d="M3.5 9.2 H 20.5 M 3.5 14.8 H 20.5" />
      </>
    ),
    file: (
      <>
        <path d="M6 3 H 14.5 L 18.5 7 V 21 H 6 Z" />
        <path d="M14 3 V 7.5 H 18.5 M 9 12 H 15 M 9 16 H 13.5" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="8" width="11" height="12" rx="2" />
        <path d="M15 8 V 5.5 A 1.5 1.5 0 0 0 13.5 4 H 5.5 A 1.5 1.5 0 0 0 4 5.5 V 14.5 A 1.5 1.5 0 0 0 5.5 16 H 9" />
      </>
    ),
    check: <path d="M5 12.5 L 10 17.5 L 19 7" />,
    star: (
      <path d="M12 2.8 L 14.7 8.8 L 21.2 9.4 L 16.3 13.7 L 17.8 20.2 L 12 16.8 L 6.2 20.2 L 7.7 13.7 L 2.8 9.4 L 9.3 8.8 Z" />
    ),
    cpu: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
        <path d="M9 2.5 V 6 M 15 2.5 V 6 M 9 18 V 21.5 M 15 18 V 21.5 M 2.5 9 H 6 M 2.5 15 H 6 M 18 9 H 21.5 M 18 15 H 21.5" />
      </>
    ),
    book: (
      <>
        <path d="M4 5.5 C 7 4.5, 10 5, 12 6.5 C 14 5, 17 4.5, 20 5.5 V 18.5 C 17 17.5, 14 18, 12 19.5 C 10 18, 7 17.5, 4 18.5 Z" />
        <path d="M12 6.5 V 19.5" />
      </>
    ),
  };

  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#rough-fine)"
    >
      {paths[name]}
    </svg>
  );
}

/** Mini etched robotic gripper-light icon shown next to "Pranav Shewale" in the sheet header */
export function MiniArmMark() {
  return (
    <svg
      className="sheet__arm-mark"
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
      stroke="#231ccb"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#rough-fine)"
    >
      {/* Wrist & forearm stub */}
      <path d="M52 54 L 38 36" strokeWidth="4" />
      <circle cx="38" cy="36" r="6" fill="#fefefe" />
      <circle cx="38" cy="36" r="2" fill="#231ccb" />
      {/* Gripper fingers holding the spotlight */}
      <path d="M33 31 L 24 20 L 17 22" />
      <path d="M35 39 L 21 38 L 15 33" />
      {/* Held spotlight cone */}
      <path
        d="M17 21 L 25 27 L 20 35 L 12 31 Z"
        fill="#231ccb"
        stroke="#231ccb"
      />
      {/* Light rays */}
      <path d="M10 20 L 4 16 M 8 27 L 2 27 M 10 34 L 5 39" strokeWidth="2.2" />
    </svg>
  );
}

/** Hand-etched cobalt spot illustrations for each sheet header */
export function SectionSpotArt({
  kind,
}: {
  kind: "socials" | "experience" | "projects" | "writings" | "recs";
}) {
  if (kind === "socials") {
    return (
      <svg className="sec-art" viewBox="0 0 320 210" aria-hidden="true">
        <g
          fill="none"
          stroke="#231ccb"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#rough-fine)"
        >
          {/* Hand-etched signal antenna + paper airplane + envelope */}
          <ellipse cx="160" cy="186" rx="112" ry="12" fill="#231ccb" opacity="0.16" stroke="none" filter="url(#stipple)" />
          <path d="M52 152 L 154 78 L 268 122 L 148 164 Z" fill="#fefefe" />
          <path d="M52 152 L 154 78 L 166 132 L 148 164" />
          <path d="M166 132 L 268 122" />
          <path d="M98 118 L 150 96 M 112 128 L 154 109" strokeWidth="1.8" opacity="0.65" />
          {/* Radio waves */}
          <path d="M174 56 C 188 46, 206 46, 220 56" />
          <path d="M162 40 C 184 24, 212 24, 234 40" strokeDasharray="5 5" />
          <circle cx="197" cy="68" r="5" fill="#231ccb" />
          <circle cx="72" cy="64" r="3" fill="#231ccb" />
          <path d="M254 54 v14 M247 61 h14" strokeWidth="2.2" />
        </g>
      </svg>
    );
  }

  if (kind === "experience") {
    return (
      <svg className="sec-art" viewBox="0 0 320 210" aria-hidden="true">
        <g
          fill="none"
          stroke="#231ccb"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#rough-fine)"
        >
          {/* Tactile robotic hand + sensor taxel grid */}
          <ellipse cx="165" cy="188" rx="108" ry="11" fill="#231ccb" opacity="0.18" stroke="none" filter="url(#stipple)" />
          {/* Wrist cuff */}
          <rect x="128" y="148" width="74" height="30" rx="8" fill="#fefefe" />
          <path d="M140 156 V 170 M 154 156 V 170 M 168 156 V 170 M 182 156 V 170" strokeWidth="1.8" />
          {/* Palm */}
          <path d="M122 148 L 116 96 C 116 86, 126 80, 142 80 H 190 C 204 80, 212 88, 212 100 L 204 148 Z" fill="#fefefe" />
          {/* Taxel matrix on palm */}
          <g fill="#231ccb" stroke="none">
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <circle key={`${r}-${c}`} cx={138 + c * 16} cy={98 + r * 12} r="2.2" />
              )),
            )}
          </g>
          {/* Articulated fingers */}
          <path d="M126 82 L 122 36 C 122 28, 134 28, 136 36 L 140 80" fill="#fefefe" />
          <path d="M150 80 L 152 24 C 152 16, 166 16, 166 24 L 166 80" fill="#fefefe" />
          <path d="M174 80 L 180 30 C 182 22, 194 24, 194 32 L 190 80" fill="#fefefe" />
          <path d="M198 84 L 214 48 C 218 40, 228 46, 224 54 L 210 94" fill="#fefefe" />
          {/* Thumb */}
          <path d="M118 124 L 84 102 C 76 96, 84 84, 94 88 L 120 104" fill="#fefefe" />
          {/* Joint creases */}
          <path d="M124 54 H 136 M 152 46 H 166 M 178 52 H 192 M 208 66 L 218 70" strokeWidth="1.8" />
          {/* Force ripples */}
          <path d="M62 74 C 66 64, 76 60, 86 62" strokeDasharray="4 4" />
          <path d="M236 36 C 246 42, 250 52, 246 64" strokeDasharray="4 4" />
        </g>
      </svg>
    );
  }

  if (kind === "projects") {
    return (
      <svg className="sec-art" viewBox="0 0 320 210" aria-hidden="true">
        <g
          fill="none"
          stroke="#231ccb"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#rough-fine)"
        >
          {/* Edge Jetson board + wrist camera + 6DoF kinematic schematic */}
          <ellipse cx="160" cy="186" rx="118" ry="12" fill="#231ccb" opacity="0.16" stroke="none" filter="url(#stipple)" />
          {/* PCB base */}
          <rect x="64" y="102" width="132" height="72" rx="10" fill="#fefefe" />
          <rect x="92" y="118" width="44" height="40" rx="4" fill="#231ccb" />
          <rect x="102" y="128" width="24" height="20" rx="2" fill="#fefefe" />
          {/* Heat sink fins */}
          <path d="M148 116 H 182 M 148 126 H 182 M 148 136 H 182 M 148 146 H 182 M 148 156 H 182" strokeWidth="2" />
          {/* GPIO pins */}
          <path d="M74 114 V 162 M 82 114 V 162" strokeDasharray="3 5" strokeWidth="3" />
          {/* Little articulated camera stalk */}
          <path d="M196 138 H 224 L 246 84 L 214 50" strokeWidth="3.5" />
          <circle cx="224" cy="138" r="7" fill="#fefefe" />
          <circle cx="246" cy="84" r="7" fill="#fefefe" />
          {/* Camera lens */}
          <rect x="178" y="34" width="42" height="30" rx="6" fill="#fefefe" />
          <circle cx="192" cy="49" r="9" fill="#231ccb" />
          <circle cx="190" cy="46" r="3" fill="#fefefe" stroke="none" />
          {/* Vision cone */}
          <path d="M174 44 L 116 26 M 174 54 L 112 72" strokeDasharray="5 5" strokeWidth="1.9" />
          {/* Bounding box target */}
          <rect x="74" y="30" width="34" height="34" rx="4" strokeDasharray="4 4" />
        </g>
      </svg>
    );
  }

  if (kind === "writings") {
    return (
      <svg className="sec-art" viewBox="0 0 320 210" aria-hidden="true">
        <g
          fill="none"
          stroke="#231ccb"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#rough-fine)"
        >
          {/* Open lab notebook with equations + stylus */}
          <ellipse cx="160" cy="186" rx="118" ry="12" fill="#231ccb" opacity="0.16" stroke="none" filter="url(#stipple)" />
          <path d="M52 54 C 86 42, 130 46, 158 64 C 186 46, 230 42, 264 54 V 166 C 230 154, 186 158, 158 176 C 130 158, 86 154, 52 166 Z" fill="#fefefe" />
          <path d="M158 64 V 176" />
          {/* Left page: ODE curve & notes */}
          <path d="M74 84 C 92 66, 114 102, 138 78" strokeWidth="2.2" />
          <path d="M74 110 H 136 M 74 126 H 124 M 74 142 H 132" strokeWidth="1.9" opacity="0.75" />
          {/* Right page: SO(3) matrix & diagram */}
          <path d="M180 80 H 242 M 180 96 H 228" strokeWidth="1.9" opacity="0.75" />
          <circle cx="208" cy="128" r="18" />
          <path d="M208 128 L 222 118 M 208 128 L 208 106" strokeWidth="2.2" />
          {/* Stylus pen resting diagonally */}
          <path d="M226 30 L 274 74 L 266 82 L 218 38 Z" fill="#231ccb" />
          <path d="M218 38 L 212 28 L 226 30" fill="#fefefe" />
        </g>
      </svg>
    );
  }

  // recs
  return (
    <svg className="sec-art" viewBox="0 0 320 210" aria-hidden="true">
      <g
        fill="none"
        stroke="#231ccb"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#rough-fine)"
      >
        {/* Stacked robotics monographs + coffee cup + calipers */}
        <ellipse cx="160" cy="186" rx="112" ry="12" fill="#231ccb" opacity="0.16" stroke="none" filter="url(#stipple)" />
        <rect x="62" y="142" width="154" height="30" rx="5" fill="#231ccb" />
        <path d="M74 157 H 196" stroke="#fefefe" strokeWidth="2" />
        <rect x="78" y="112" width="136" height="28" rx="5" fill="#fefefe" />
        <path d="M92 126 H 184" strokeWidth="2" />
        <rect x="92" y="84" width="114" height="26" rx="5" fill="#fefefe" />
        <path d="M104 97 H 186" strokeDasharray="6 4" strokeWidth="2" />
        {/* Mug on top */}
        <path d="M224 124 H 264 V 164 C 264 170, 258 174, 244 174 C 230 174, 224 170, 224 164 Z" fill="#fefefe" />
        <path d="M264 134 C 276 134, 276 156, 264 156" />
        <path d="M236 112 C 234 102, 244 98, 240 88 M 250 110 C 248 100, 258 96, 254 86" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** 6 bespoke cobalt-etching illustrations for the #journey stops */
export function JourneyStopArt({
  kind,
}: {
  kind: "karad" | "vit" | "iitmandi" | "edge" | "sentrix" | "mjak";
}) {
  return (
    <svg className="jr__art" viewBox="0 0 360 220" aria-hidden="true">
      <g
        fill="none"
        stroke="#231ccb"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#rough-fine)"
      >
        {kind === "karad" && (
          <>
            {/* Western Ghats hills, river confluence & schoolhouse */}
            <path d="M20 178 Q 90 112, 168 148 T 340 166" fill="#231ccb" opacity="0.14" stroke="none" filter="url(#stipple)" />
            <path d="M20 156 Q 82 96, 152 134 Q 222 86, 338 142" strokeWidth="2.8" />
            <path d="M116 146 V 104 L 154 84 L 192 104 V 146 Z" fill="#fefefe" />
            <rect x="144" y="118" width="20" height="28" fill="#231ccb" />
            <circle cx="272" cy="54" r="18" fill="#231ccb" />
            <path d="M36 184 Q 120 168, 190 184 T 330 182" strokeWidth="2.2" />
            <path d="M62 198 Q 140 186, 224 198" strokeWidth="1.8" opacity="0.7" />
          </>
        )}
        {kind === "vit" && (
          <>
            {/* Chennai palms, academic tower & Raspberry Pi vision */}
            <rect x="134" y="64" width="92" height="122" rx="6" fill="#fefefe" />
            <path d="M126 64 H 234 M 154 86 H 170 M 190 86 H 206 M 154 112 H 170 M 190 112 H 206 M 154 138 H 170 M 190 138 H 206" />
            <path d="M168 186 V 160 H 192 V 186" fill="#231ccb" />
            {/* Palms */}
            <path d="M74 186 Q 82 134, 94 96" strokeWidth="3.2" />
            <path d="M94 96 Q 64 84, 48 102 M 94 96 Q 74 72, 68 62 M 94 96 Q 116 74, 128 84 M 94 96 Q 122 96, 130 112" />
            <path d="M286 186 Q 278 138, 266 102" strokeWidth="3.2" />
            <path d="M266 102 Q 294 90, 312 108 M 266 102 Q 284 78, 290 68 M 266 102 Q 244 82, 234 92" />
            <path d="M30 188 H 330" strokeWidth="2.8" />
          </>
        )}
        {kind === "iitmandi" && (
          <>
            {/* Himalayan snow peaks, pine trees & biped robot silhouette */}
            <path d="M28 176 L 106 58 L 166 132 L 234 42 L 332 176 Z" fill="#fefefe" />
            <path d="M84 92 L 106 58 L 128 90 L 114 84 L 106 94 L 96 84 Z" fill="#231ccb" />
            <path d="M208 78 L 234 42 L 260 80 L 246 72 L 234 86 L 222 72 Z" fill="#231ccb" />
            {/* Pines */}
            <path d="M62 176 V 150 M 50 162 L 62 138 L 74 162 Z M 292 176 V 146 M 278 160 L 292 132 L 306 160 Z" fill="#231ccb" />
            {/* Tiny bipedal robot on trail */}
            <rect x="166" y="136" width="26" height="18" rx="4" fill="#231ccb" />
            <path d="M172 154 L 168 176 M 186 154 L 192 176" strokeWidth="3" />
            <path d="M24 178 H 336" strokeWidth="2.8" />
          </>
        )}
        {kind === "edge" && (
          <>
            {/* MemryX edge accelerator die + high-FPS oscilloscope trace */}
            <rect x="52" y="54" width="116" height="116" rx="14" fill="#fefefe" />
            <rect x="78" y="80" width="64" height="64" rx="8" fill="#231ccb" />
            <rect x="94" y="96" width="32" height="32" rx="4" fill="#fefefe" />
            <path d="M74 36 V 54 M 98 36 V 54 M 122 36 V 54 M 146 36 V 54 M 74 170 V 188 M 98 170 V 188 M 122 170 V 188 M 146 170 V 188" />
            {/* Waveform card */}
            <rect x="192" y="64" width="124" height="98" rx="12" fill="#fefefe" />
            <path d="M204 108 L 222 108 L 232 82 L 246 122 L 260 76 L 272 108 L 304 108" strokeWidth="3" />
            <text x="206" y="148" fill="#231ccb" stroke="none" fontSize="13.5" fontWeight="600" fontFamily="var(--hand)">
              45 FPS · 22 ms
            </text>
          </>
        )}
        {kind === "sentrix" && (
          <>
            {/* Tactile UMI gripper + instrumented glove */}
            <circle cx="180" cy="112" r="76" fill="#231ccb" opacity="0.1" stroke="none" filter="url(#stipple)" />
            {/* Parallel UMI gripper */}
            <rect x="132" y="138" width="96" height="36" rx="8" fill="#fefefe" />
            <path d="M148 138 L 142 74 L 158 64 L 164 138 Z" fill="#fefefe" />
            <path d="M212 138 L 218 74 L 202 64 L 196 138 Z" fill="#fefefe" />
            {/* Tactile pads */}
            <rect x="158" y="70" width="8" height="34" rx="2" fill="#231ccb" />
            <rect x="194" y="70" width="8" height="34" rx="2" fill="#231ccb" />
            {/* Held cube */}
            <rect x="168" y="76" width="24" height="24" rx="3" fill="#fefefe" />
            {/* Wrist camera eye */}
            <circle cx="180" cy="156" r="9" fill="#231ccb" />
            <circle cx="178" cy="154" r="3" fill="#fefefe" stroke="none" />
            {/* Force vectors */}
            <path d="M114 86 H 136 M 224 86 H 246" strokeDasharray="4 4" strokeWidth="2.4" />
          </>
        )}
        {kind === "mjak" && (
          <>
            {/* Late-night stealth robotics lab under starry crescent */}
            <path d="M40 166 C 80 144, 280 144, 320 166" fill="#231ccb" opacity="0.14" stroke="none" filter="url(#stipple)" />
            <rect x="86" y="78" width="188" height="92" rx="10" fill="#231ccb" />
            {/* Lit window with small robotic arm silhouette inside */}
            <rect x="108" y="96" width="76" height="54" rx="4" fill="#fefefe" />
            <path d="M154 148 V 134 L 136 116 L 122 120" stroke="#231ccb" strokeWidth="3.5" />
            <circle cx="154" cy="134" r="4" fill="#231ccb" />
            <circle cx="136" cy="116" r="4" fill="#231ccb" />
            {/* Moon & stars */}
            <circle cx="240" cy="46" r="14" fill="#231ccb" />
            <circle cx="246" cy="42" r="11" fill="#fefefe" stroke="none" />
            <circle cx="116" cy="44" r="2.8" fill="#231ccb" />
            <circle cx="178" cy="36" r="2.2" fill="#231ccb" />
            <path d="M294 64 v12 M288 70 h12" strokeWidth="2.2" />
            <path d="M36 170 H 324" strokeWidth="2.8" />
          </>
        )}
      </g>
    </svg>
  );
}

/** Hand-etched cobalt bookshelf backdrop (monstera plant left, shelf plank, sleeping cat + candle right) */
export function BookshelfBackdropArt() {
  return (
    <svg
      className="shelf__art"
      viewBox="0 0 1400 760"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#231ccb"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#rough-fine)"
      >
        {/* Main wooden shelf plank */}
        <path
          d="M90 572 H 1310 L 1300 618 H 100 Z"
          fill="#fefefe"
          strokeWidth="6"
        />
        <path d="M126 594 H 520 M 640 596 H 1260" strokeWidth="3.2" opacity="0.65" />
        {/* Shelf brackets */}
        <path d="M210 618 V 686 L 266 618" strokeWidth="5.5" />
        <path d="M1190 618 V 686 L 1134 618" strokeWidth="5.5" />

        {/* Potted plant on left */}
        <path d="M162 478 H 256 L 244 572 H 174 Z" fill="#fefefe" strokeWidth="5.5" />
        <path d="M156 462 H 262 V 480 H 156 Z" fill="#fefefe" strokeWidth="5" />
        <path d="M188 498 V 552 M 209 498 V 552 M 230 498 V 552" strokeWidth="3" opacity="0.55" />
        {/* Leaves */}
        <path d="M208 462 C 194 410, 146 390, 126 420 C 148 446, 184 448, 208 462 Z" fill="#fefefe" />
        <path d="M208 462 C 204 390, 174 342, 198 318 C 228 344, 224 404, 208 462 Z" fill="#fefefe" />
        <path d="M214 462 C 234 408, 272 372, 294 398 C 282 434, 244 446, 214 462 Z" fill="#fefefe" />
        <path d="M206 430 L 166 416 M 208 424 L 200 356 M 218 430 L 260 404" strokeWidth="3" />

        {/* Sleeping cat on right */}
        <path
          d="M1076 572 C 1072 518, 1118 464, 1178 466 C 1228 468, 1262 508, 1258 552 C 1256 566, 1244 572, 1226 572 Z"
          fill="#fefefe"
          strokeWidth="5.5"
        />
        {/* Cat ears & head */}
        <path d="M1098 514 L 1094 480 L 1122 496" fill="#fefefe" />
        <path d="M1146 494 L 1168 474 L 1172 502" fill="#fefefe" />
        {/* Closed sleepy eyes & smile */}
        <path d="M1112 524 Q 1120 532, 1128 524 M 1144 522 Q 1152 530, 1160 522" strokeWidth="4" />
        <path d="M1132 534 Q 1136 540, 1142 534" strokeWidth="3.5" />
        {/* Stripes */}
        <path d="M1188 472 C 1184 494, 1196 502, 1206 478 M 1212 484 C 1208 508, 1224 514, 1232 494 M 1234 510 C 1224 528, 1238 538, 1252 522" strokeWidth="4" />
        {/* Curled tail */}
        <path d="M1254 556 C 1286 558, 1296 534, 1278 522" strokeWidth="5" />

        {/* Little studio candle beside cat */}
        <rect x="1282" y="484" width="38" height="88" rx="6" fill="#fefefe" strokeWidth="5" />
        <path d="M1301 484 V 464" strokeWidth="4" />
        <path d="M1301 464 C 1290 448, 1296 426, 1301 414 C 1308 426, 1314 448, 1301 464 Z" fill="#231ccb" />
      </g>
    </svg>
  );
}

/** Etched artwork for the two bottom cards in #recs */
export function LabGuideArt({ kind }: { kind: "bench" | "papers" }) {
  if (kind === "bench") {
    return (
      <svg className="city__art" viewBox="0 0 360 220" aria-hidden="true">
        <g
          fill="none"
          stroke="#231ccb"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#rough-fine)"
        >
          <path d="M36 184 H 324" strokeWidth="3" />
          {/* Jetson Orin box */}
          <rect x="52" y="120" width="96" height="62" rx="8" fill="#fefefe" />
          <path d="M64 138 H 136 M 64 150 H 136 M 64 162 H 136" strokeWidth="2" />
          <circle cx="132" cy="172" r="3" fill="#231ccb" />
          {/* Robotic 6-DoF mini arm on bench */}
          <rect x="196" y="168" width="54" height="16" rx="4" fill="#231ccb" />
          <path d="M223 168 L 244 114 L 202 74 L 166 78" strokeWidth="5" />
          <circle cx="244" cy="114" r="9" fill="#fefefe" />
          <circle cx="202" cy="74" r="8" fill="#fefefe" />
          <path d="M166 70 L 146 64 M 166 86 L 146 92" strokeWidth="3.5" />
          {/* Calipers & multimeter */}
          <rect x="272" y="128" width="42" height="54" rx="6" fill="#fefefe" />
          <rect x="280" y="138" width="26" height="16" rx="2" fill="#231ccb" />
          <circle cx="293" cy="168" r="7" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="city__art" viewBox="0 0 360 220" aria-hidden="true">
      <g
        fill="none"
        stroke="#231ccb"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#rough-fine)"
      >
        {/* Cascading research papers with diffusion trajectories */}
        <rect x="64" y="42" width="136" height="156" rx="8" fill="#fefefe" transform="rotate(-5 132 120)" />
        <rect x="128" y="34" width="154" height="162" rx="8" fill="#fefefe" transform="rotate(3 205 115)" />
        <path d="M152 66 H 254 M 152 84 H 236" strokeWidth="3" />
        {/* Diffusion / ODE phase portrait */}
        <path d="M156 154 C 176 106, 212 146, 250 100" strokeWidth="2.8" />
        <path d="M156 164 C 186 126, 220 156, 254 118" strokeDasharray="5 4" strokeWidth="2" />
        <circle cx="250" cy="100" r="4.5" fill="#231ccb" />
        <path d="M152 174 H 248" strokeWidth="2" opacity="0.65" />
      </g>
    </svg>
  );
}
