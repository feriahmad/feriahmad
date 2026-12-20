// Design tokens: "Cloud & SRE Mission Control" — obsidian slate, signal emerald, cloud cyan & amber telemetry.

// Radius tokens (concentric: tile = card - pad, chip = tile - inset).
export const R = { card: 24, pad: 14, tile: 10, inset: 6, chip: 4, cell: 2 };
R.tile = R.card - R.pad;
R.chip = R.tile - R.inset;

export const GUTTER = 8;
export const GUTTER_Y = 8;
export const ROW = 900;

// Brand palette (Cloud / SRE Telemetry).
export const PAL = {
  ink: "#0B1117",
  paper: "#F1F5F9",
  blue: "#0284C7",      // Cloud Sky
  lime: "#34D399",      // Signal Emerald
  pink: "#F59E0B",      // Amber Gold
  orange: "#EA580C",    // Prometheus Coral
  violet: "#1E293B",    // Night Ops Slate
  lavender: "#38BDF8",  // Telemetry Cyan
  teal: "#14B8A6",      // Mesh Teal
  emeraldDark: "#065F46",
  tealDark: "#0F766E",
};

// Per-card signature colours (high contrast, WCAG >= 4.5:1).
export const LOUD = {
  hero: { bg: "#0B1117", fg: "#F8FAFC", sub: "#94A3B8", accent: "#34D399" },
  stats: { bg: "#0369A1", fg: "#F0F9FF", sub: "#BAE6FD", accent: "#34D399" },
  activity: { bg: "#F59E0B", fg: "#0B1117", sub: "#451A03", accent: "#0B1117" },
  languages: { bg: "#1E293B", fg: "#F8FAFC", sub: "#CBD5E1", accent: "#38BDF8" },
  wakatime: { bg: "#EA580C", fg: "#FFF7ED", sub: "#FED7AA", accent: "#FDE047" },
  history: { bg: "#065F46", fg: "#ECFDF5", sub: "#A7F3D0", accent: "#FBBF24" },
  oss: { bg: "#0F766E", fg: "#F0FDFA", sub: "#99F6E4", accent: "#FBBF24" },
  footer: { bg: "#0B1117", fg: "#F8FAFC", sub: "#94A3B8", accent: "#34D399" },
};

// Neutral architectural surfaces per GitHub theme.
export const THEMES = {
  light: {
    name: "light",
    surface: "#F4F7FB",
    stroke: "#DCE4EE",
    tile: "#FFFFFF",
    text: "#0F172A",
    muted: "#475569",
    faint: "#64748B",
    track: "#DCE4EE",
  },
  dark: {
    name: "dark",
    surface: "#0F172A",
    stroke: "#1E293B",
    tile: "#162033",
    text: "#F1F5F9",
    muted: "#94A3B8",
    faint: "#64748B",
    track: "#1E293B",
  },
};

export const GROUP = {
  sre: { shape: "#10B981", light: "#059669", dark: "#34D399" },
  experience: { shape: "#0EA5E9", light: "#0284C7", dark: "#38BDF8" },
  education: { shape: "#14B8A6", light: "#0F766E", dark: "#2DD4BF" },
  stack: { shape: "#F59E0B", light: "#B45309", dark: "#FBBF24" },
  projects: { shape: "#10B981", light: "#059669", dark: "#34D399" },
  shipped: { shape: "#38BDF8", light: "#0284C7", dark: "#38BDF8" },
  writing: { shape: "#F97316", light: "#C2410C", dark: "#FB923C" },
  connect: { shape: "#10B981", light: "#059669", dark: "#34D399" },
  now: { shape: "#34D399", light: "#059669", dark: "#34D399" },
  more: { shape: "#0EA5E9", light: "#0284C7", dark: "#38BDF8" },
};
export const accentText = (group, t) => GROUP[group][t.name];

export const CYCLE = ["#10B981", "#0EA5E9", "#F59E0B", "#14B8A6", "#F97316", "#38BDF8"];
