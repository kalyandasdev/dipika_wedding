"use client";

export function CornerMotif({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 4C4 4 60 2 90 32C120 62 118 118 118 118"
        stroke="#c9a227"
        strokeWidth="1.5"
      />
      <path
        d="M4 4C4 4 2 48 20 72C38 96 90 92 90 92"
        stroke="#c9a227"
        strokeWidth="1"
        opacity="0.6"
      />
      <circle cx="4" cy="4" r="4" fill="#c9a227" />
      <circle cx="46" cy="10" r="2" fill="#e4c874" />
      <circle cx="90" cy="32" r="2" fill="#e4c874" />
    </svg>
  );
}

export function MandalaRing({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="96" stroke="#c9a227" strokeWidth="0.75" opacity="0.5" />
      <circle cx="100" cy="100" r="80" stroke="#c9a227" strokeWidth="0.75" opacity="0.35" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        return (
          <line
            key={i}
            x1="100"
            y1="20"
            x2="100"
            y2="4"
            stroke="#c9a227"
            strokeWidth="1"
            opacity="0.4"
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}
      <circle cx="100" cy="100" r="60" stroke="#e4c874" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

export function FlowerOutline({ className = "", color = "#c9a227" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="20"
          cy="11"
          rx="5.5"
          ry="8.5"
          stroke={color}
          strokeWidth="1"
          transform={`rotate(${angle} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="3" stroke={color} strokeWidth="1" />
    </svg>
  );
}

export function LeafOutline({ className = "", color = "#c9a227" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 3C31 10 35 21 20 37C5 21 9 10 20 3Z"
        stroke={color}
        strokeWidth="1.2"
      />
      <path d="M20 6V33" stroke={color} strokeWidth="0.8" opacity="0.7" />
      <path d="M20 14L13 19" stroke={color} strokeWidth="0.6" opacity="0.6" />
      <path d="M20 22L27 27" stroke={color} strokeWidth="0.6" opacity="0.6" />
    </svg>
  );
}

export function DividerFlourish({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 12H110" stroke="#c9a227" strokeWidth="1" />
      <path d="M190 12H300" stroke="#c9a227" strokeWidth="1" />
      <circle cx="150" cy="12" r="5" stroke="#e4c874" strokeWidth="1.2" fill="none" />
      <path
        d="M150 4C150 4 156 9 150 20C144 9 150 4 150 4Z"
        fill="#c9a227"
        opacity="0.9"
      />
      <circle cx="122" cy="12" r="2" fill="#c9a227" />
      <circle cx="178" cy="12" r="2" fill="#c9a227" />
    </svg>
  );
}
