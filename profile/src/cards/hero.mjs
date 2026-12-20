import { text, label, anim, sq, pill, shapes, deco, id } from "../render/svg.mjs";
import { width, fit, truncate } from "../render/fonts.mjs";
import { LOUD, PAL, R } from "../render/theme.mjs";
import { W } from "./kit.mjs";

const C = LOUD.hero;

export function tiles({ profile }) {
  return [{ key: "hero", slot: "full", href: profile.website, alt: `${profile.name}, ${profile.headline}`, draw: () => draw(profile) }];
}

// Architectural blueprint grid + stylized Kubernetes/Cloud cluster topology on the right side.
function clusterTopology(w, h) {
  let g = "";
  // Subtle blueprint grid on right half
  for (let x = 540; x < w; x += 28) g += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#38BDF8" stroke-opacity=".06" stroke-width="1"/>`;
  for (let y = 0; y < h; y += 28) g += `<line x1="540" y1="${y}" x2="${w}" y2="${y}" stroke="#38BDF8" stroke-opacity=".06" stroke-width="1"/>`;

  // Hub-and-spoke cluster mesh
  const hub = { x: 726, y: 215 };
  const nodes = [
    { x: 626, y: 120, tag: "K8S", col: "#38BDF8" },
    { x: 822, y: 132, tag: "GITOPS", col: "#34D399" },
    { x: 610, y: 292, tag: "IAC", col: "#FBBF24" },
    { x: 816, y: 314, tag: "OBS", col: "#14B8A6" },
    { x: 718, y: 356, tag: "CDN", col: "#FB923C" },
  ];

  g += deco(shapes.blob(hub.x, hub.y, 175, "#0284C7", 0.3), "fade", 0);
  g += deco(shapes.blob(hub.x + 40, hub.y - 40, 110, "#10B981", 0.22), "fade", 0.1);
  g += deco(shapes.rings(hub.x, hub.y, 52, "#34D399", 3, 28, 1.1, 0.16), "spin", 0.25);

  // Mesh edges
  nodes.forEach((n) => {
    g += `<line x1="${hub.x}" y1="${hub.y}" x2="${n.x}" y2="${n.y}" stroke="${n.col}" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  });
  // Peer edges
  g += `<line x1="${nodes[0].x}" y1="${nodes[0].y}" x2="${nodes[1].x}" y2="${nodes[1].y}" stroke="#94A3B8" stroke-opacity=".18" stroke-width="1"/>`;
  g += `<line x1="${nodes[2].x}" y1="${nodes[2].y}" x2="${nodes[4].x}" y2="${nodes[4].y}" stroke="#94A3B8" stroke-opacity=".18" stroke-width="1"/>`;
  g += `<line x1="${nodes[3].x}" y1="${nodes[3].y}" x2="${nodes[4].x}" y2="${nodes[4].y}" stroke="#94A3B8" stroke-opacity=".18" stroke-width="1"/>`;

  // Worker nodes
  nodes.forEach((n, i) => {
    const pw = width(n.tag, "mono", 9.5) + 22;
    const nx = n.x - pw / 2, ny = n.y - 13;
    const chip = sq(nx, ny, pw, 26, { r: "pill", fill: "#111B27", stroke: n.col }) +
      `<circle cx="${nx + 10}" cy="${n.y}" r="3" fill="${n.col}"/>` +
      text(nx + 18, n.y + 3.5, n.tag, { f: "mono", size: 9.5, fill: "#E2E8F0" });
    g += deco(chip, "pop", 0.25 + i * 0.08);
  });

  // Control plane hub
  const hubMarkup =
    `<circle cx="${hub.x}" cy="${hub.y}" r="30" fill="#0F172A" stroke="#34D399" stroke-width="2"/>` +
    `<circle class="pulse" style="animation-delay:1s" cx="${hub.x}" cy="${hub.y}" r="22" fill="none" stroke="#34D399" stroke-width="1.5"/>` +
    text(hub.x, hub.y + 4, "SRE", { f: "mono", size: 13, fill: "#34D399", anchor: "middle" });
  g += deco(hubMarkup, "pop", 0.15);
  return g;
}

function draw(profile) {
  const w = W.full, h = 408, P = 36;
  const textW = 500;
  let b = "";

  // Terminal prompt top bar
  b += anim(text(P, P + 12, `$ whoami  ·  ${profile.handle}@kangdeploy`, { f: "mono", size: 11.5, fill: C.accent }), "rise");

  // Stacked two-tone display name
  const [first, ...rest] = profile.name.split(" ");
  const size = Math.min(fit(first, "display", 82, textW), fit(rest.join(" "), "display", 82, textW));
  const y1 = P + 34 + size * 0.82, y2 = y1 + size * 0.92;
  b += anim(text(P - 2, y1, first, { f: "display", size, fill: C.fg }), "rise");
  const cid = id("nm");
  const last = text(P - 2, y2, rest.join(" "), { f: "display", size, fill: C.accent });
  const lw = width(rest.join(" "), "display", size);
  b += anim(
    last +
      `<linearGradient id="${cid}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
      `<clipPath id="${cid}">${last}</clipPath><g clip-path="url(#${cid})"><rect class="shine" style="--to:${(lw + 260).toFixed(0)}px;animation-delay:.9s" x="${P - 180}" y="${y2 - size}" width="140" height="${size * 1.2}" fill="url(#${cid}g)" transform="skewX(-18)"/></g>`,
    "rise"
  );

  // Headline + tagline
  let y = y2 + 40;
  b += anim(text(P, y, profile.headline, { f: "displaySemi", size: 23, fill: C.fg }), "rise");
  y += 24;
  b += anim(text(P, y, truncate(profile.tagline, "regular", 14.5, textW + 20), { size: 14.5, fill: C.sub }), "rise");

  // Current role pill
  y += 22;
  const roles = profile.current?.role && profile.current?.company
    ? [`${profile.current.role} @ ${profile.current.company.replace(/\s*\(.*\)$/, "")}`]
    : (profile.experience || []).filter((e) => !e.end).map((e) => `${e.role} @ ${e.company.replace(/\s*\(.*\)$/, "")}`);
  let px = P;
  for (const r of roles) {
    const p = pill(0, 0, r, { f: "semibold", size: 12, h: 30, upper: false, padX: 14, fill: "#162033", color: C.fg, stroke: "#26354D" });
    if (px + p.w > textW + 40) break;
    b += anim(p.markup, "rise", px, y);
    px += p.w + 8;
  }

  // Bottom meta bar
  const metaY = h - P + 4;
  let x = P;
  [profile.location, profile.website.replace(/^https?:\/\//, ""), profile.email].forEach((it, i) => {
    if (i) { b += anim(`<circle cx="${x + 7}" cy="${metaY - 4}" r="2" fill="${C.accent}"/>`, "fade"); x += 22; }
    b += anim(text(x, metaY, it, { f: "mono", size: 11.5, fill: C.sub }), "fade");
    x += width(it, "mono", 11.5) + 6;
  });

  // Operational status pill, top right
  const statusText = `OPERATIONAL · ${profile.availability.toUpperCase()}`;
  const av = pill(0, 0, statusText, { size: 9.5, h: 28, fill: "#10B981", color: PAL.ink, padX: 14 });
  const avW = av.w + 14;
  const avMarkup = sq(0, 0, avW, 28, { r: "pill", fill: "#10B981" }) +
    `<circle cx="15" cy="14" r="3.8" fill="${PAL.ink}"/><circle class="pulse" style="animation-delay:1.2s" cx="15" cy="14" r="3.8" fill="${PAL.ink}"/>` +
    label(26, 17.5, statusText, { fill: PAL.ink, size: 9.5 });
  b += anim(avMarkup, "pop", w - P - avW, P - 4, 0.3);

  const decor = clusterTopology(w, h) + shapes.grain(w, h, 0.05);
  return { w, h, body: b, decor, bg: C.bg, stroke: "#1E293B", title: `${profile.name}, ${profile.headline}` };
}
