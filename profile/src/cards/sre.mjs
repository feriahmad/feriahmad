import { text, label, anim, tile, sq, rollNumber, shapes, deco } from "../render/svg.mjs";
import { width } from "../render/fonts.mjs";
import { R } from "../render/theme.mjs";
import { W } from "./kit.mjs";

const METRICS = [
  { val: "80", suffix: "%", lab: "CLOUD COST SAVED", sub: "GCP + Cloudflare CDN", dot: "#10B981" },
  { val: "80", suffix: "K+", lab: "PEAK RPS SERVED", sub: "Zero-downtime PPDB", dot: "#0EA5E9" },
  { val: "99.97", suffix: "%", lab: "AVAILABILITY SLO", sub: "Multi-cloud K8s HA", dot: "#14B8A6" },
  { val: "12", suffix: "+", lab: "YEARS IN INFRA", sub: "SRE · DevOps · NetOps", dot: "#F59E0B" },
];

// Production SRE Telemetry strip: 4 live-style metric pods in one architectural row.
export function tiles({ profile }) {
  return [{
    key: "sre",
    slot: "full",
    href: profile.website,
    alt: "Production SRE telemetry: 80% cloud cost saved, 80K+ peak RPS, 99.97% availability SLO, 12+ years in infrastructure",
    draw: (t) => draw(t),
  }];
}

function draw(t) {
  const w = W.full, h = 154, P = R.pad + 6, G = 12;
  const cols = METRICS.length;
  const tw = (w - P * 2 - G * (cols - 1)) / cols;
  const th = h - P * 2 - 22;
  let b = anim(label(P, P + 10, "PRODUCTION TELEMETRY · SLO HIGHLIGHTS", { fill: t.faint, size: 9.5 }), "rise");
  b += anim(text(w - P, P + 10, "cluster: healthy", { f: "mono", size: 9.5, fill: t.name === "dark" ? "#34D399" : "#059669", anchor: "end" }), "fade");

  const ty = P + 22;
  METRICS.forEach((m, i) => {
    const x = P + i * (tw + G);
    let c = tile(0, 0, tw, th, t);
    c += sq(14, 14, 8, 8, { r: "pill", fill: m.dot });
    c += label(28, 21.5, m.lab, { fill: t.faint, size: 9 });
    c += rollNumber(14, 68, m.val, { size: 38, fill: t.text, delay: 0.2 + i * 0.08 });
    const sw = width(m.val, "display", 38) + 4;
    c += text(14 + sw, 68, m.suffix, { f: "display", size: 24, fill: m.dot });
    c += text(14, th - 12, m.sub, { f: "mono", size: 10, fill: t.muted });
    b += anim(c, "rise", x, ty);
  });

  const decor = deco(shapes.dots(w - 110, 10, 5, 2, 10, t.faint, 1.2, 0.25), "fade", 0.3);
  return { w, h, body: b, decor, bg: t.surface, stroke: t.stroke, title: "Production SRE Telemetry & SLO Highlights" };
}
