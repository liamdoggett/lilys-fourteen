const GEM_DEFS = `
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <defs>
    <radialGradient id="gem-gloss" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
      <stop offset="26%" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="52%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.4"/>
    </radialGradient>
    <linearGradient id="gem-facet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.2"/>
    </linearGradient>
  </defs>
</svg>`;

const SPARKLES = `
    <g class="spark" opacity="0">
      <path d="M50 18 L52.4 28 L62 30.4 L52.4 32.8 L50 42.8 L47.6 32.8 L38 30.4 L47.6 28 Z" fill="#fff"/>
    </g>
    <circle class="spark" cx="72" cy="40" r="2.2" fill="#fff" opacity="0"/>
    <circle class="spark" cx="30" cy="58" r="1.7" fill="#fff" opacity="0"/>`;

const GEM_SHAPES = {
  round: `
    <circle cx="50" cy="50" r="42" fill="currentColor"/>
    <circle cx="50" cy="50" r="42" fill="url(#gem-gloss)"/>
    <polygon points="50,10 66,34 50,44 34,34" fill="#fff" opacity=".62"/>
    <polygon points="50,90 34,66 50,56 66,66" fill="#000" opacity=".18"/>
    <polygon points="10,50 34,34 44,50 34,66" fill="#fff" opacity=".28"/>
    <polygon points="90,50 66,34 56,50 66,66" fill="#000" opacity=".16"/>
    <circle cx="50" cy="50" r="11" fill="#fff" opacity=".22"/>
    <ellipse class="glint" cx="36" cy="30" rx="11" ry="6.5" fill="#fff" transform="rotate(-28 36 30)"/>
    <circle class="glint" cx="68" cy="62" r="2.4" fill="#fff" opacity=".85"/>
    ${SPARKLES}`,
  square: `
    <polygon points="24,8 76,8 92,24 92,76 76,92 24,92 8,76 8,24" fill="currentColor"/>
    <polygon points="24,8 76,8 92,24 92,76 76,92 24,92 8,76 8,24" fill="url(#gem-gloss)"/>
    <polygon points="34,34 66,34 66,66 34,66" fill="#fff" opacity=".2"/>
    <polygon points="24,8 50,34 8,24" fill="#fff" opacity=".62"/>
    <polygon points="76,8 92,24 66,34" fill="#fff" opacity=".35"/>
    <polygon points="8,76 34,66 24,92" fill="#000" opacity=".18"/>
    <polygon points="76,92 66,66 92,76" fill="#000" opacity=".24"/>
    <ellipse class="glint" cx="32" cy="26" rx="10" ry="5.5" fill="#fff" transform="rotate(-18 32 26)"/>
    ${SPARKLES}`,
  heart: `
    <path d="M50 88 C18 64 8 46 16 32 C24 18 40 20 50 34 C60 20 76 18 84 32 C92 46 82 64 50 88Z" fill="currentColor"/>
    <path d="M50 88 C18 64 8 46 16 32 C24 18 40 20 50 34 C60 20 76 18 84 32 C92 46 82 64 50 88Z" fill="url(#gem-gloss)"/>
    <path d="M50 36 C40 24 24 26 21 38 C19 48 30 56 50 70 C38 54 34 46 39 38 C43 32 48 32 50 36Z" fill="#fff" opacity=".38"/>
    <ellipse class="glint" cx="30" cy="34" rx="7" ry="4.5" fill="#fff" transform="rotate(-28 30 34)"/>
    ${SPARKLES}`,
  star: `
    <polygon points="50,4 61.5,36.5 96,36.5 68,57.5 78.5,92 50,72 21.5,92 32,57.5 4,36.5 38.5,36.5" fill="currentColor"/>
    <polygon points="50,4 61.5,36.5 96,36.5 68,57.5 78.5,92 50,72 21.5,92 32,57.5 4,36.5 38.5,36.5" fill="url(#gem-gloss)"/>
    <polygon points="50,24 57,42 76,42 61,54 67,72 50,61 33,72 39,54 24,42 43,42" fill="#fff" opacity=".32"/>
    <ellipse class="glint" cx="38" cy="32" rx="7" ry="4" fill="#fff" transform="rotate(-24 38 32)"/>
    ${SPARKLES}`,
  marquise: `
    <path d="M50 5 C76 28 90 50 50 95 C10 72 10 28 50 5Z" fill="currentColor"/>
    <path d="M50 5 C76 28 90 50 50 95 C10 72 10 28 50 5Z" fill="url(#gem-gloss)"/>
    <path d="M50 12 L50 88" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
    <path d="M28 50 C36 34 44 22 50 12 C44 30 36 42 28 50Z" fill="#fff" opacity=".35"/>
    <ellipse class="glint" cx="38" cy="32" rx="7" ry="4" fill="#fff" transform="rotate(-36 38 32)"/>
    ${SPARKLES}`,
  triangle: `
    <polygon points="50,8 94,88 6,88" fill="currentColor"/>
    <polygon points="50,8 94,88 6,88" fill="url(#gem-gloss)"/>
    <polygon points="50,36 74,82 26,82" fill="#fff" opacity=".18"/>
    <polygon points="50,8 50,36 26,82 6,88" fill="#fff" opacity=".22"/>
    <polygon points="50,8 74,40 94,88" fill="#000" opacity=".12"/>
    <ellipse class="glint" cx="40" cy="30" rx="8" ry="4.5" fill="#fff" transform="rotate(-18 40 30)"/>
    ${SPARKLES}`,
  oval: `
    <ellipse cx="50" cy="50" rx="28" ry="44" fill="currentColor"/>
    <ellipse cx="50" cy="50" rx="28" ry="44" fill="url(#gem-gloss)"/>
    <ellipse cx="42" cy="34" rx="10" ry="16" fill="#fff" opacity=".28"/>
    <ellipse class="glint" cx="38" cy="28" rx="7" ry="4" fill="#fff" transform="rotate(-24 38 28)"/>
    <circle class="glint" cx="62" cy="68" r="2.2" fill="#fff" opacity=".8"/>
    ${SPARKLES}`,
};

const LAYOUTS = {
  invite: [
    { type: "triangle", color: "#10b981", x: "1%", y: "1%", size: 48, rot: "-24deg" },
    { type: "heart", color: "#e11d78", x: "14%", y: "1%", size: 40, rot: "6deg" },
    { type: "round", color: "#38bdf8", x: "30%", y: "0%", size: 30, hide: true },
    { type: "star", color: "#f0c014", x: "72%", y: "1%", size: 38, rot: "8deg" },
    { type: "oval", color: "#c084fc", x: "58%", y: "0%", size: 32, rot: "14deg", hide: true },
    { type: "triangle", color: "#14b8a6", x: "86%", y: "1%", size: 40, rot: "18deg" },
    { type: "heart", color: "#fb7185", x: "92%", y: "8%", size: 34, rot: "-10deg" },
    { type: "square", color: "#3b82f6", x: "2%", y: "12%", size: 52 },
    { type: "round", color: "#f43f5e", x: "18%", y: "13%", size: 28, hide: true },
    { type: "star", color: "#c084fc", x: "8%", y: "22%", size: 30, rot: "-18deg" },
    { type: "round", color: "#ef3340", x: "84%", y: "11%", size: 40 },
    { type: "marquise", color: "#fbbf24", x: "72%", y: "16%", size: 32, rot: "28deg" },
    { type: "oval", color: "#67e8f9", x: "90%", y: "20%", size: 44, rot: "18deg" },
    { type: "heart", color: "#f472b6", x: "1%", y: "24%", size: 36, rot: "-12deg" },
    { type: "triangle", color: "#a3e635", x: "14%", y: "28%", size: 30, rot: "20deg" },
    { type: "marquise", color: "#22d3ee", x: "0%", y: "34%", size: 38, rot: "-28deg" },
    { type: "round", color: "#f59e0b", x: "20%", y: "36%", size: 26, hide: true },
    { type: "square", color: "#818cf8", x: "78%", y: "30%", size: 34, rot: "6deg" },
    { type: "triangle", color: "#34d399", x: "90%", y: "32%", size: 36, rot: "12deg" },
    { type: "star", color: "#fb923c", x: "4%", y: "42%", size: 32, rot: "16deg" },
    { type: "square", color: "#6d5efc", x: "87%", y: "40%", size: 44 },
    { type: "round", color: "#fbbf24", x: "2%", y: "48%", size: 34 },
    { type: "oval", color: "#2dd4bf", x: "18%", y: "46%", size: 28, rot: "-8deg", hide: true },
    { type: "heart", color: "#f472b6", x: "0%", y: "54%", size: 36, rot: "-8deg" },
    { type: "round", color: "#4ade80", x: "82%", y: "48%", size: 42 },
    { type: "star", color: "#fde047", x: "70%", y: "42%", size: 28, rot: "22deg", hide: true },
    { type: "marquise", color: "#e879f9", x: "91%", y: "50%", size: 36, rot: "36deg" },
    { type: "oval", color: "#a78bfa", x: "9%", y: "54%", size: 32, rot: "-16deg" },
    { type: "triangle", color: "#06b6d4", x: "26%", y: "56%", size: 26, rot: "-6deg", hide: true },
    { type: "heart", color: "#ff2d95", x: "85%", y: "58%", size: 50, rot: "8deg" },
    { type: "round", color: "#7dd3fc", x: "1%", y: "62%", size: 50 },
    { type: "square", color: "#60a5fa", x: "15%", y: "64%", size: 28, rot: "8deg", hide: true },
    { type: "star", color: "#f97316", x: "74%", y: "60%", size: 32, rot: "-20deg" },
    { type: "round", color: "#be123c", x: "64%", y: "54%", size: 24, hide: true },
    { type: "marquise", color: "#2dd4bf", x: "91%", y: "66%", size: 40, rot: "40deg" },
    { type: "star", color: "#e879f9", x: "6%", y: "70%", size: 38, rot: "-12deg" },
    { type: "oval", color: "#fcd34d", x: "20%", y: "72%", size: 30, rot: "12deg", hide: true },
    { type: "heart", color: "#fb7185", x: "38%", y: "68%", size: 26, rot: "4deg", hide: true },
    { type: "round", color: "#fb923c", x: "52%", y: "74%", size: 28, hide: true },
    { type: "triangle", color: "#f43f5e", x: "68%", y: "68%", size: 32, rot: "-14deg", hide: true },
    { type: "square", color: "#8b5cf6", x: "80%", y: "74%", size: 30, rot: "-4deg" },
    { type: "round", color: "#84cc16", x: "0%", y: "80%", size: 48 },
    { type: "star", color: "#38bdf8", x: "14%", y: "78%", size: 28, rot: "10deg" },
    { type: "heart", color: "#ec4899", x: "10%", y: "86%", size: 34, rot: "14deg" },
    { type: "marquise", color: "#a855f7", x: "28%", y: "82%", size: 28, rot: "-22deg", hide: true },
    { type: "oval", color: "#38bdf8", x: "46%", y: "86%", size: 34, rot: "8deg", hide: true },
    { type: "round", color: "#ef4444", x: "58%", y: "80%", size: 26, hide: true },
    { type: "triangle", color: "#10b981", x: "72%", y: "84%", size: 32, rot: "16deg" },
    { type: "square", color: "#4f46e5", x: "3%", y: "91%", size: 38 },
    { type: "star", color: "#a3e635", x: "24%", y: "93%", size: 30, rot: "6deg" },
    { type: "heart", color: "#f9a8d4", x: "42%", y: "94%", size: 28, rot: "-8deg" },
    { type: "triangle", color: "#0f9f8f", x: "60%", y: "91%", size: 36, rot: "4deg" },
    { type: "round", color: "#f59e0b", x: "84%", y: "88%", size: 40 },
    { type: "oval", color: "#f472b6", x: "92%", y: "78%", size: 30, rot: "-6deg" },
    { type: "star", color: "#fde68a", x: "90%", y: "94%", size: 28, rot: "18deg" },
  ],
  host: [
    { type: "triangle", color: "#10b981", x: "2%", y: "8%", size: 46, rot: "-18deg" },
    { type: "star", color: "#f0c014", x: "80%", y: "6%", size: 48, rot: "12deg" },
    { type: "round", color: "#ef3340", x: "92%", y: "18%", size: 36 },
    { type: "oval", color: "#c084fc", x: "70%", y: "14%", size: 32, rot: "10deg" },
    { type: "heart", color: "#ff2d95", x: "90%", y: "42%", size: 50, rot: "8deg" },
    { type: "oval", color: "#67e8f9", x: "-1%", y: "36%", size: 40, rot: "-12deg" },
    { type: "square", color: "#818cf8", x: "14%", y: "48%", size: 30, rot: "8deg" },
    { type: "round", color: "#4ade80", x: "4%", y: "62%", size: 44 },
    { type: "star", color: "#e879f9", x: "78%", y: "58%", size: 34, rot: "-8deg" },
    { type: "marquise", color: "#22d3ee", x: "94%", y: "64%", size: 36, rot: "30deg" },
    { type: "square", color: "#3b82f6", x: "86%", y: "70%", size: 42 },
    { type: "heart", color: "#fb7185", x: "6%", y: "78%", size: 34, rot: "12deg" },
    { type: "triangle", color: "#14b8a6", x: "12%", y: "84%", size: 36, rot: "10deg" },
    { type: "round", color: "#f59e0b", x: "88%", y: "86%", size: 32 },
  ],
};

function mountGems(id, layout) {
  const root = document.getElementById(id);
  const gems = LAYOUTS[layout];
  if (!root || !gems) return;

  root.innerHTML = GEM_DEFS + gems
    .map((gem, index) => {
      const shape = GEM_SHAPES[gem.type] || GEM_SHAPES.round;
      const delay = `${(index * 0.29) % 2.8}s`;
      const bob = `${(3.6 + (index % 7) * 0.35).toFixed(2)}s`;
      const spark = `${(1.8 + (index % 5) * 0.28).toFixed(2)}s`;
      const flash = `${(2.4 + (index % 6) * 0.4).toFixed(2)}s`;
      const sparkDelay = `${((index * 0.47) % 2.6).toFixed(2)}s`;
      return `<span class="gem${gem.hide ? " hide-sm" : ""}" style="left:${gem.x};top:${gem.y};--rot:${gem.rot || "0deg"};--size:${gem.size}px;--bob:${bob};--spark:${spark};--flash:${flash};color:${gem.color};animation-delay:${delay}"><svg viewBox="0 0 100 100" aria-hidden="true" style="--spark:${spark};--flash:${flash}">${shape.replaceAll('class="glint"', `class="glint" style="animation-delay:${delay}"`).replaceAll('class="spark"', `class="spark" style="animation-delay:${sparkDelay}"`)}</svg></span>`;
    })
    .join("");
}
