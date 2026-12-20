import { text, anim, shapes, deco, sq } from "../render/svg.mjs";
import { fit } from "../render/fonts.mjs";
import { LOUD, PAL, R } from "../render/theme.mjs";
import { W, arrow, icon } from "./kit.mjs";
import { readFileSync } from "node:fs";

const C = LOUD.footer;
const SOCIAL = JSON.parse(readFileSync(new URL("../../assets/icons/socials.json", import.meta.url), "utf8"));

export function tiles({ profile }) {
  const li = profile.socials.find((s) => s.icon === "linkedin")?.url;
  const buttons = [
    ["email", "Email me", `mailto:${profile.email}`, true],
    ["website", "Portfolio", profile.website],
    ["linkedin", "LinkedIn", li],
    profile.cv && ["cv", "Download CV", profile.cv],
  ].filter((b) => b && b[2]);
  const slot = buttons.length === 4 ? "quarter" : "third";
  return [
    { key: "footer", slot: "full", href: `mailto:${profile.email}`, alt: "Ship reliable infra together", draw: () => draw(profile) },
    ...buttons.map(([ic, lab, href, primary]) => ({ key: `cta-${ic}`, slot, group: "cta", href, alt: lab, draw: () => button(ic, lab, primary, slot) })),
  ];
}

function draw(profile) {
  const w = W.full, h = 280, P = R.pad + 22;
  let b = anim(text(P, P + 12, `$ ssh ${profile.handle}@${profile.website.replace(/^https?:\/\//, "")}`, { f: "mono", size: 11.5, fill: C.accent }), "rise");
  const s = fit("Ship reliable infra", "display", 68, 580);
  b += anim(text(P - 3, P + 32 + s * 0.8, "Ship reliable infra", { f: "display", size: s, fill: C.fg }), "rise");
  b += anim(text(P - 3, P + 32 + s * 0.8 + s * 0.96, "together.", { f: "display", size: s, fill: C.accent }), "rise");
  b += anim(text(P, h - P + 6, `${profile.email}  ·  ${profile.website.replace(/^https?:\/\//, "")}`, { f: "mono", size: 12, fill: C.sub }), "fade");
  b += anim(text(w - P, h - P + 6, "Auto-updated daily via GitHub Actions", { f: "mono", size: 10, fill: "#64748B", anchor: "end" }), "fade");

  // Blueprint radar + telemetry nodes
  let decor = "";
  for (let x = 580; x < w; x += 28) decor += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#34D399" stroke-opacity=".06" stroke-width="1"/>`;
  for (let y = 0; y < h; y += 28) decor += `<line x1="580" y1="${y}" x2="${w}" y2="${y}" stroke="#34D399" stroke-opacity=".06" stroke-width="1"/>`;
  decor +=
    deco(shapes.blob(w - 130, 130, 150, "#0284C7", 0.35), "fade", 0) +
    deco(shapes.rings(w - 130, 130, 44, "#34D399", 4, 24, 1.3, 0.28), "spin", 0.2) +
    deco(`<circle cx="${w - 130}" cy="130" r="14" fill="#10B981"/><circle class="pulse" style="animation-delay:.9s" cx="${w - 130}" cy="130" r="14" fill="#10B981"/>`, "pop", 0.35) +
    deco(shapes.dots(w - 280, 36, 5, 3, 14, "#38BDF8", 1.8, 0.35), "fade", 0.4) +
    shapes.grain(w, h, 0.05);
  return { w, h, body: b, decor, bg: C.bg, stroke: "#1E293B", title: "Ship reliable infra together" };
}

function button(ic, lab, primary, slot) {
  const w = W[slot], h = 58;
  const fill = primary ? "#10B981" : "#111827", fg = primary ? PAL.ink : PAL.paper;
  let b = anim(icon(SOCIAL[ic] || SOCIAL.website, 22, 17, 24, fg), "pop");
  b += anim(text(56, 35.5, lab, { f: "display", size: 16.5, fill: fg }), "rise");
  b += anim(arrow(w - 16 - 30, 14, { fill: primary ? PAL.ink : "#10B981", color: primary ? "#34D399" : PAL.ink, s: 30 }), "pop");
  return { w, h, body: b, bg: fill, stroke: primary ? undefined : "#1E293B", r: h / 2, title: lab };
}
