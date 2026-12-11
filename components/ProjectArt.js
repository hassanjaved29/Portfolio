// Small vector illustrations used instead of photos.
// Pick one with the `art` field in data/content.js: "video", "brand", "web" or "social".

const W = "rgba(255,255,255,0.28)"; // faint white lines
const WF = "rgba(255,255,255,0.14)"; // faint white fills

const art = {
  // A video editing timeline with a preview window and a playhead
  video: (
    <>
      <rect x="64" y="20" width="192" height="88" rx="8" stroke={W} fill="rgba(34,227,255,0.05)" />
      <circle cx="160" cy="64" r="22" stroke="currentColor" strokeWidth="2" />
      <path d="M153 53 L172 64 L153 75 Z" fill="currentColor" />
      <rect x="24" y="126" width="120" height="12" rx="3" fill="currentColor" opacity="0.6" />
      <rect x="150" y="126" width="90" height="12" rx="3" fill="currentColor" opacity="0.3" />
      <rect x="56" y="144" width="104" height="12" rx="3" fill={WF} />
      <rect x="166" y="144" width="110" height="12" rx="3" fill={WF} />
      <rect x="24" y="162" width="84" height="12" rx="3" fill={WF} />
      <rect x="114" y="162" width="150" height="12" rx="3" fill="currentColor" opacity="0.3" />
      <line x1="150" y1="116" x2="150" y2="182" stroke="currentColor" strokeWidth="2" />
      <path d="M144 112 H156 L150 122 Z" fill="currentColor" />
    </>
  ),

  // A pen-tool curve, a logo mark and color swatches
  brand: (
    <>
      <path d="M36 150 C 52 40, 128 40, 148 124" stroke="currentColor" strokeWidth="2.5" />
      <line x1="36" y1="150" x2="52" y2="90" stroke={W} />
      <line x1="148" y1="124" x2="140" y2="76" stroke={W} />
      <rect x="31" y="145" width="10" height="10" fill="#000" stroke="currentColor" strokeWidth="2" />
      <rect x="143" y="119" width="10" height="10" fill="#000" stroke="currentColor" strokeWidth="2" />
      <circle cx="52" cy="90" r="4" fill="currentColor" />
      <circle cx="140" cy="76" r="4" fill="currentColor" />
      <circle cx="214" cy="70" r="32" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="244" cy="70" r="32" stroke={W} strokeWidth="2.5" />
      <circle cx="199" cy="146" r="13" fill="currentColor" />
      <circle cx="231" cy="146" r="13" fill="currentColor" opacity="0.55" />
      <circle cx="263" cy="146" r="13" fill="currentColor" opacity="0.25" />
      <circle cx="295" cy="146" r="13" fill={WF} />
    </>
  ),

  // A browser window with a hero banner and product cards
  web: (
    <>
      <rect x="30" y="18" width="260" height="164" rx="10" stroke={W} />
      <line x1="30" y1="44" x2="290" y2="44" stroke={W} />
      <circle cx="46" cy="31" r="3" fill={W} />
      <circle cx="58" cy="31" r="3" fill={W} />
      <circle cx="70" cy="31" r="3" fill={W} />
      <rect x="92" y="26" width="130" height="10" rx="5" stroke={W} />
      <rect x="46" y="56" width="228" height="44" rx="5" fill="rgba(34,227,255,0.1)" stroke="currentColor" strokeOpacity="0.5" />
      <rect x="60" y="68" width="84" height="7" rx="3" fill="currentColor" />
      <rect x="60" y="82" width="52" height="5" rx="2" fill={W} />
      <rect x="220" y="70" width="40" height="16" rx="8" fill="currentColor" />
      <rect x="46" y="110" width="68" height="60" rx="5" stroke={W} />
      <rect x="126" y="110" width="68" height="60" rx="5" stroke={W} />
      <rect x="206" y="110" width="68" height="60" rx="5" stroke={W} />
      <rect x="52" y="116" width="56" height="30" rx="3" fill="currentColor" opacity="0.18" />
      <rect x="132" y="116" width="56" height="30" rx="3" fill="currentColor" opacity="0.18" />
      <rect x="212" y="116" width="56" height="30" rx="3" fill="currentColor" opacity="0.18" />
      <rect x="52" y="154" width="34" height="5" rx="2" fill={W} />
      <rect x="132" y="154" width="34" height="5" rx="2" fill={W} />
      <rect x="212" y="154" width="34" height="5" rx="2" fill={W} />
    </>
  ),

  // A phone showing a post, with floating content tiles and a heart
  social: (
    <>
      <rect x="118" y="12" width="84" height="176" rx="14" stroke="currentColor" strokeWidth="2" />
      <line x1="148" y1="22" x2="172" y2="22" stroke={W} strokeWidth="3" strokeLinecap="round" />
      <rect x="128" y="40" width="64" height="64" rx="5" fill="rgba(34,227,255,0.12)" stroke="currentColor" strokeOpacity="0.5" />
      <path d="M153 62 L169 72 L153 82 Z" fill="currentColor" />
      <rect x="128" y="114" width="40" height="5" rx="2" fill={W} />
      <rect x="128" y="126" width="64" height="4" rx="2" fill={WF} />
      <rect x="128" y="136" width="52" height="4" rx="2" fill={WF} />
      <rect x="36" y="48" width="56" height="56" rx="6" stroke={W} />
      <path d="M48 92 L62 72 L72 84 L80 76 L88 92 Z" fill="currentColor" opacity="0.4" />
      <rect x="36" y="114" width="56" height="38" rx="6" stroke={W} />
      <rect x="228" y="38" width="56" height="38" rx="6" stroke={W} />
      <rect x="228" y="86" width="56" height="48" rx="6" stroke={W} />
      <circle cx="256" cy="110" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M252 105 L262 110 L252 115 Z" fill="currentColor" />
      <path d="M255 174 C 240 164 236 156 236 150 A 9 9 0 0 1 255 148 A 9 9 0 0 1 274 150 C 274 156 270 164 255 174 Z" fill="currentColor" />
    </>
  ),

  // A web app dashboard: sidebar, stat cards and a line chart
  webapp: (
    <>
      <rect x="30" y="18" width="260" height="164" rx="10" stroke={W} />
      <line x1="84" y1="18" x2="84" y2="182" stroke={W} />
      <rect x="44" y="34" width="28" height="6" rx="3" fill="currentColor" />
      <rect x="44" y="52" width="28" height="6" rx="3" fill={WF} />
      <rect x="44" y="70" width="28" height="6" rx="3" fill={WF} />
      <rect x="44" y="88" width="28" height="6" rx="3" fill={WF} />
      <rect x="98" y="34" width="56" height="34" rx="5" stroke={W} />
      <rect x="162" y="34" width="56" height="34" rx="5" stroke={W} />
      <rect x="226" y="34" width="52" height="34" rx="5" stroke={W} />
      <rect x="106" y="42" width="24" height="5" rx="2" fill="currentColor" opacity="0.7" />
      <rect x="170" y="42" width="24" height="5" rx="2" fill={W} />
      <rect x="234" y="42" width="24" height="5" rx="2" fill={W} />
      <rect x="106" y="53" width="34" height="7" rx="3" fill={WF} />
      <rect x="170" y="53" width="34" height="7" rx="3" fill={WF} />
      <rect x="234" y="53" width="30" height="7" rx="3" fill={WF} />
      <rect x="98" y="80" width="180" height="88" rx="6" stroke={W} />
      <path d="M108 150 L134 130 L158 138 L186 110 L214 120 L242 96 L268 104 L268 160 L108 160 Z" fill="currentColor" opacity="0.12" stroke="none" />
      <path d="M108 150 L134 130 L158 138 L186 110 L214 120 L242 96 L268 104" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="186" cy="110" r="3.5" fill="currentColor" />
      <circle cx="242" cy="96" r="3.5" fill="currentColor" />
      <line x1="108" y1="160" x2="268" y2="160" stroke={WF} />
    </>
  ),

  // Two phone screens with a list view and a confirmation card, plus code brackets
  app: (
    <>
      <rect x="70" y="22" width="86" height="156" rx="14" stroke="currentColor" strokeWidth="2" />
      <line x1="100" y1="32" x2="126" y2="32" stroke={W} strokeWidth="3" strokeLinecap="round" />
      <rect x="82" y="46" width="40" height="6" rx="3" fill="currentColor" />
      <circle cx="92" cy="76" r="6" fill="currentColor" opacity="0.5" />
      <rect x="104" y="70" width="40" height="5" rx="2" fill={W} />
      <rect x="104" y="79" width="28" height="4" rx="2" fill={WF} />
      <circle cx="92" cy="104" r="6" fill="currentColor" opacity="0.35" />
      <rect x="104" y="98" width="40" height="5" rx="2" fill={W} />
      <rect x="104" y="107" width="28" height="4" rx="2" fill={WF} />
      <circle cx="92" cy="132" r="6" fill="currentColor" opacity="0.2" />
      <rect x="104" y="126" width="40" height="5" rx="2" fill={W} />
      <rect x="104" y="135" width="28" height="4" rx="2" fill={WF} />
      <rect x="82" y="152" width="62" height="16" rx="8" fill="currentColor" />
      <rect x="176" y="40" width="86" height="140" rx="14" stroke={W} />
      <rect x="188" y="58" width="62" height="50" rx="6" fill="rgba(34,227,255,0.12)" stroke="currentColor" strokeOpacity="0.5" />
      <circle cx="219" cy="83" r="11" stroke="currentColor" strokeWidth="2" />
      <path d="M213.5 83 L217.5 87 L225 78.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="188" y="120" width="44" height="5" rx="2" fill={W} />
      <rect x="188" y="132" width="62" height="4" rx="2" fill={WF} />
      <rect x="188" y="142" width="50" height="4" rx="2" fill={WF} />
      <path d="M272 30 L262 40 L272 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M288 30 L298 40 L288 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M284 28 L276 52" stroke={W} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

export default function ProjectArt({ name, label }) {
  return (
    <svg
      className="art"
      viewBox="0 0 320 200"
      fill="none"
      strokeWidth="1.5"
      role="img"
      aria-label={label}
    >
      {art[name] || art.web}
    </svg>
  );
}
