interface GeometricPatternProps {
  className?: string;
  flip?: boolean;
}

export default function GeometricPattern({
  className = "",
  flip = false,
}: GeometricPatternProps) {
  return (
    <svg
      width="240"
      height="160"
      viewBox="0 0 240 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        flip ? "-scale-x-100" : ""
      } ${className}`}>
      <defs>
        <pattern
          id="nl-stripes-red"
          width="10"
          height="10"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse">
          <rect width="5" height="10" fill="#D62340" />
          <rect x="5" width="5" height="10" fill="#FFFFFF" />
        </pattern>
        <pattern
          id="nl-stripes-dark"
          width="10"
          height="10"
          patternTransform="rotate(-45 0 0)"
          patternUnits="userSpaceOnUse">
          <rect width="5" height="10" fill="#2E2E2E" />
          <rect x="5" width="5" height="10" fill="#FFFFFF" />
        </pattern>
      </defs>

      {/* Baris 1 (Atas Kanan) */}
      <g transform="translate(160, 0)">
        <rect width="40" height="40" fill="#FFFFFF" />
        <polygon points="20,2 38,20 20,38 2,20" fill="#2E2E2E" />
      </g>
      <rect x="200" y="0" width="40" height="40" fill="url(#nl-stripes-red)" />

      {/* Baris 2 */}
      <g transform="translate(80, 40)">
        <rect width="40" height="40" fill="#FFFFFF" />
        <polygon points="20,4 36,20 20,36 4,20" fill="#2E2E2E" />
      </g>
      <rect x="120" y="40" width="40" height="40" fill="url(#nl-stripes-red)" />
      <g transform="translate(160, 40)">
        <rect width="40" height="40" fill="#2E2E2E" />
        <polygon points="40,0 20,20 40,40" fill="#FFFFFF" />
      </g>
      <g transform="translate(200, 40)">
        <rect width="40" height="40" fill="#D62340" />
        <circle cx="20" cy="20" r="10" fill="#FFFFFF" />
      </g>

      {/* Baris 3 */}
      <g transform="translate(40, 80)">
        <rect
          x="6"
          y="6"
          width="28"
          height="28"
          stroke="#2E2E2E"
          strokeWidth="7"
        />
      </g>
      <rect x="88" y="88" width="24" height="24" fill="#2E2E2E" />
      <g transform="translate(120, 80)">
        <rect width="40" height="40" fill="#D62340" />
        <path d="M0 40 A20 20 0 0 1 40 40 Z" fill="#2E2E2E" />
      </g>
      <rect x="160" y="80" width="40" height="40" fill="#2E2E2E" />
      <rect
        x="200"
        y="80"
        width="40"
        height="40"
        fill="url(#nl-stripes-dark)"
      />

      {/* Baris 4 (Bawah) */}
      <g transform="translate(120, 120)">
        <rect width="40" height="40" fill="#FFFFFF" />
        <polygon points="20,4 36,20 20,36 4,20" fill="#2E2E2E" />
      </g>
      <rect
        x="160"
        y="120"
        width="40"
        height="40"
        fill="url(#nl-stripes-red)"
      />
      <g transform="translate(200, 120)">
        <rect width="40" height="40" fill="#2E2E2E" />
        <path
          d="M40 0 A40 40 0 0 0 0 40 L14 40 A26 26 0 0 1 40 14 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}
