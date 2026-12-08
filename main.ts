// Scene-Locked remake: continuity bible.
// Identity card first, because character drift is the failure mode.
// Shot grammar second, so framing never has to be reinvented.
// Pipeline third, with every numeric setting a stranger needs.
// One unbroken sound bed fourth; restarting audio breaks the spell.
// Six beats last, lane to porch, with an overlay QC gate.
// Revised in-session to fit the 1-1000 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sections: string[] = [
  "1 ID verbatim: 'Milo round orange tabby, head:body 1:2, short legs, cream chest/paws, tail-tip, spine stripe, green eyes, red ribbon+tag; hex cream lantern, black ribs, warm core; cut-paper/ink, indigo night, rain, 16:9.' Neg: extra cat, new stripes, collar, daylight, text.",
  "2 SHOT=[ID]+verb+place+'Milo left-third, lantern right, eye-level locked cam, pan, sole warm light.'",
  "3 PIPE: sheet>milo.png; Midjourney keyframe --cref milo.png --cw 90 --sref style.png --sw 250 --seed 4417 --ar 16:9; Runway Gen-4 i2v 5s pan-right low-motion; last frame=next first; Topaz 2x/24fps; 1 indigo-amber LUT, no regrade.",
  "4 SOUND 1x30s bed, no restart: rain -16dB, hum 180Hz -28dB rising with glow, music-box E-G-A :00/:10/:20, splash/step, no dialogue, meow :27 only, 12f fades.",
  "5 S1 lane finds lantern; S2 awnings nudges upright/flickers; S3 steps drags by ribbon; S4 bridge shields wind; S5 alley rain eases/glow steadies; S6 porch dawn curls round halo/meow. QC overlay S1/S6: same cat/ribbon/lantern or rerun.",
];

function assemble(parts: string[]): string {
  const joined = parts.join("\n");
  return joined;
}

function assertGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${count}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("entry must be trimmed and non-empty");
  }
  return count;
}

const entry = assemble(sections);
const chars = assertGate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
