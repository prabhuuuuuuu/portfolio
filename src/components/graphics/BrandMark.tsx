export function BrandMark() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* 3x3 tactile sensor nodes with a connected P-stroke */}
      <circle cx="3.5" cy="3.5" r="1.4" fill="currentColor" />
      <circle cx="9" cy="3.5" r="1.4" fill="currentColor" />
      <circle cx="14.5" cy="3.5" r="1.2" fill="currentColor" opacity="0.35" />
      <circle cx="3.5" cy="9" r="1.4" fill="currentColor" />
      <circle cx="9" cy="9" r="1.4" fill="currentColor" />
      <circle cx="14.5" cy="9" r="1.4" fill="currentColor" />
      <circle cx="3.5" cy="14.5" r="1.4" fill="currentColor" />
      <circle cx="9" cy="14.5" r="1.2" fill="currentColor" opacity="0.35" />
      <circle cx="14.5" cy="14.5" r="1.2" fill="currentColor" opacity="0.35" />
      <path
        d="M3.5 14.5V3.5H10.2C12.57 3.5 14.5 4.84 14.5 6.5C14.5 8.16 12.57 9 10.2 9H3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
