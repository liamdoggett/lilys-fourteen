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
    <circle class="glint" cx="68" cy="62" r="2.4" fill="#fff" opacity=".85"/>`,
  square: `
    <polygon points="24,8 76,8 92,24 92,76 76,92 24,92 8,76 8,24" fill="currentColor"/>
    <polygon points="24,8 76,8 92,24 92,76 76,92 24,92 8,76 8,24" fill="url(#gem-gloss)"/>
    <polygon points="34,34 66,34 66,66 34,66" fill="#fff" opacity=".2"/>
    <polygon points="24,8 50,34 8,24" fill="#fff" opacity=".62"/>
    <polygon points="76,8 92,24 66,34" fill="#fff" opacity=".35"/>
    <polygon points="8,76 34,66 24,92" fill="#000" opacity=".18"/>
    <polygon points="76,92 66,66 92,76" fill="#000" opacity=".24"/>
    <ellipse class="glint" cx="32" cy="26" rx="10" ry="5.5" fill="#fff" transform="rotate(-18 32 26)"/>`,
  heart: `
    <path d="M50 88 C18 64 8 46 16 32 C24 18 40 20 50 34 C60 20 76 18 84 32 C92 46 82 64 50 88Z" fill="currentColor"/>
    <path d="M50 88 C18 64 8 46 16 32 C24 18 40 20 50 34 C60 20 76 18 84 32 C92 46 82 64 50 88Z" fill="url(#gem-gloss)"/>
    <path d="M50 36 C40 24 24 26 21 38 C19 48 30 56 50 70 C38 54 34 46 39 38 C43 32 48 32 50 36Z" fill="#fff" opacity=".38"/>
    <ellipse class="glint" cx="30" cy="34" rx="7" ry="4.5" fill="#fff" transform="rotate(-28 30 34)"/>`,
  star: `
    <polygon points="50,4 61.5,36.5 96,36.5 68,57.5 78.5,92 50,72 21.5,92 32,57.5 4,36.5 38.5,36.5" fill="currentColor"/>
    <polygon points="50,4 61.5,36.5 96,36.5 68,57.5 78.5,92 50,72 21.5,92 32,57.5 4,36.5 38.5,36.5" fill="url(#gem-gloss)"/>
    <polygon points="50,24 57,42 76,42 61,54 67,72 50,61 33,72 39,54 24,42 43,42" fill="#fff" opacity=".32"/>
    <ellipse class="glint" cx="38" cy="32" rx="7" ry="4" fill="#fff" transform="rotate(-24 38 32)"/>`,
  marquise: `
    <path d="M50 5 C76 28 90 50 50 95 C10 72 10 28 50 5Z" fill="currentColor"/>
    <path d="M50 5 C76 28 90 50 50 95 C10 72 10 28 50 5Z" fill="url(#gem-gloss)"/>
    <path d="M50 12 L50 88" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
    <path d="M28 50 C36 34 44 22 50 12 C44 30 36 42 28 50Z" fill="#fff" opacity=".35"/>
    <ellipse class="glint" cx="38" cy="32" rx="7" ry="4" fill="#fff" transform="rotate(-36 38 32)"/>`,
  triangle: `
    <polygon points="50,8 94,88 6,88" fill="currentColor"/>
    <polygon points="50,8 94,88 6,88" fill="url(#gem-gloss)"/>
    <polygon points="50,36 74,82 26,82" fill="#fff" opacity=".18"/>
    <polygon points="50,8 50,36 26,82 6,88" fill="#fff" opacity=".22"/>
    <polygon points="50,8 74,40 94,88" fill="#000" opacity=".12"/>
    <ellipse class="glint" cx="40" cy="30" rx="8" ry="4.5" fill="#fff" transform="rotate(-18 40 30)"/>`,
};

const LAYOUTS = {
  invite: [
    { type: "triangle", color: "#10b981", x: "-2%", y: "0%", size: 54, rot: "-24deg" },
    { type: "heart", color: "#e11d78", x: "18%", y: "2%", size: 46, rot: "6deg" },
    { type: "star", color: "#f0c014", x: "78%", y: "1%", size: 48, rot: "10deg" },
    { type: "triangle", color: "#14b8a6", x: "92%", y: "0%", size: 44, rot: "18deg", hide: true },
    { type: "square", color: "#3b82f6", x: "2%", y: "14%", size: 62 },
    { type: "round", color: "#ef3340", x: "88%", y: "12%", size: 48, hide: true },
    { type: "marquise", color: "#22d3ee", x: "91%", y: "22%", size: 52, rot: "34deg" },
    { type: "square", color: "#6d5efc", x: "90%", y: "40%", size: 52, hide: true },
    { type: "round", color: "#4ade80", x: "86%", y: "48%", size: 46 },
    { type: "heart", color: "#ff2d95", x: "84%", y: "58%", size: 60, rot: "8deg" },
    { type: "round", color: "#7dd3fc", x: "-1%", y: "52%", size: 64 },
    { type: "star", color: "#e879f9", x: "8%", y: "64%", size: 46, rot: "-12deg" },
    { type: "round", color: "#84cc16", x: "-3%", y: "78%", size: 58 },
    { type: "square", color: "#4f46e5", x: "4%", y: "90%", size: 46, hide: true },
    { type: "triangle", color: "#0f9f8f", x: "28%", y: "90%", size: 44, rot: "4deg", hide: true },
    { type: "round", color: "#f59e0b", x: "78%", y: "93%", size: 44, hide: true },
  ],
  host: [
    { type: "triangle", color: "#10b981", x: "2%", y: "8%", size: 46, rot: "-18deg" },
    { type: "star", color: "#f0c014", x: "80%", y: "6%", size: 48, rot: "12deg" },
    { type: "heart", color: "#ff2d95", x: "90%", y: "42%", size: 50, rot: "8deg" },
    { type: "round", color: "#4ade80", x: "4%", y: "62%", size: 44 },
    { type: "square", color: "#3b82f6", x: "86%", y: "70%", size: 42, hide: true },
  ],
};

function mountGems(id, layout) {
  const root = document.getElementById(id);
  const gems = LAYOUTS[layout];
  if (!root || !gems) return;

  root.innerHTML = GEM_DEFS + gems
    .map((gem, index) => {
      const shape = GEM_SHAPES[gem.type] || GEM_SHAPES.round;
      const delay = `${(index * 0.37) % 3.2}s`;
      return `<span class="gem${gem.hide ? " hide-sm" : ""}" style="left:${gem.x};top:${gem.y};--rot:${gem.rot || "0deg"};--size:${gem.size}px;color:${gem.color};animation-delay:${delay}"><svg viewBox="0 0 100 100" aria-hidden="true">${shape}</svg></span>`;
    })
    .join("");
}
