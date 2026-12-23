type FestiveTreeProps = {
  size?: "hero" | "footer";
};

function pineLayer(peakX: number, peakY: number, baseY: number, halfWidth: number) {
  const left = peakX - halfWidth;
  const right = peakX + halfWidth;
  const shoulder = peakY + (baseY - peakY) * 0.42;
  return [
    `M${peakX} ${peakY}`,
    `C${peakX + halfWidth * 0.22} ${peakY + 16} ${peakX + halfWidth * 0.48} ${shoulder} ${right - 10} ${baseY - 10}`,
    `Q${right} ${baseY - 2} ${right - 16} ${baseY}`,
    `Q${peakX + halfWidth * 0.42} ${baseY + 8} ${peakX + halfWidth * 0.18} ${baseY + 2}`,
    `Q${peakX} ${baseY + 10} ${peakX - halfWidth * 0.18} ${baseY + 2}`,
    `Q${peakX - halfWidth * 0.42} ${baseY + 8} ${left + 16} ${baseY}`,
    `Q${left} ${baseY - 2} ${left + 10} ${baseY - 10}`,
    `C${peakX - halfWidth * 0.48} ${shoulder} ${peakX - halfWidth * 0.22} ${peakY + 16} ${peakX} ${peakY}`,
    "Z",
  ].join(" ");
}

function Gift({
  x,
  y,
  w,
  h,
  front,
  side,
  lid,
  ribbon,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  front: string;
  side: string;
  lid: string;
  ribbon: string;
}) {
  return (
    <g>
      <path d={`M${x + w} ${y} l10 -7 l0 ${h} l-10 7 Z`} fill={side} />
      <path d={`M${x} ${y} l10 -7 l${w} 0 l-10 7 Z`} fill={lid} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={front} />
      <rect x={x + w / 2 - 1.8} y={y} width="3.6" height={h} fill={ribbon} />
      <rect x={x} y={y + h * 0.34} width={w} height="3.6" fill={ribbon} />
      <path
        d={`M${x + w / 2} ${y} C${x + w / 2 - 10} ${y - 9} ${x + w / 2 - 2} ${y - 10} ${x + w / 2} ${y - 2.4} C${x + w / 2 + 2} ${y - 10} ${x + w / 2 + 10} ${y - 9} ${x + w / 2} ${y}`}
        fill={ribbon}
      />
      <circle cx={x + w / 2} cy={y - 1.4} r="1.8" fill="#fff4cc" />
    </g>
  );
}

function Ornament({
  cx,
  cy,
  r,
  fill,
}: {
  cx: number;
  cy: number;
  r: number;
  fill: string;
}) {
  return (
    <g className="festive-tree-ornament-group">
      <rect x={cx - 1.3} y={cy - r - 4.2} width="2.6" height="4" rx="0.6" fill="#d4af37" />
      <circle className="festive-tree-ornament" cx={cx} cy={cy} r={r} fill={fill} />
      <circle cx={cx - r * 0.32} cy={cy - r * 0.34} r={r * 0.28} fill="rgba(255,255,255,0.42)" />
    </g>
  );
}

export function FestiveTree({ size = "hero" }: FestiveTreeProps) {
  const pine = `tree-pine-${size}`;
  const pineDeep = `tree-pine-deep-${size}`;
  const glow = `tree-glow-${size}`;
  const bark = `tree-bark-${size}`;
  const gold = `tree-gold-${size}`;
  const star = `tree-star-${size}`;
  const showGifts = size === "hero";

  return (
    <div className={`festive-tree festive-tree-${size}`} aria-hidden="true">
      <svg viewBox="0 0 260 360" focusable="false">
        <defs>
          <linearGradient id={pine} x1="22%" y1="0%" x2="82%" y2="100%">
            <stop offset="0%" stopColor="#4caf7d" />
            <stop offset="38%" stopColor="#1f7a52" />
            <stop offset="100%" stopColor="#0d3b28" />
          </linearGradient>
          <linearGradient id={pineDeep} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#176244" />
            <stop offset="100%" stopColor="#082418" />
          </linearGradient>
          <linearGradient id={bark} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5a321d" />
            <stop offset="50%" stopColor="#b98452" />
            <stop offset="100%" stopColor="#4a2917" />
          </linearGradient>
          <linearGradient id={gold} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b8860b" />
            <stop offset="50%" stopColor="#ffe08a" />
            <stop offset="100%" stopColor="#b8860b" />
          </linearGradient>
          <radialGradient id={star} cx="38%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#fff8d6" />
            <stop offset="48%" stopColor="#f0d27a" />
            <stop offset="100%" stopColor="#b8860b" />
          </radialGradient>
          <filter id={glow} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="130" cy="344" rx="84" ry="11" fill="rgba(12, 20, 71, 0.14)" />
        <ellipse cx="130" cy="332" rx="62" ry="8.5" fill="#eef3f9" />
        <ellipse cx="130" cy="328" rx="46" ry="5.5" fill="#ffffff" opacity="0.7" />

        {showGifts ? (
          <>
            <Gift x={34} y={298} w={40} h={32} front="#8f1832" side="#5c0d1e" lid="#b12640" ribbon="#e6c15a" />
            <Gift x={178} y={304} w={32} h={26} front="#13245f" side="#0a1234" lid="#1d3480" ribbon="#f0d27a" />
            <Gift x={80} y={310} w={26} h={22} front="#1d6d4c" side="#124832" lid="#2b875f" ribbon="#f3d784" />
          </>
        ) : (
          <Gift x={170} y={312} w={28} h={22} front="#8f1832" side="#5c0d1e" lid="#b12640" ribbon="#e6c15a" />
        )}

        <rect x="118" y="256" width="24" height="60" rx="3" fill={`url(#${bark})`} />
        <rect x="123.5" y="258" width="6" height="56" rx="2" fill="rgba(255,255,255,0.18)" />

        <path d={pineLayer(134, 156, 268, 94)} fill={`url(#${pineDeep})`} />
        <path d={pineLayer(134, 108, 206, 74)} fill={`url(#${pineDeep})`} />
        <path d={pineLayer(134, 58, 148, 52)} fill={`url(#${pineDeep})`} />

        <path d={pineLayer(130, 148, 260, 90)} fill={`url(#${pine})`} />
        <path d={pineLayer(130, 100, 198, 70)} fill={`url(#${pine})`} />
        <path d={pineLayer(130, 50, 140, 48)} fill={`url(#${pine})`} />

        <path
          d="M92 128 C108 146 120 132 130 140 C142 150 156 132 172 144"
          fill="none"
          stroke={`url(#${gold})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M76 186 C98 208 114 190 130 200 C148 212 168 192 190 208"
          fill="none"
          stroke={`url(#${gold})`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M62 236 C88 258 110 240 130 250 C152 262 174 242 202 258"
          fill="none"
          stroke={`url(#${gold})`}
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        <polygon
          points="130,8 136.2,22.4 151.6,22.4 139.4,31.4 144.2,46 130,36.8 115.8,46 120.6,31.4 108.4,22.4 123.8,22.4"
          fill={`url(#${star})`}
          filter={`url(#${glow})`}
        />

        <circle className="festive-tree-light festive-tree-light-gold" cx="114" cy="108" r="4.2" filter={`url(#${glow})`} />
        <circle className="festive-tree-light festive-tree-light-red" cx="146" cy="112" r="4.2" filter={`url(#${glow})`} />
        <Ornament cx={130} cy={164} r={5.4} fill="#c41d34" />
        <circle className="festive-tree-light festive-tree-light-gold" cx="98" cy="158" r="4.4" filter={`url(#${glow})`} />
        <circle className="festive-tree-light festive-tree-light-blue" cx="162" cy="156" r="4.4" filter={`url(#${glow})`} />
        <Ornament cx={112} cy={220} r={5.6} fill="#d4af37" />
        <circle className="festive-tree-light festive-tree-light-red" cx="86" cy="214" r="4.6" filter={`url(#${glow})`} />
        <circle className="festive-tree-light festive-tree-light-gold" cx="148" cy="218" r="4.6" filter={`url(#${glow})`} />
        <circle className="festive-tree-light festive-tree-light-blue" cx="176" cy="210" r="4.6" filter={`url(#${glow})`} />
        <Ornament cx={78} cy={248} r={5.2} fill="#c41d34" />
        <circle className="festive-tree-light festive-tree-light-gold" cx="108" cy="250" r="4.5" filter={`url(#${glow})`} />
        <circle className="festive-tree-light festive-tree-light-red" cx="144" cy="248" r="4.5" filter={`url(#${glow})`} />
        <Ornament cx={180} cy={244} r={5.2} fill="#d4af37" />
      </svg>
    </div>
  );
}
