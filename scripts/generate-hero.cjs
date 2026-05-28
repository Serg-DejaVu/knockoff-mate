const path = require("path");
const sharp = require("/Users/mr/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp");

const out = path.join(__dirname, "..", "public", "hero-capture.png");

const svg = `
<svg width="1200" height="1500" viewBox="0 0 1200 1500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#f6f2e8"/>
      <stop offset="1" stop-color="#d9e3db"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="28" stdDeviation="28" flood-color="#1c2420" flood-opacity="0.22"/>
    </filter>
  </defs>
  <rect width="1200" height="1500" fill="url(#sky)"/>
  <rect x="0" y="1000" width="1200" height="500" fill="#c9bfae"/>
  <rect x="0" y="1075" width="1200" height="130" fill="#9ca891" opacity="0.9"/>
  <g opacity="0.42">
    <rect x="118" y="903" width="390" height="130" rx="30" fill="#6b776d"/>
    <rect x="235" y="800" width="320" height="170" rx="36" fill="#405b68"/>
    <circle cx="215" cy="1038" r="48" fill="#26312e"/>
    <circle cx="462" cy="1038" r="48" fill="#26312e"/>
  </g>
  <g filter="url(#shadow)">
    <rect x="356" y="110" width="488" height="1040" rx="64" fill="#18211d"/>
    <rect x="382" y="150" width="436" height="960" rx="42" fill="#fffaf0"/>
    <rect x="520" y="132" width="160" height="18" rx="9" fill="#2b342f"/>
    <rect x="416" y="190" width="368" height="86" rx="22" fill="#f3c84b"/>
    <text x="446" y="244" font-family="Arial, sans-serif" font-size="34" font-weight="800" fill="#1c2420">Capture job</text>
    <circle cx="744" cy="233" r="22" fill="#1c2420"/>
    <rect x="416" y="315" width="368" height="130" rx="22" fill="#edf4ef" stroke="#d7d0c2"/>
    <text x="442" y="363" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#1c2420">Voice note</text>
    <rect x="442" y="389" width="250" height="18" rx="9" fill="#5d675f" opacity="0.45"/>
    <rect x="442" y="420" width="300" height="12" rx="6" fill="#5d675f" opacity="0.25"/>
    <rect x="416" y="480" width="368" height="300" rx="22" fill="#ffffff" stroke="#d7d0c2"/>
    <text x="442" y="532" font-family="Arial, sans-serif" font-size="25" font-weight="800" fill="#1c2420">AI draft to check</text>
    <rect x="442" y="565" width="272" height="16" rx="8" fill="#1c2420" opacity="0.75"/>
    <rect x="442" y="604" width="310" height="16" rx="8" fill="#1c2420" opacity="0.42"/>
    <rect x="442" y="643" width="228" height="16" rx="8" fill="#1c2420" opacity="0.42"/>
    <rect x="442" y="700" width="122" height="42" rx="10" fill="#9b4e2e" opacity="0.16"/>
    <text x="462" y="728" font-family="Arial, sans-serif" font-size="19" font-weight="800" fill="#9b4e2e">Check</text>
    <rect x="416" y="820" width="170" height="92" rx="20" fill="#2f6f8f"/>
    <text x="454" y="875" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#ffffff">Edit</text>
    <rect x="614" y="820" width="170" height="92" rx="20" fill="#1c2420"/>
    <text x="646" y="875" font-family="Arial, sans-serif" font-size="24" font-weight="800" fill="#ffffff">Save</text>
    <rect x="416" y="955" width="368" height="92" rx="20" fill="#f3c84b"/>
    <text x="486" y="1012" font-family="Arial, sans-serif" font-size="25" font-weight="900" fill="#1c2420">Make quote draft</text>
  </g>
  <g opacity="0.72">
    <rect x="110" y="1180" width="245" height="38" rx="19" fill="#f3c84b"/>
    <rect x="875" y="1180" width="185" height="38" rx="19" fill="#2f6f8f"/>
    <rect x="815" y="1248" width="260" height="38" rx="19" fill="#54745f"/>
  </g>
</svg>`;

sharp(Buffer.from(svg))
  .png({ quality: 92 })
  .toFile(out)
  .then(() => {
    console.log(out);
  });
