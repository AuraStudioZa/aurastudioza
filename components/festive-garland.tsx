const sprays = Array.from({ length: 36 }, (_, i) => {
  const x = 16 + i * 40;
  const y = 16 + Math.sin(i * 0.62) * 8;
  return { x, y, i };
});

const baubles = [
  { x: 88, color: "#c41d34" },
  { x: 236, color: "#d4af37" },
  { x: 392, color: "#1f6a4a" },
  { x: 548, color: "#c41d34" },
  { x: 704, color: "#d4af37" },
  { x: 860, color: "#8a1630" },
  { x: 1016, color: "#d4af37" },
  { x: 1172, color: "#1f6a4a" },
  { x: 1328, color: "#c41d34" },
];

export function FestiveGarland() {
  return (
    <div className="festive-garland" aria-hidden="true">
      <svg viewBox="0 0 1440 86" preserveAspectRatio="xMidYMin slice" focusable="false">
        <path
          d="M0 18 C110 42 170 10 270 32 C370 54 430 12 530 34 C630 56 690 12 790 34 C890 56 950 12 1050 34 C1150 56 1210 14 1310 32 C1370 42 1410 28 1440 20"
          fill="none"
          stroke="#102f22"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M0 16 C110 38 170 8 270 30 C370 50 430 10 530 32 C630 52 690 10 790 32 C890 52 950 10 1050 32 C1150 52 1210 12 1310 30 C1370 40 1410 26 1440 18"
          fill="none"
          stroke="#c9a227"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.85"
        />
        {sprays.map(({ x, y, i }) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <ellipse cx="0" cy="1" rx="17" ry="7.4" fill={i % 2 === 0 ? "#1f6a4a" : "#2a7d58"} />
            <ellipse cx="-9" cy="4" rx="10" ry="5.3" fill="#174833" />
            <ellipse cx="10" cy="4" rx="10" ry="5.3" fill="#14573c" />
            <path d="M-13 3 L-19 11 L-9 6.5 Z" fill="#124832" />
            <path d="M13 3 L19 11 L9 6.5 Z" fill="#174833" />
            <circle
              className="festive-garland-light"
              cx={i % 2 === 0 ? 0 : 6}
              cy="8.4"
              r="2.6"
              fill={i % 3 === 0 ? "#ffe566" : "#f0d27a"}
            />
          </g>
        ))}
        {baubles.map((bauble) => {
          const sag = 30 + Math.sin(bauble.x / 88) * 5;
          return (
            <g key={bauble.x} transform={`translate(${bauble.x} ${sag})`}>
              <path d="M0 0 C0 7 0 11 0 15" stroke="#c9a227" strokeWidth="1.15" fill="none" />
              <rect x="-2.5" y="13.4" width="5" height="3.4" rx="0.8" fill="#f0d27a" />
              <circle cx="0" cy="23" r="6.6" fill={bauble.color} />
              <circle cx="-2.1" cy="20.8" r="1.9" fill="rgba(255,255,255,0.46)" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
