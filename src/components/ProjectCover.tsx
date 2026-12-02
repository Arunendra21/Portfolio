// One consistent, on-brand cover per project: a line illustration of what the
// project actually does, drawn in the accent colour over a faint grid.
// Pure SVG + CSS, so it themes with light/dark and animates on card hover.

export type CoverKind = "codeorbit" | "scholarsynth" | "nms" | "clairoute" | "worsegpu" | "moneymitra";

const A = "rgb(var(--accent))";
const A2 = "rgb(var(--accent) / 0.35)";
const A1 = "rgb(var(--accent) / 0.15)";
const L = "rgb(var(--line))";
const S = "rgb(var(--subtle))";

function CodeOrbit() {
  // Activity heatmap + an orbit ring with a satellite
  const cells = [];
  for (let c = 0; c < 22; c++)
    for (let r = 0; r < 7; r++) {
      const v = (Math.sin(c * 1.7 + r * 2.3) + Math.cos(c * 0.6 - r)) / 2;
      const o = v > 0.6 ? 1 : v > 0.2 ? 0.6 : v > -0.3 ? 0.28 : 0.1;
      cells.push(<rect key={`${c}-${r}`} x={70 + c * 15} y={118 + r * 15} width="11" height="11" rx="2.5" fill={A} opacity={o} className="cv-cell" style={{ transitionDelay: `${c * 18}ms` }} />);
    }
  return (
    <>
      {cells}
      <g className="cv-spin" style={{ transformOrigin: "490px 170px" }}>
        <ellipse cx="490" cy="170" rx="92" ry="34" fill="none" stroke={A2} strokeWidth="1.5" transform="rotate(-18 490 170)" />
        <circle cx="578" cy="142" r="6" fill={A} />
      </g>
      <circle cx="490" cy="170" r="26" fill={A1} stroke={A} strokeWidth="1.5" />
      <path d="M480 170l7 7 14-15" fill="none" stroke={A} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function ScholarSynth() {
  // A paper with highlighted lines turning into structured insight chips
  return (
    <>
      <rect x="110" y="60" width="190" height="240" rx="10" fill="rgb(var(--surface))" stroke={L} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <rect key={i} x="130" y={88 + i * 19} width={[150, 120, 140, 90, 150, 130, 100, 145, 115, 70][i]} height="6" rx="3" fill={[2, 5, 7].includes(i) ? A : S} opacity={[2, 5, 7].includes(i) ? 0.85 : 0.3} />
      ))}
      <text x="250" y="290" fontFamily="ui-serif, Georgia, serif" fontSize="30" fill={A} opacity="0.8">∑</text>
      {[0, 1, 2].map((i) => (
        <g key={i} className="cv-slide" style={{ transitionDelay: `${i * 80}ms` }}>
          <path d={`M302 ${133 + i * 38} C 350 ${133 + i * 38}, 350 ${120 + i * 55}, 392 ${120 + i * 55}`} fill="none" stroke={A2} strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="396" y={104 + i * 55} width="150" height="34" rx="8" fill={A1} stroke={A2} />
          <rect x="410" y={117 + i * 55} width={[80, 100, 64][i]} height="7" rx="3.5" fill={A} />
        </g>
      ))}
    </>
  );
}

function Nms() {
  // Network topology: core switch linked to devices, with a live metric line
  const nodes = [
    [190, 110], [190, 250], [320, 70], [450, 110], [450, 250], [320, 290],
  ];
  return (
    <>
      {nodes.map(([x, y], i) => (
        <line key={i} x1="320" y1="180" x2={x} y2={y} stroke={A2} strokeWidth="1.5" className="cv-dash" />
      ))}
      <rect x="290" y="155" width="60" height="50" rx="10" fill={A1} stroke={A} strokeWidth="1.5" />
      <path d="M302 180h36M302 170h36M302 190h36" stroke={A} strokeWidth="1.5" opacity="0.7" />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="15" fill="rgb(var(--surface))" stroke={i === 4 ? "rgb(239 68 68)" : A} strokeWidth="1.5" />
          <circle cx={x} cy={y} r="4" fill={i === 4 ? "rgb(239 68 68)" : A} className={i === 4 ? "cv-blink" : ""} />
        </g>
      ))}
      <polyline points="500,300 520,290 540,296 560,270 580,280 600,250" fill="none" stroke={A} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Clairoute() {
  // One prompt, three model tiers; the cheap path is taken, escalation dashed
  return (
    <>
      <rect x="80" y="160" width="110" height="40" rx="10" fill={A1} stroke={A} strokeWidth="1.5" />
      <rect x="96" y="176" width="60" height="8" rx="4" fill={A} />
      {[
        { y: 90, label: "Haiku", on: true },
        { y: 180, label: "Sonnet", on: false },
        { y: 270, label: "Opus", on: false },
      ].map((t, i) => (
        <g key={t.label}>
          <path d={`M190 180 C 290 180, 300 ${t.y}, 400 ${t.y}`} fill="none" stroke={t.on ? A : A2} strokeWidth={t.on ? 2 : 1.5} strokeDasharray={t.on ? undefined : "5 5"} className={t.on ? "cv-draw" : ""} />
          <rect x="400" y={t.y - 20} width="150" height="40" rx="10" fill={t.on ? A1 : "rgb(var(--surface))"} stroke={t.on ? A : L} strokeWidth="1.5" />
          <text x="420" y={t.y + 5} fontFamily="var(--font-mono), monospace" fontSize="14" fill={t.on ? A : S}>{t.label}</text>
          <text x="520" y={t.y + 5} fontFamily="var(--font-mono), monospace" fontSize="12" fill={S}>{"$".repeat(i + 1)}</text>
        </g>
      ))}
    </>
  );
}

function WorseGpu() {
  // Memory blocks: allocated, free and fragmented, plus a leak marker
  const blocks = [
    [70, 60, 1], [134, 40, 0.15], [178, 90, 1], [272, 24, 0.15], [300, 70, 0.6], [374, 30, 0.15], [408, 110, 1], [522, 48, 0.15],
  ];
  return (
    <>
      <text x="70" y="120" fontFamily="var(--font-mono), monospace" fontSize="12" fill={S}>VRAM 0x0000</text>
      <text x="570" y="120" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="12" fill={S}>0xFFFF</text>
      <rect x="66" y="134" width="508" height="64" rx="10" fill="none" stroke={L} />
      {blocks.map(([x, w, o], i) => (
        <rect key={i} x={x} y="142" width={w - 4} height="48" rx="6" fill={A} opacity={o} className="cv-grow" style={{ transitionDelay: `${i * 40}ms` }} />
      ))}
      <path d="M318 208 v26" stroke="rgb(239 68 68)" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="318" y="252" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="12" fill="rgb(239 68 68)">leak</text>
      <rect x="70" y="242" width="12" height="12" rx="3" fill={A} />
      <text x="90" y="252" fontFamily="var(--font-mono), monospace" fontSize="12" fill={S}>allocated</text>
      <rect x="170" y="242" width="12" height="12" rx="3" fill={A} opacity="0.15" />
      <text x="190" y="252" fontFamily="var(--font-mono), monospace" fontSize="12" fill={S}>free</text>
    </>
  );
}

function MoneyMitra() {
  // Voice waveform flowing into a memory store with a consent check
  const bars = Array.from({ length: 26 }, (_, i) => 12 + Math.abs(Math.sin(i * 0.75) * 46) + (i % 3) * 6);
  return (
    <>
      {bars.map((h, i) => (
        <rect key={i} x={80 + i * 12} y={180 - h / 2} width="6" height={h} rx="3" fill={A} opacity={0.35 + (i % 4) * 0.15} className="cv-wave" style={{ animationDelay: `${i * 60}ms` }} />
      ))}
      <path d="M400 180h50" stroke={A2} strokeWidth="1.5" strokeDasharray="4 4" />
      <ellipse cx="510" cy="138" rx="50" ry="14" fill={A1} stroke={A} strokeWidth="1.5" />
      <path d="M460 138v84c0 8 22 14 50 14s50-6 50-14v-84" fill={A1} stroke={A} strokeWidth="1.5" />
      <path d="M460 180c0 8 22 14 50 14s50-6 50-14" fill="none" stroke={A2} strokeWidth="1.5" />
      <circle cx="560" cy="240" r="16" fill="rgb(var(--surface))" stroke={A} strokeWidth="1.5" />
      <path d="M552 240l6 6 10-11" fill="none" stroke={A} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const ART: Record<CoverKind, () => JSX.Element> = {
  codeorbit: CodeOrbit,
  scholarsynth: ScholarSynth,
  nms: Nms,
  clairoute: Clairoute,
  worsegpu: WorseGpu,
  moneymitra: MoneyMitra,
};

export default function ProjectCover({ kind, title }: { kind: CoverKind; title: string }) {
  const Art = ART[kind];
  return (
    <div className="cover relative aspect-[16/9] overflow-hidden border-b border-line bg-elevated">
      <svg viewBox="0 0 640 360" className="absolute inset-0 h-full w-full" role="img" aria-label={`${title} illustration`}>
        <defs>
          <pattern id={`grid-${kind}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke={L} strokeWidth="0.75" />
          </pattern>
          <radialGradient id={`glow-${kind}`} cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.16" />
            <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill={`url(#grid-${kind})`} opacity="0.6" />
        <rect width="640" height="360" fill={`url(#glow-${kind})`} />
        <g className="cover-art">
          <Art />
        </g>
      </svg>
    </div>
  );
}
