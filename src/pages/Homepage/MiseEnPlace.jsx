// Original drawing made for TheFoodIt: the ingredients of the carbonara in the
// cost sheet, ready on the table. It is only a decoration, so screen readers skip it.

const COLORS = {
  table: "#1f4d1a",
  shadow: "#143611",
  cream: "#f6ecd2",
  creamDark: "#e2d2a8",
  pasta: "#f0d080",
  pastaDark: "#d9b154",
  yolk: "#ffc93c",
  yolkDark: "#f0ae1c",
  meat: "#c9604f",
  meatDark: "#a8483b",
  fat: "#fbe6d8",
  dark: "#1d1a08",
  steel: "#dfe6dd",
  steelDark: "#b7c4b4",
};

const spaghetti = Array.from({ length: 13 }, (_, index) => ({
  x: index * 7,
  top: [6, 0, 9, 3, 12, 2, 7, 0, 10, 4, 8, 1, 6][index],
}));

const guancialeCubes = [
  [206, 520, 14],
  [252, 536, -10],
  [230, 484, 32],
];

const peppercorns = [
  [560, 148, 7],
  [590, 128, 6],
  [584, 170, 8],
  [618, 156, 6],
  [546, 184, 5],
  [608, 192, 7],
];

function Spaghetti() {
  return (
    <g transform="translate(112 76) rotate(-7)">
      <rect x="-2" y="12" width="98" height="322" rx="6" fill={COLORS.shadow} />
      {spaghetti.map(({ x, top }, index) => (
        <rect
          key={x}
          x={x}
          y={top}
          width="6"
          height={322 - top}
          rx="3"
          fill={index % 3 === 1 ? COLORS.pastaDark : COLORS.pasta}
        />
      ))}
      <rect x="-5" y="150" width="101" height="16" rx="4" fill={COLORS.cream} />
      <path d="M-5 158h101" stroke={COLORS.creamDark} strokeWidth="2" />
    </g>
  );
}

function BowlWithYolks() {
  return (
    <g>
      <circle cx="406" cy="332" r="142" fill={COLORS.shadow} />
      <circle cx="400" cy="320" r="142" fill={COLORS.cream} />
      <circle cx="400" cy="320" r="118" fill={COLORS.creamDark} />
      <circle cx="400" cy="326" r="112" fill={COLORS.cream} />
      {[
        [362, 306],
        [440, 348],
      ].map(([cx, cy]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy + 4} r="44" fill={COLORS.yolkDark} />
          <circle cx={cx} cy={cy} r="43" fill={COLORS.yolk} />
          <path
            d={`M${cx - 26} ${cy - 8}a28 28 0 0 1 18 -19`}
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

function Guanciale() {
  return (
    <g>
      <g transform="translate(92 440) rotate(6)">
        <rect x="4" y="10" width="92" height="142" rx="16" fill={COLORS.shadow} />
        <rect width="92" height="142" rx="16" fill={COLORS.fat} />
        <path
          d="M20 0h20c-6 40 8 70 0 142H18c8-60-8-90 2-142zM60 0h16c-8 50 8 90-2 142H56c10-54-4-96 4-142z"
          fill={COLORS.meat}
        />
        <rect x="84" width="8" height="142" rx="4" fill={COLORS.meatDark} />
      </g>
      {guancialeCubes.map(([x, y, angle]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <rect x="2" y="4" width="30" height="30" rx="5" fill={COLORS.shadow} />
          <rect width="30" height="30" rx="5" fill={COLORS.fat} />
          <rect x="8" width="12" height="30" fill={COLORS.meat} />
        </g>
      ))}
    </g>
  );
}

function Pecorino() {
  return (
    <g transform="translate(424 498) rotate(-10)">
      <path d="M6 96L152 16a86 86 0 0 1 22 80z" fill={COLORS.shadow} />
      <path d="M0 84L146 4a86 86 0 0 1 22 80z" fill={COLORS.cream} />
      <path
        d="M146 4a86 86 0 0 1 22 80"
        fill="none"
        stroke={COLORS.dark}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g fill={COLORS.creamDark}>
        <circle cx="62" cy="66" r="4" />
        <circle cx="96" cy="50" r="5" />
        <circle cx="112" cy="70" r="3" />
        <circle cx="130" cy="34" r="4" />
      </g>
    </g>
  );
}

function Knife() {
  return (
    <g transform="translate(652 96) rotate(5)">
      <path d="M54 -46C24 24 8 134 8 310h46z" fill={COLORS.shadow} />
      <path d="M46 -60C16 10 0 120 0 300h46z" fill={COLORS.steel} />
      <path d="M36 -36V300h10V-60z" fill={COLORS.steelDark} />
      <rect x="16" y="300" width="32" height="150" rx="10" fill={COLORS.dark} />
      <g fill={COLORS.steelDark}>
        <circle cx="32" cy="330" r="4" />
        <circle cx="32" cy="376" r="4" />
        <circle cx="32" cy="422" r="4" />
      </g>
    </g>
  );
}

function MiseEnPlace({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="800" height="640" fill={COLORS.table} />
      <Spaghetti />
      <BowlWithYolks />
      <Guanciale />
      <Pecorino />
      <g fill={COLORS.dark}>
        {peppercorns.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <Knife />
    </svg>
  );
}

export default MiseEnPlace;
