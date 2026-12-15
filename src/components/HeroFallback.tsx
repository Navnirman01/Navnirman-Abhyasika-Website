/** Static SVG hero art: shown while 3D loads, for reduced motion, low-power devices and no-WebGL. */
export default function HeroFallback() {
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Study desk with open book and glowing lamp">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#E99A32" stopOpacity=".55" /><stop offset="1" stopColor="#E99A32" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="390" cy="150" r="190" fill="url(#glow)" />
      <rect x="60" y="270" width="400" height="22" rx="6" fill="#8a5a2b" />
      <rect x="85" y="292" width="16" height="100" fill="#5c3a1a" /><rect x="419" y="292" width="16" height="100" fill="#5c3a1a" />
      <path d="M130 262c35-14 70-14 100 6v-10c-30-20-65-20-100-6z" fill="#F5F7FC" />
      <path d="M330 262c-35-14-70-14-100 6v-10c30-20 65-20 100-6z" fill="#CFD9F0" />
      <rect x="360" y="262" width="60" height="9" rx="4" fill="#14284B" stroke="#3767C8" />
      <path d="M390 262V160l-40-40" stroke="#3767C8" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M320 110l60 10-20 36z" fill="#E99A32" />
      <circle cx="350" cy="150" r="9" fill="#fff2c9" />
      <rect x="70" y="120" width="70" height="20" rx="3" fill="#3767C8" transform="rotate(-12 70 120)" />
      <rect x="95" y="80" width="56" height="16" rx="3" fill="#159B68" transform="rotate(10 95 80)" />
      <g fill="#ffd9a0"><circle cx="200" cy="70" r="3" /><circle cx="260" cy="110" r="2.5" /><circle cx="440" cy="90" r="3" /><circle cx="120" cy="200" r="2" /></g>
    </svg>
  );
}
