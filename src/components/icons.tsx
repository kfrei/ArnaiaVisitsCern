export function ClassicAtomIcon({
  className,
  strokeWidth = 1.25,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function RingIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="4.5" r="1.4" fill="currentColor" />
      <circle cx="19.5" cy="12" r="1.4" fill="currentColor" />
      <circle cx="12" cy="19.5" r="1.4" fill="currentColor" />
      <circle cx="4.5" cy="12" r="1.4" fill="currentColor" />
      <path d="M16.8 18.2l2.4 1.3-1.2 2.2" />
    </svg>
  );
}

export function CollisionIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Incoming beams & colliding protons */}
      <line x1="2" y1="12" x2="7.5" y2="12" />
      <circle cx="9.2" cy="12" r="1.7" />
      <line x1="22" y1="12" x2="16.5" y2="12" />
      <circle cx="14.8" cy="12" r="1.7" />
      {/* Radial collision scatter rays */}
      <line x1="12" y1="3.5" x2="12" y2="8.2" />
      <line x1="12" y1="15.8" x2="12" y2="20.5" />
      <line x1="6.8" y1="5.2" x2="9.8" y2="9.2" />
      <line x1="17.2" y1="5.2" x2="14.2" y2="9.2" />
      <line x1="6.8" y1="18.8" x2="9.8" y2="14.8" />
      <line x1="17.2" y1="18.8" x2="14.2" y2="14.8" />
    </svg>
  );
}

export function MagnetFieldIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(-40 12 13)">
        {/* U-shaped magnet */}
        <path d="M7.5 6v6.5a4.5 4.5 0 0 0 9 0V6h-2.8v6.5a1.7 1.7 0 0 1-3.4 0V6H7.5z" />
        <line x1="7.5" y1="9" x2="10.3" y2="9" />
        <line x1="13.7" y1="9" x2="16.5" y2="9" />
        {/* Magnetic field arcs above poles */}
        <path d="M9.8 3.6a2.8 2.8 0 0 1 4.4 0" />
        <path d="M7.2 2a6.4 6.4 0 0 1 9.6 0" />
      </g>
    </svg>
  );
}
