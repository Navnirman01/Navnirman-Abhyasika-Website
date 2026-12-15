/** Small decorative vector illustrations used by the Why-Choose-Us and Enroll cards. */
export function BooksMug({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 260" className={className} aria-hidden="true">
      <circle cx="170" cy="120" r="112" fill="#fbe9d2" />
      <circle cx="250" cy="70" r="40" fill="#fdf3e4" />
      {/* plant */}
      <g transform="translate(205 70)">
        <g fill="#2f7d3f"><ellipse cx="-22" cy="10" rx="12" ry="38" transform="rotate(-35 -22 10)" /><ellipse cx="22" cy="6" rx="12" ry="40" transform="rotate(30 22 6)" fill="#3b8f4a" /><ellipse cx="0" cy="-8" rx="13" ry="46" fill="#2a7138" /><ellipse cx="-8" cy="12" rx="9" ry="30" transform="rotate(-10 -8 12)" fill="#46a257" /></g>
        <path d="M-22 44 H22 L17 78 H-17 Z" fill="#fff" stroke="#e5ddcf" />
      </g>
      {/* books */}
      <g>
        <rect x="40" y="188" width="150" height="34" rx="4" fill="#1d4a86" /><rect x="46" y="194" width="140" height="22" rx="2" fill="#f4ecd9" />
        <rect x="34" y="156" width="150" height="34" rx="4" fill="#b4562a" /><rect x="40" y="162" width="140" height="22" rx="2" fill="#f4ecd9" />
        <rect x="46" y="124" width="140" height="34" rx="4" fill="#27508a" /><rect x="52" y="130" width="130" height="22" rx="2" fill="#f4ecd9" />
      </g>
      {/* mug */}
      <g>
        <path d="M190 150 H262 V214 a22 22 0 0 1 -22 22 H212 a22 22 0 0 1 -22 -22 Z" fill="#fff" stroke="#e3dccd" />
        <path d="M262 168 a22 22 0 0 1 0 44" fill="none" stroke="#fff" strokeWidth="9" />
        <circle cx="226" cy="192" r="16" fill="#14284b" />
        <path d="M218 196 q8 -10 16 0 M226 186 v14" stroke="#f5b95a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function OpenBook({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 150" className={className} aria-hidden="true" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" opacity="0.55">
      <path d="M110 30 C88 14 50 12 14 22 V124 C50 114 88 116 110 132 Z" fill="#fff" fillOpacity="0.08" />
      <path d="M110 30 C132 14 170 12 206 22 V124 C170 114 132 116 110 132 Z" fill="#fff" fillOpacity="0.14" />
      <path d="M26 36 C56 30 82 32 100 42 M26 54 C56 48 82 50 100 60 M26 72 C56 66 82 68 100 78 M26 90 C56 84 82 86 100 96" strokeOpacity="0.6" />
      <path d="M120 42 C138 32 164 30 194 36 M120 60 C138 50 164 48 194 54 M120 78 C138 68 164 66 194 72" strokeOpacity="0.6" />
      <path d="M110 30 V132" />
    </svg>
  );
}

export function MapArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 220" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="220" fill="#edeff3" />
      <g fill="#f8efe3"><path d="M0 120 L150 90 L190 160 L40 220 L0 220 Z" /><path d="M220 0 L400 0 L400 70 L260 60 Z" /></g>
      <g fill="#dfe9d9"><path d="M250 150 L400 120 L400 220 L300 220 Z" /></g>
      <g stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none"><path d="M-10 60 L410 100" /><path d="M170 -10 L210 230" /><path d="M-10 180 L300 150" /></g>
      <g stroke="#d8dbe3" strokeWidth="2" fill="none"><path d="M90 0 V220 M300 0 V220 M0 140 H400" /></g>
    </svg>
  );
}
