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
import { writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.olimsys.controlmiles" +
  "&referrer=utm_source%3Dcontrolmiles_web%26utm_medium%3Dqr";

const svg = await QRCode.toString(PLAY_URL, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 2,
  color: { dark: "#211c14", light: "#ffffff" },
});

await writeFile(new URL("../public/play-qr.svg", import.meta.url), svg);
console.log("public/play-qr.svg written for", PLAY_URL);
