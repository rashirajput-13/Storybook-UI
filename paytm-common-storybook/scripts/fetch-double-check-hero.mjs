/**
 * Download hero raster for Activation double checker (Figma frame "Img 1", node 236:29344)
 * as PNG @2× via Figma REST Images API. Use PNG (not JPG) so alpha blends with
 * `--surface-level-1` behind the illustration.
 *
 * Requires FIGMA_ACCESS_TOKEN or FIGMA_TOKEN (personal access token).
 *
 * Usage (from paytm-common-storybook):
 *   FIGMA_ACCESS_TOKEN=... node scripts/fetch-double-check-hero.mjs
 */
import fs from "fs";
import path from "path";
import os from "os";
import { execFileSync } from "child_process";

const FILE_KEY = "eIa5DhxECirZ91M0nC0p6s";
const NODE_ID = "236:29344";
const SCALE = 2;
const DEST = path.join(
  "src",
  "stories-common",
  "ActivationDoubleChecker",
  "story-assets",
  "double-check-hero.png",
);

function readTokenFile(p) {
  try {
    return fs.readFileSync(p, "utf8").trim();
  } catch {
    return "";
  }
}

const TOKEN =
  process.env.FIGMA_ACCESS_TOKEN ||
  process.env.FIGMA_TOKEN ||
  readTokenFile(path.join(process.cwd(), ".figma-token")) ||
  readTokenFile(path.join(os.homedir(), ".config", "figma-access-token"));

if (!TOKEN) {
  console.error(
    "Set FIGMA_ACCESS_TOKEN, or add a one-line token to paytm-common-storybook/.figma-token (gitignored).\n" +
      "Figma → Settings → Security → Personal access tokens.",
  );
  process.exit(1);
}

const ids = encodeURIComponent(NODE_ID);
const apiUrl = `https://api.figma.com/v1/images/${FILE_KEY}?ids=${ids}&format=png&scale=${SCALE}`;

const res = await fetch(apiUrl, { headers: { "X-Figma-Token": TOKEN } });
const data = await res.json();
if (!res.ok) {
  console.error(data);
  process.exit(1);
}
const imageUrl = data.images?.[NODE_ID];
if (!imageUrl) {
  console.error("No image URL in response", data);
  process.exit(1);
}

let buf;
try {
  const imgRes = await fetch(imageUrl);
  if (!imgRes.ok) throw new Error(String(imgRes.status));
  buf = Buffer.from(await imgRes.arrayBuffer());
} catch {
  buf = execFileSync("curl", ["-sL", imageUrl], { maxBuffer: 20 * 1024 * 1024 });
}

fs.mkdirSync(path.dirname(DEST), { recursive: true });
await fs.promises.writeFile(DEST, buf);
console.log("wrote", path.resolve(DEST), `(${buf.length} bytes)`);
