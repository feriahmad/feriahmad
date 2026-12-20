// Clickable lists: one SVG per item so the README can wrap each in <a href>.
// Featured projects, recently shipped repos, writing, socials, plus "more" link pills.
import { readFileSync } from "node:fs";
import { text, label, anim, sq, shapes, deco, fmt } from "../render/svg.mjs";
import { truncate, width, wrap } from "../render/fonts.mjs";
import { GROUP, accentText, CYCLE, PAL, R } from "../render/theme.mjs";
import { W, arrow, star, icon, fmtDate } from "./kit.mjs";
import { capCertifications } from "../stats/derive.mjs";

const SOCIAL = JSON.parse(readFileSync(new URL("../../assets/icons/socials.json", import.meta.url), "utf8"));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
const host = (u) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function posts({ profile, stats }) {
  const live = Array.isArray(stats.posts) && stats.posts.length ? stats.posts : null;
  return (live || profile.blog_posts || []).slice(0, 4);
}

// Section header: big display title + small mono note, one accent shape. Not linked unless href.
export function header(key, title, note, group, href) {
  return {
    key: `h-${key}`, slot: "full", href, alt: title, header: true,
    draw: (t) => {
      const w = W.full, h = 84, P = R.pad + 12;
      let b = anim(text(P + 30, 52, title, { f: "display", size: 30, fill: t.text }), "rise");
      if (note) b += anim(text(w - P, 50, note, { f: "mono", size: 11.5, fill: t.faint, anchor: "end" }), "fade");
      b += anim(shapes.sparkle(P + 10, 42, 11, GROUP[group].shape), "spin");
      return { w, h, body: b, bg: t.surface, stroke: t.stroke, title };
    },
  };
}

function projectTile(p, i, live, t) {
  const w = W.half, h = 186, P = R.pad + 8;
  const color = CYCLE[i % CYCLE.length];
  // Architectural left accent bar instead of giant top color block
  let b = anim(sq(R.pad, R.pad, 5, h - R.pad * 2, { r: "pill", fill: color }), "grow");
  const tx = R.pad + 18;
  const repoSlug = p.repo ? `~/${p.repo.split("/")[1]}` : `~/${slug(p.name)}`;
  b += anim(text(tx, P + 12, repoSlug, { f: "mono", size: 10.5, fill: color }), "fade");
  b += anim(arrow(w - P - 26, P - 4, { fill: t.tile, color: t.text, s: 26 }), "pop");

  b += anim(text(tx, P + 44, truncate(p.name, "display", 22, w - tx - P - 36), { f: "display", size: 22, fill: t.text }), "rise");
  wrap(p.description, "regular", 13, w - tx - P, 2).forEach((l, j) => (b += anim(text(tx, P + 70 + j * 19, l, { size: 13, fill: t.muted }), "rise")));

  // Bottom stack pills + live stars
  let sx = tx, sy = h - P - 20;
  const tags = (p.stack || []).slice(0, 3);
  tags.forEach((tag) => {
    const pw = width(tag, "mono", 10) + 18;
    if (sx + pw > w - P - 60) return;
    b += anim(sq(0, 0, pw, 22, { r: "pill", fill: t.tile, stroke: t.stroke }) + text(9, 14.5, tag, { f: "mono", size: 10, fill: t.muted }), "fade", sx, sy);
    sx += pw + 6;
  });
  if (live?.stars > 0) {
    const st = fmt(live.stars);
    const sw = width(st, "mono", 10.5);
    b += anim(star(w - P - sw - 16, sy + 5, t.muted) + text(w - P, sy + 15, st, { f: "mono", size: 10.5, fill: t.muted, anchor: "end" }), "fade");
  }
  const decor = deco(shapes.dots(w - 64, h - 42, 4, 2, 10, color, 1.4, 0.25), "fade", 0.35);
  return { w, h, body: b, decor, bg: t.surface, stroke: t.stroke, title: `${p.name}: ${p.description}` };
}

function repoTile(r, i, t) {
  const w = W.third, h = 108, P = R.pad;
  const acc = GROUP.shipped.shape;
  let b = anim(sq(P, P, 8, 8, { r: "pill", fill: acc }), "pop");
  b += anim(label(P + 16, P + 8, fmtDate(r.pushedAt) || "recent", { fill: t.faint, size: 9.5 }), "fade");
  b += anim(arrow(w - P - 24, P - 6, { fill: t.tile, color: t.text, s: 24 }), "pop");
  b += anim(text(P, 64, truncate(r.name, "display", 18, w - P * 2), { f: "display", size: 18, fill: t.text }), "rise");
  const meta = [r.language, r.stars > 0 ? `★ ${fmt(r.stars)}` : null].filter(Boolean).join("  ·  ") || "repository";
  b += anim(text(P, 88, truncate(meta, "mono", 10.5, w - P * 2), { f: "mono", size: 10.5, fill: accentText("shipped", t) }), "fade");
  return { w, h, body: b, bg: t.surface, stroke: t.stroke, title: `${r.name}${r.description ? `: ${r.description}` : ""}` };
}

function postTile(p, i, t, slot = "half") {
  const w = W[slot], h = 150, P = R.pad + 4;
  const acc = accentText("writing", t);
  let b = anim(label(P, P + 12, fmtDate(p.date?.slice(0, 10)) || "post", { fill: acc, size: 10 }), "rise");
  b += anim(arrow(w - P - 26, P - 4, { fill: t.tile, color: t.text, s: 26 }), "pop");
  wrap(p.title, "display", 19, w - P * 2 - 10, 2).forEach((l, j) => (b += anim(text(P, P + 46 + j * 24, l, { f: "display", size: 19, fill: t.text }), "rise")));
  if (p.description) b += anim(text(P, h - P + 2, truncate(p.description, "regular", 12, w - P * 2 - 44), { size: 12, fill: t.muted }), "fade");
  const decor = deco(shapes.wedge(w, h, 56, GROUP.writing.shape, 180, 270), "drift", 0.3);
  return { w, h, body: b, decor, bg: t.surface, stroke: t.stroke, title: p.title };
}

// Social pill tile: icon + label + handle.
function socialTile(s, t) {
  // Concentric with the pill (r = h/2): circle inset equally on top, left and bottom.
  const w = W.quarter, h = 72, D = 40, I = (h - D) / 2, P = I;
  const d = SOCIAL[s.icon];
  let b = anim(sq(I, I, D, D, { r: D / 2, fill: t.text }) + (d ? icon(d, I + 8, I + 8, 24, t.surface) : ""), "pop");
  b += anim(text(I + D + 12, h / 2 - 2, s.label, { f: "display", size: 16, fill: t.text }), "rise");
  b += anim(text(I + D + 12, h / 2 + 14, truncate(s.handle || host(s.url), "mono", 10, w - I * 2 - D - 16), { f: "mono", size: 10, fill: t.faint }), "fade");
  return { w, h, body: b, bg: t.surface, stroke: t.stroke, r: h / 2, title: s.label };
}

// Linked "more" pill (centered text + arrow), e.g. "+42 more certifications on LinkedIn".
export function morePill(key, str, href, slot = "half", group = "more") {
  return {
    key: `more-${key}`, slot, href, alt: str, group: "more",
    draw: (t) => {
      const w = W[slot], h = 56;
      const acc = accentText(group, t);
      const tw = width(str, "semibold", 14);
      const x = (w - tw - 34) / 2;
      let b = anim(text(x, 34, str, { f: "semibold", size: 14, fill: t.text }), "rise");
      b += anim(arrow(x + tw + 10, 16, { fill: acc, color: t.surface, s: 24 }), "pop");
      return { w, h, body: b, bg: t.surface, stroke: t.stroke, r: h / 2, title: str };
    },
  };
}

export function tiles(ctx) {
  const { profile, stats } = ctx;
  const out = [];

  const projects = profile.projects.slice(0, 6);
  out.push(header("projects", "Infrastructure & DevOps projects", `${projects.length} repos · click a card to open`, "projects"));
  projects.forEach((p, i) => {
    const live = p.repo ? stats.projects?.[p.repo] : null;
    out.push({ key: `project-${slug(p.name)}`, slot: "half", group: "projects", href: p.url || `https://github.com/${p.repo}`, alt: `${p.name}: ${p.description}`, draw: (t) => projectTile(p, i, live, t) });
  });

  const repos = (stats.recentRepos || []).slice(0, 6);
  if (repos.length) {
    out.push(header("shipped", "Recently shipped", "latest pushes · public repos", "shipped", `https://github.com/${profile.handle}?tab=repositories&sort=updated`));
    repos.forEach((r, i) => out.push({ key: `repo-${slug(r.name)}`, slot: "third", group: "shipped", href: r.url || `https://github.com/${profile.handle}/${r.name}`, alt: r.name, draw: (t) => repoTile(r, i, t) }));
  }

  const list = posts(ctx);
  if (list.length) {
    const blog = profile.blog?.url || `${profile.website}/blog`;
    const slot = list.length === 1 ? "full" : "half";
    out.push(header("writing", "Latest writing", host(blog), "writing", blog));
    list.forEach((p, i) => out.push({ key: `post-${slug(p.title)}`, slot, group: "writing", href: p.url, alt: p.title, draw: (t) => postTile(p, i, t, slot) }));
  }

  // certifications overflow + experience on LinkedIn
  const { more } = capCertifications(profile.certifications || [], 2, 8);
  out.push(morePill("certs", more > 0 ? `+${more} more certifications` : "All certifications", profile.linkedin?.certifications || profile.socials.find((s) => s.icon === "linkedin")?.url, "half", "education"));
  out.push(morePill("experience", "Full experience on LinkedIn", profile.linkedin?.experience || profile.socials.find((s) => s.icon === "linkedin")?.url, "half", "experience"));

  out.push(header("connect", "Connect", "say hi anywhere", "connect"));
  profile.socials.forEach((s) => out.push({ key: `social-${s.icon}`, slot: "quarter", group: "socials", href: s.url, alt: s.label, draw: (t) => socialTile(s, t) }));
  out.push({ key: "social-email", slot: "quarter", group: "socials", href: `mailto:${profile.email}`, alt: "Email", draw: (t) => socialTile({ label: "Email", icon: "email", handle: profile.email }, t) });
  return out;
}
