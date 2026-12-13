/**
 * Generates the botanical SVG placeholder artwork used across the site.
 * Run with: node tools/make-placeholders.js
 *
 * Swap any of these .svg files for real photography by dropping a .jpg/.webp
 * with the same name into /assets — the HTML references stay the same.
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "assets");

const C = {
  gold: "#C09B3F",
  goldSoft: "#D9BE7A",
  pink: "#F6C6D0",
  pinkDeep: "#EFA9B8",
  blue: "#C5E3F6",
  blueDeep: "#A9D4F0",
  cream: "#FDFBF7",
  white: "#FFFFFF",
  ink: "#3A4750",
};

/* ---------------------------------------------------------------- motifs */

function petals(r, fill, stroke, sw = 2.4) {
  let s = "";
  for (let i = 0; i < 6; i++) {
    s += `<ellipse cx="0" cy="${(-r * 0.62).toFixed(1)}" rx="${(r * 0.36).toFixed(
      1
    )}" ry="${(r * 0.55).toFixed(1)}" transform="rotate(${i * 60})" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  }
  return s;
}

function flower(cx, cy, r, fill = C.pink, stroke = C.gold) {
  return `<g transform="translate(${cx} ${cy})">${petals(r, fill, stroke)}<circle r="${(
    r * 0.26
  ).toFixed(1)}" fill="${C.gold}"/></g>`;
}

function bud(cx, cy, r, fill = C.blue, stroke = C.gold) {
  return `<g transform="translate(${cx} ${cy})"><path d="M0 ${-r} C ${r * 0.9} ${-r * 0.3} ${
    r * 0.7
  } ${r} 0 ${r} C ${-r * 0.7} ${r} ${-r * 0.9} ${-r * 0.3} 0 ${-r} Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/><path d="M0 ${-r * 0.6} L0 ${r * 0.6}" stroke="${stroke}" stroke-width="1.6" fill="none"/></g>`;
}

function leaf(len, w, fill = "none", stroke = C.gold, sw = 2.2) {
  return `<path d="M0 0 C ${w} ${-len * 0.35} ${w} ${-len * 0.75} 0 ${-len} C ${-w} ${
    -len * 0.75
  } ${-w} ${-len * 0.35} 0 0 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/><path d="M0 0 L0 ${-len}" stroke="${stroke}" stroke-width="1.4" fill="none" opacity=".7"/>`;
}

function sprig(cx, cy, scale = 1, angle = 0, fill = C.blue) {
  const leaves = [];
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const y = -110 * t;
    const side = i % 2 ? 1 : -1;
    leaves.push(
      `<g transform="translate(${(side * 10).toFixed(1)} ${y.toFixed(
        1
      )}) rotate(${side * 45}) scale(${(1 - t * 0.45).toFixed(2)})">${leaf(46, 17, i % 3 ? "none" : fill)}</g>`
    );
  }
  return `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})">
    <path d="M0 0 C 4 -40 -4 -75 0 -118" stroke="${C.gold}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${leaves.join("")}
    ${flower(0, -132, 26, C.pink)}
  </g>`;
}

function bouquet(cx, cy, scale = 1) {
  const stems = [-34, -17, 0, 17, 34];
  const heights = [-96, -122, -140, -118, -92];
  const fills = [C.pink, C.blue, C.pinkDeep, C.blueDeep, C.pink];
  let s = `<g transform="translate(${cx} ${cy}) scale(${scale})">`;
  stems.forEach((dx, i) => {
    s += `<path d="M0 0 C ${dx * 0.3} -40 ${dx * 0.8} ${heights[i] * 0.6} ${dx} ${
      heights[i]
    }" stroke="${C.gold}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  });
  stems.forEach((dx, i) => {
    s += flower(dx, heights[i], i === 2 ? 34 : 26, fills[i]);
  });
  s += `<g transform="translate(-46 -34) rotate(-38)">${leaf(58, 20, C.blue)}</g>`;
  s += `<g transform="translate(46 -34) rotate(38)">${leaf(58, 20, C.blue)}</g>`;
  s += `<path d="M-26 6 C -14 26 14 26 26 6" stroke="${C.gold}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s += `</g>`;
  return s;
}

function vase(cx, cy, scale = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M-40 -6 C -46 44 -30 76 0 76 C 30 76 46 44 40 -6 Z" fill="${C.white}" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-40 -6 L40 -6" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-30 22 C -14 34 14 34 30 22" stroke="${C.blueDeep}" stroke-width="2" fill="none"/>
    <path d="M-16 -6 C -20 -50 -34 -74 -44 -92" stroke="${C.gold}" stroke-width="2.2" fill="none"/>
    <path d="M16 -6 C 20 -50 34 -74 44 -92" stroke="${C.gold}" stroke-width="2.2" fill="none"/>
    <path d="M0 -6 C 0 -50 0 -80 0 -104" stroke="${C.gold}" stroke-width="2.2" fill="none"/>
    ${flower(-46, -100, 24, C.pink)}
    ${flower(46, -100, 24, C.blue)}
    ${flower(0, -118, 30, C.pinkDeep)}
    <g transform="translate(-30 -46) rotate(-40)">${leaf(44, 15)}</g>
    <g transform="translate(30 -46) rotate(40)">${leaf(44, 15)}</g>
  </g>`;
}

function cake(cx, cy, scale = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <rect x="-84" y="-6" width="168" height="78" rx="10" fill="${C.white}" stroke="${C.gold}" stroke-width="2.6"/>
    <rect x="-64" y="-56" width="128" height="52" rx="10" fill="${C.cream}" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-64 -6 C -46 6 -30 -8 -14 4 C 2 16 20 -6 36 4 C 50 12 58 0 64 -6 L64 -6 L-64 -6 Z" fill="${C.pink}" stroke="${C.gold}" stroke-width="2"/>
    <path d="M-64 30 L64 30" stroke="${C.blueDeep}" stroke-width="2" stroke-dasharray="6 7"/>
    ${flower(-40, -70, 20, C.pink)}
    ${flower(0, -78, 24, C.blue)}
    ${flower(42, -70, 20, C.pinkDeep)}
  </g>`;
}

function cupcake(cx, cy, scale = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M-50 6 L50 6 L34 74 L-34 74 Z" fill="${C.cream}" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-30 14 L-22 66 M-10 14 L-6 66 M10 14 L6 66 M30 14 L22 66" stroke="${C.gold}" stroke-width="1.5" opacity=".6" fill="none"/>
    <path d="M-54 6 C -56 -30 -30 -52 0 -52 C 30 -52 56 -30 54 6 Z" fill="${C.pink}" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-38 -12 C -24 -30 24 -30 38 -12" stroke="${C.gold}" stroke-width="1.8" fill="none" opacity=".7"/>
    ${flower(0, -64, 22, C.blue)}
  </g>`;
}

function loaf(cx, cy, scale = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M-92 44 C -96 -14 -56 -46 0 -46 C 56 -46 96 -14 92 44 Z" fill="${C.cream}" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-50 -14 L-34 -34 M-14 -24 L2 -44 M22 -18 L38 -38" stroke="${C.gold}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <path d="M-92 44 L92 44" stroke="${C.gold}" stroke-width="2.6"/>
    ${flower(58, -44, 20, C.pink)}
    <g transform="translate(-64 -34) rotate(-30)">${leaf(40, 14, C.blue)}</g>
  </g>`;
}

function croissant(cx, cy, scale = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M-78 24 C -66 -30 -26 -54 0 -54 C 26 -54 66 -30 78 24 C 56 8 34 0 0 0 C -34 0 -56 8 -78 24 Z" fill="${C.cream}" stroke="${C.gold}" stroke-width="2.6"/>
    <path d="M-40 -6 C -34 -30 -22 -44 -14 -50 M0 -8 L0 -54 M40 -6 C 34 -30 22 -44 14 -50" stroke="${C.gold}" stroke-width="1.8" fill="none" opacity=".75"/>
    ${flower(0, -76, 20, C.pinkDeep)}
  </g>`;
}

/* --------------------------------------------------------------- canvas */

function svg(w, h, body, opts = {}) {
  const { top = C.cream, bottom = C.blue, caption = "", captionY = null } = opts;
  const cy = captionY == null ? h - 54 : captionY;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${top}"/>
      <stop offset="1" stop-color="${bottom}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.38" r="0.6">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <rect x="16" y="16" width="${w - 32}" height="${h - 32}" fill="none" stroke="${C.gold}" stroke-width="1.4" opacity="0.5"/>
  <rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="${C.gold}" stroke-width="0.8" opacity="0.3"/>
${body}
  ${
    caption
      ? `<text x="${w / 2}" y="${cy}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.round(
          w * 0.026
        )}" letter-spacing="${Math.round(w * 0.006)}" fill="${C.gold}" opacity="0.95">${caption}</text>`
      : ""
  }
</svg>
`;
}

/* --------------------------------------------------------------- output */

const files = {
  "hero.svg": svg(
    1600,
    900,
    `${bouquet(800, 640, 1.5)}
     ${sprig(360, 700, 1.15, -14, C.blue)}
     ${sprig(1240, 700, 1.15, 14, C.pink)}
     ${vase(250, 470, 0.85)}
     ${cupcake(1360, 560, 0.85)}`,
    { top: C.cream, bottom: C.blue, caption: "FRESHLY CUT · FRESHLY BAKED" }
  ),

  "about.svg": svg(
    1200,
    900,
    `${vase(600, 560, 1.6)}
     ${sprig(300, 740, 1.3, -18, C.pink)}
     ${sprig(900, 740, 1.3, 18, C.blue)}`,
    { top: C.blue, bottom: C.cream, caption: "HAND-ARRANGED IN OUR STUDIO" }
  ),

  "sub-hero.svg": svg(
    1600,
    800,
    `${bouquet(430, 560, 1.15)}
     ${bouquet(800, 530, 1.35)}
     ${bouquet(1170, 560, 1.15)}
     <path d="M180 720 L1420 720" stroke="${C.gold}" stroke-width="2" opacity=".5"/>`,
    { top: C.cream, bottom: C.blueDeep, caption: "WEEKLY FLOWER SUBSCRIPTIONS" }
  ),

  "sub-home.svg": svg(
    900,
    700,
    `${vase(450, 430, 1.5)}
     <path d="M170 596 L730 596" stroke="${C.gold}" stroke-width="2.5" opacity=".7"/>`,
    { top: C.cream, bottom: C.blue, caption: "FOR THE HOME" }
  ),

  "sub-office.svg": svg(
    900,
    700,
    `${bouquet(450, 470, 1.35)}
     <rect x="170" y="560" width="560" height="14" rx="7" fill="${C.white}" stroke="${C.gold}" stroke-width="2"/>
     <rect x="240" y="574" width="420" height="46" rx="6" fill="${C.cream}" stroke="${C.gold}" stroke-width="2" opacity=".9"/>`,
    { top: C.blue, bottom: C.cream, caption: "FOR THE OFFICE" }
  ),

  "sub-cafe.svg": svg(
    900,
    700,
    `${vase(330, 440, 1.05)}
     ${cupcake(590, 470, 1.05)}
     <path d="M150 600 L750 600" stroke="${C.gold}" stroke-width="2.5" opacity=".7"/>`,
    { top: C.cream, bottom: C.pink, caption: "FOR THE CAFÉ" }
  ),

  "bouquets-hero.svg": svg(
    1600,
    700,
    `${bouquet(420, 500, 1.2)}
     ${bouquet(800, 470, 1.45)}
     ${bouquet(1180, 500, 1.2)}`,
    { top: C.blue, bottom: C.cream, caption: "SIGNATURE BOUQUETS" }
  ),

  "bouquet-1.svg": svg(
    800,
    1000,
    `${bouquet(400, 660, 1.7)}
     ${sprig(200, 880, 1.1, -16, C.pink)}
     ${sprig(600, 880, 1.1, 16, C.blue)}`,
    { top: C.cream, bottom: C.blue, caption: "THE BLUSH GARDEN" }
  ),

  "bouquet-2.svg": svg(
    800,
    1000,
    `<g transform="translate(400 640)">
       <rect x="-190" y="-40" width="380" height="240" rx="26" fill="${C.white}" stroke="${C.gold}" stroke-width="3"/>
       <rect x="-190" y="-40" width="380" height="70" rx="26" fill="${C.pink}" stroke="${C.gold}" stroke-width="3"/>
       <path d="M-190 30 L190 30" stroke="${C.gold}" stroke-width="2.5"/>
       <path d="M-14 30 L-14 200 M14 30 L14 200" stroke="${C.gold}" stroke-width="2.5" opacity=".6"/>
     </g>
     ${bouquet(400, 470, 1.35)}`,
    { top: C.pink, bottom: C.cream, caption: "THE LUXURY BOX" }
  ),

  "bouquet-3.svg": svg(
    800,
    1000,
    `${bouquet(400, 640, 1.65)}
     ${sprig(190, 900, 1.25, -20, C.blue)}
     ${sprig(610, 900, 1.25, 20, C.pink)}`,
    { top: C.blue, bottom: C.cream, caption: "SEASONAL MEADOW" }
  ),

  "bakery-hero.svg": svg(
    1600,
    700,
    `${cake(430, 470, 1.15)}
     ${cupcake(800, 500, 1.3)}
     ${croissant(1170, 490, 1.3)}`,
    { top: C.cream, bottom: C.pink, caption: "BAKED FRESH EVERY MORNING" }
  ),

  "bakery-1.svg": svg(
    800,
    1000,
    `${cupcake(400, 560, 2.1)}
     ${sprig(200, 900, 1.1, -16, C.pink)}
     ${sprig(600, 900, 1.1, 16, C.blue)}`,
    { top: C.pink, bottom: C.cream, caption: "FLORAL CUPCAKES" }
  ),

  "bakery-2.svg": svg(
    800,
    1000,
    `${loaf(400, 560, 1.9)}
     ${croissant(400, 830, 1.6)}`,
    { top: C.cream, bottom: C.blue, caption: "ARTISAN BAKES" }
  ),

  "bakery-3.svg": svg(
    800,
    1000,
    `${cake(400, 580, 2.2)}
     ${sprig(190, 900, 1.15, -18, C.blue)}
     ${sprig(610, 900, 1.15, 18, C.pink)}`,
    { top: C.blue, bottom: C.cream, caption: "CELEBRATION CAKES" }
  ),

  "contact.svg": svg(
    1200,
    800,
    `${vase(380, 500, 1.35)}
     ${cake(830, 470, 1.3)}
     <path d="M170 660 L1030 660" stroke="${C.gold}" stroke-width="2" opacity=".5"/>`,
    { top: C.cream, bottom: C.blue, caption: "VISIT THE STUDIO" }
  ),

  "placeholder-wide.svg": svg(
    1200,
    600,
    `${bouquet(600, 420, 1.2)}`,
    { top: C.blue, bottom: C.cream, caption: "ADD YOUR PHOTO HERE" }
  ),
};

fs.mkdirSync(OUT, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT, name), content, "utf8");
}
console.log(`Wrote ${Object.keys(files).length} SVG placeholders to assets/`);
