/**
 * Vector illustration of a study hall (rows of numbered wooden desks, plants, windows).
 * Used as the hero image until the client supplies a real photo (see SITE.heroImage).
 */
const F = 420; // focal length
const CX = 450;
const HY = 150; // horizon
const CAM = 2.5; // camera height above floor
const px = (x: number, z: number) => CX + (x * F) / z;
const py = (h: number, z: number) => HY + ((CAM - h) * F) / z; // h = height above floor
const pts = (a: [number, number][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

const ROWS = [8.2, 6.9, 5.7, 4.6, 3.6];
const BLOCKS = [
  { x0: -3.9, n: 2 },
  { x0: -0.35, n: 2 },
  { x0: 2.3, n: 2 },
];
const W = 1.3;
const D = 0.95;

function Plant({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 0 L26 0 L20 52 L-20 52 Z" fill="#f4efe6" stroke="#d9d0bf" />
      <g fill="#2f7d3f">
        <ellipse cx="-34" cy="-40" rx="14" ry="44" transform="rotate(-32 -34 -40)" />
        <ellipse cx="34" cy="-44" rx="14" ry="46" transform="rotate(30 34 -44)" fill="#3b8f4a" />
        <ellipse cx="0" cy="-62" rx="15" ry="54" fill="#2a7138" />
        <ellipse cx="-14" cy="-34" rx="11" ry="38" transform="rotate(-12 -14 -34)" fill="#46a257" />
        <ellipse cx="16" cy="-36" rx="11" ry="40" transform="rotate(14 16 -36)" fill="#46a257" />
      </g>
    </g>
  );
}

export default function HallIllustration({ className = '', view = '0 0 900 560' }: { className?: string; view?: string }) {
  const zb = 9.6; // back wall depth
  const wall = 4.6;
  const ceil = 3.0;
  const items: JSX.Element[] = [];
  let k = 0;
  for (const z of ROWS) {
    let num = 1;
    BLOCKS.forEach((b, bi) => {
      for (let u = 0; u < b.n; u++) {
        const x = b.x0 + u * W;
        const z2 = z + D;
        const top = 0.76;
        const hi = 1.55;
        const lx = px(x, z), rx = px(x + W, z), lx2 = px(x, z2), rx2 = px(x + W, z2);
        const mid = x + W / 2;
        const fs = (F * 0.34) / z2;
        const label = String(((z * 10 + bi * 7 + u * 3) | 0) % 90 + 10);
        void num;
        items.push(
          <g key={k++}>
            {/* back panel */}
            <polygon points={pts([[lx2, py(top, z2)], [rx2, py(top, z2)], [rx2, py(hi, z2)], [lx2, py(hi, z2)]])} fill="#d9a766" stroke="#b98245" strokeWidth="0.8" />
            {/* desktop */}
            <polygon points={pts([[lx, py(top, z)], [rx, py(top, z)], [rx2, py(top, z2)], [lx2, py(top, z2)]])} fill="#efc58a" stroke="#c99556" strokeWidth="0.7" />
            {/* side panels */}
            {[x, x + W].map((sx, si) => (
              <polygon key={si} points={pts([[px(sx, z), py(top, z)], [px(sx, z2), py(top, z2)], [px(sx, z2), py(hi, z2)], [px(sx, z + 0.25), py(hi - 0.1, z + 0.25)], [px(sx, z + 0.25), py(top, z + 0.25)]])} fill={si === 0 ? '#c9904f' : '#e0b277'} stroke="#b98245" strokeWidth="0.6" />
            ))}
            {/* number plate */}
            <rect x={px(mid, z2) - fs * 0.75} y={py(1.32, z2) - fs * 0.2} width={fs * 1.5} height={fs * 1.05} rx={fs * 0.12} fill="#fff" opacity="0.95" />
            <text x={px(mid, z2)} y={py(1.32, z2) + fs * 0.62} textAnchor="middle" fontSize={fs * 0.95} fontWeight="800" fontFamily="Inter, sans-serif" fill="#222">{label}</text>
            {/* chair */}
            <g>
              <ellipse cx={px(mid, z - 0.35)} cy={py(0.0, z - 0.35)} rx={(F * 0.34) / (z - 0.35)} ry={(F * 0.08) / (z - 0.35)} fill="#000" opacity="0.12" />
              <rect x={px(mid - 0.3, z - 0.35)} y={py(1.0, z - 0.35)} width={(F * 0.6) / (z - 0.35)} height={(F * 0.55) / (z - 0.35)} rx={(F * 0.1) / (z - 0.35)} fill="#23262d" />
              <rect x={px(mid - 0.28, z - 0.35)} y={py(0.5, z - 0.35)} width={(F * 0.56) / (z - 0.35)} height={(F * 0.1) / (z - 0.35)} rx={(F * 0.04) / (z - 0.35)} fill="#32363f" />
              <rect x={px(mid - 0.04, z - 0.35)} y={py(0.42, z - 0.35)} width={(F * 0.08) / (z - 0.35)} height={(F * 0.42) / (z - 0.35)} fill="#1b1d22" />
            </g>
          </g>,
        );
      }
    });
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={view} preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustration of a quiet study hall with rows of wooden desks">
      <defs>
        <linearGradient id="hl-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2e9da" /><stop offset="1" stopColor="#e4d6bd" /></linearGradient>
        <linearGradient id="hl-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf8f2" /><stop offset="1" stopColor="#efe7d8" /></linearGradient>
        <linearGradient id="hl-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9dfcc" /><stop offset="1" stopColor="#f6f0e4" /></linearGradient>
        <radialGradient id="hl-glow" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      {/* ceiling */}
      <rect width="900" height="560" fill="#f8f5ee" />
      <polygon points={pts([[px(-wall, 1), py(ceil, 1)], [px(wall, 1), py(ceil, 1)], [px(wall, zb), py(ceil, zb)], [px(-wall, zb), py(ceil, zb)]])} fill="#fbfaf6" />
      {/* side walls */}
      <polygon points={pts([[-60, -60], [px(-wall, zb), py(ceil, zb)], [px(-wall, zb), py(0, zb)], [-60, 700]])} fill="url(#hl-side)" />
      <polygon points={pts([[960, -60], [px(wall, zb), py(ceil, zb)], [px(wall, zb), py(0, zb)], [960, 700]])} fill="#efe6d4" />
      {/* back wall */}
      <rect x={px(-wall, zb)} y={py(ceil, zb)} width={px(wall, zb) - px(-wall, zb)} height={py(0, zb) - py(ceil, zb)} fill="url(#hl-wall)" />
      {/* windows on back wall */}
      {[-3.2, 1.9].map((wx) => (
        <g key={wx}>
          <rect x={px(wx, zb)} y={py(2.3, zb)} width={px(wx + 1.9, zb) - px(wx, zb)} height={py(0.9, zb) - py(2.3, zb)} fill="#cfe2ee" stroke="#8a97a3" strokeWidth="2" />
          <line x1={px(wx + 0.95, zb)} x2={px(wx + 0.95, zb)} y1={py(2.3, zb)} y2={py(0.9, zb)} stroke="#8a97a3" strokeWidth="2" />
        </g>
      ))}
      {/* door */}
      <rect x={px(-0.55, zb)} y={py(2.2, zb)} width={px(0.55, zb) - px(-0.55, zb)} height={py(0, zb) - py(2.2, zb)} fill="#b9814a" stroke="#8c5f31" strokeWidth="1.5" />
      {/* windows on left wall */}
      {[3.2, 5.4, 7.6].map((wz) => (
        <polygon key={wz} points={pts([[px(-wall, wz), py(2.3, wz)], [px(-wall, wz + 1.4), py(2.3, wz + 1.4)], [px(-wall, wz + 1.4), py(0.8, wz + 1.4)], [px(-wall, wz), py(0.8, wz)]])} fill="#d6e7f1" stroke="#8a97a3" strokeWidth="1.5" />
      ))}
      {/* floor */}
      <polygon points={pts([[px(-wall, 1), py(0, 1)], [px(wall, 1), py(0, 1)], [px(wall, zb), py(0, zb)], [px(-wall, zb), py(0, zb)]])} fill="url(#hl-floor)" />
      {/* ceiling lights */}
      {[2.6, 4.4, 6.2, 8].flatMap((lz) => [-2.9, -0.55, 1.8].map((lx) => (
        <polygon key={`${lz}${lx}`} points={pts([[px(lx, lz), py(ceil, lz)], [px(lx + 1.1, lz), py(ceil, lz)], [px(lx + 1.1, lz + 0.9), py(ceil, lz + 0.9)], [px(lx, lz + 0.9), py(ceil, lz + 0.9)]])} fill="#fff" stroke="#e3dccd" strokeWidth="0.8" />
      )))}
      {items}
      <rect width="900" height="560" fill="url(#hl-glow)" />
      <Plant x={86} y={470} s={1.35} />
      <Plant x={830} y={420} s={1.15} />
      <Plant x={400} y={262} s={0.3} />
    </svg>
  );
}
