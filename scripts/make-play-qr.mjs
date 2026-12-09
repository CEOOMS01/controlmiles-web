// Olympus Mont Systems LLC - ControlMiles
// scripts/make-play-qr.mjs
//
// Writes public/play-qr.svg: the QR code of the gig app's Google Play listing,
// shown on /app-required for people reading the page on a computer. It is a
// plain file made once here, so the site calls no QR service at runtime.
// Run it again only if the Play link changes:  node scripts/make-play-qr.mjs
//
// The link carries utm_medium=qr so Play Console's acquisition report can
// tell QR installs apart from the button on the same page (utm_medium=button).
//
// 2026-12-09 (user: a QR "in this style", rounded corner eyes and the brand in the
// middle): rounded modules, the three corner eyes in the brand blue, and a clear
// square in the middle where the page lays the ControlMiles logo. Error correction Q
// (25%, 53 modules instead of 61 at H, so the dots stay big enough) still reads with
// the middle covered (about 6% of the code).
import { writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.olimsys.controlmiles" +
  "&referrer=utm_source%3Dcontrolmiles_web%26utm_medium%3Dqr";

const INK = "#211c14";
const EYE = "#2c6c99"; // --lg-blue-deep
const MARGIN = 1; // the white card around it gives the rest of the quiet zone

const qr = QRCode.create(PLAY_URL, { errorCorrectionLevel: "Q" });
const n = qr.modules.size;
const dark = (r, c) => qr.modules.get(r, c) === 1;

// Corner eyes (7x7) are drawn as shapes, not modules.
const eyes = [
  [0, 0],
  [0, n - 7],
  [n - 7, 0],
];
const inEye = (r, c) => eyes.some(([er, ec]) => r >= er && r < er + 7 && c >= ec && c < ec + 7);

// Clear middle for the logo: an odd square of about 22% of the side.
let hole = Math.round(n * 0.22);
if (hole % 2 === 0) hole += 1;
const h0 = (n - hole) / 2;
const inHole = (r, c) => r >= h0 && r < h0 + hole && c >= h0 && c < h0 + hole;

const parts = [];
for (let r = 0; r < n; r++) {
  for (let c = 0; c < n; c++) {
    if (!dark(r, c) || inEye(r, c) || inHole(r, c)) continue;
    parts.push(`<rect x="${c + MARGIN + 0.06}" y="${r + MARGIN + 0.06}" width="0.88" height="0.88" rx="0.3"/>`);
  }
}
const eyeShapes = eyes
  .map(([er, ec]) => {
    const x = ec + MARGIN;
    const y = er + MARGIN;
    return (
      `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.8" fill="none" stroke="${EYE}" stroke-width="1"/>` +
      `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="0.9" fill="${EYE}"/>`
    );
  })
  .join("");

const size = n + MARGIN * 2;
const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" data-modules="${n}" data-hole="${hole}">` +
  `<rect width="${size}" height="${size}" fill="#ffffff"/>` +
  `<g fill="${INK}">${parts.join("")}</g>${eyeShapes}</svg>\n`;

await writeFile(new URL("../public/play-qr.svg", import.meta.url), svg);
console.log(`public/play-qr.svg written: ${n} modules, middle ${hole}x${hole} kept clear, for ${PLAY_URL}`);
