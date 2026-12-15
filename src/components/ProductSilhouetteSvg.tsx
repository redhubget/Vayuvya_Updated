export function ProductSilhouetteSvg({
  variant,
  className = "",
}: {
  variant: "100n" | "250n" | "400n" | "skycube";
  className?: string;
}) {
  if (variant === "skycube") {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="66"
          y="46"
          width="88"
          height="128"
          stroke="#ece8e1"
          strokeWidth="1.5"
        />
        <rect
          x="78"
          y="58"
          width="64"
          height="104"
          stroke="#ff5a1c"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <rect
          x="18"
          y="72"
          width="42"
          height="76"
          stroke="#a9c3ea"
          strokeWidth="1.2"
        />
        <rect
          x="160"
          y="72"
          width="42"
          height="76"
          stroke="#a9c3ea"
          strokeWidth="1.2"
        />
        <path
          d="M24 96H54M24 120H54M166 96H196M166 120H196"
          stroke="#a9c3ea"
          strokeOpacity="0.45"
        />
        <circle cx="110" cy="110" r="18" stroke="#ff5a1c" strokeWidth="1.5" />
        <circle cx="110" cy="110" r="6" fill="#ff5a1c" />
        <path d="M110 20V46M110 174V200" stroke="#ece8e1" strokeOpacity="0.5" />
      </svg>
    );
  }

  const bodyScale = variant === "100n" ? 0.84 : variant === "400n" ? 1.08 : 0.96;

  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        transform={`translate(120 80) scale(${bodyScale}) translate(-120 -80)`}
      >
        {/* Center axis */}
        <path
          d="M12 80H228"
          stroke="#ece8e1"
          strokeOpacity="0.22"
          strokeDasharray="4 6"
        />
        {/* Blue anodized intake cowl */}
        <path
          d="M42 46 C30 46 28 114 42 114 L76 114 L76 46 Z"
          fill="#0c266e"
          stroke="#4d7ce8"
          strokeWidth="1.3"
        />
        {/* Spinner cone */}
        <path
          d="M18 80 L42 64 L42 96 Z"
          fill="#22262e"
          stroke="#ece8e1"
          strokeOpacity="0.65"
        />
        {/* Compressor + Combustor housing */}
        <rect
          x="76"
          y="42"
          width="88"
          height="76"
          rx="2"
          fill="#15181e"
          stroke="#ece8e1"
          strokeOpacity="0.65"
          strokeWidth="1.3"
        />
        {/* Cooling ribs / fuel manifold */}
        <path
          d="M96 42V118M124 42V118M148 42V118"
          stroke="#ece8e1"
          strokeOpacity="0.3"
        />
        <rect
          x="104"
          y="54"
          width="36"
          height="52"
          stroke="#ff5a1c"
          strokeOpacity="0.65"
          strokeDasharray="3 3"
        />
        {/* Converging exhaust nozzle */}
        <path
          d="M164 44 L208 62 L208 98 L164 116 Z"
          fill="#101216"
          stroke="#ece8e1"
          strokeOpacity="0.7"
          strokeWidth="1.3"
        />
        {/* Exhaust tailcone */}
        <path d="M190 66 L222 80 L190 94 Z" fill="#ff5a1c" fillOpacity="0.82" />
      </g>
    </svg>
  );
}
