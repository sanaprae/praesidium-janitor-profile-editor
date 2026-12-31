import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, exportBackupJson, importBackupJson, keepaliveApi } from "./storage";

const KOFI_URL = "https://ko-fi.com/sanaprae";

// Browser-cache keys for the draft/interface fallback. Fully prefixed
// with this editor's name: the static build of this editor shares one
// origin (and one localStorage quota) with the bio editor on GitHub
// Pages, and the Space may share its origin with other Spaces, so no
// key here may be generic enough to collide with another app's. The
// pre-prefix keys ("profile-css-draft:<viewer>" etc.) are read once
// as a migration fallback, then removed.
const cacheDraftKey = (cacheKey: string) =>
  `praesidium-janitor-profile-editor:cache:draft:v1:${cacheKey}`;
const cacheUiKey = (cacheKey: string) =>
  `praesidium-janitor-profile-editor:cache:ui:v1:${cacheKey}`;
import {
  ATMOSPHERE_LABELS,
  BIO_MAX_LENGTH,
  DEFAULT_CONFIG,
  DEFAULT_PREVIEW,
  FONTS,
  PRESETS,
  PRESET_CATEGORIES,
  cleanFollowLabel,
  configWithPresetAtmosphere,
  contrastChecks,
  convertBioHtmlToPlainText,
  detectBioHtml,
  exportBioAndStyleBlock,
  exportCss,
  exportStyleBlock,
  followLabelIssues,
  isDangerousFollowLabel,
  isSeededBio,
  parseBioLine,
  previewCss,
  sanitizeConfig,
  sanitizePreview,
  stripForCustomPreset,
  validateBioAndStyleBlock,
  validateCustomCss,
  validateStyleBlock,
  type CustomPreset,
  type PreviewContent,
  type ProfileConfig,
} from "./profile";
import {
  chubFollowLabelNote,
  chubPreviewCss,
  chubThemeCss,
  chubThemePanelValues,
  exportChubBioAndStyle,
  exportChubStyleBlock,
  validateChubBioAndStyle,
  validateChubCustomCss,
  validateChubStyleBlock,
  type Platform,
} from "./chub";

// ------------------------------------------------------------------ types

type View = "design" | "preview" | "export" | "saved";

interface UiState {
  // Which site the editor is designing for. Draft, bio, and saved
  // designs are kept separately per platform; presets, the wizard,
  // and My presets are shared (the same theme renders to either
  // site's selectors at export).
  platform: Platform;
  view: View;
  openSections: string[];
  previewWidth: "desktop" | "phone";
  signpostDismissed: boolean;
  // Split view (like Praesidium): controls and preview side by side on
  // wide windows, tabs on narrow ones. Off gives the controls the full
  // width and the preview its own tab at any width. Persisted with the
  // rest of the interface state.
  splitView: boolean;
  // Preset browser: search text, category filter, sort, starred
  // presets, and recently applied ones (most recent first, capped).
  presetQuery: string;
  presetCategory: string;
  presetSort: "grouped" | "az";
  favoritePresets: string[];
  recentPresets: string[];
  // Per-preset atmosphere choice, remembered per person: preset name
  // (built-ins) or "mine:<id>" (custom presets) -> atmosphere on?
  // Missing means on (the preset as authored). False applies the same
  // preset with its falling effect removed. Never exported.
  presetAtmosphere: Record<string, boolean>;
}

const DEFAULT_UI: UiState = {
  platform: "janitor",
  view: "design",
  // Progressive disclosure: only the starting point and the most-tweaked
  // section start open; everything else is one tap (or the jump menu).
  openSections: ["Presets", "Bot cards"],
  previewWidth: "desktop",
  signpostDismissed: false,
  splitView: true,
  presetQuery: "",
  presetCategory: "all",
  presetSort: "grouped",
  favoritePresets: [],
  recentPresets: [],
  presetAtmosphere: {},
};

// One undoable state of the design itself. Interface state (view, open
// sections, preview width, split view) is deliberately not part of history.
interface EditorSnapshot {
  config: ProfileConfig;
  preview: PreviewContent;
  designId: number | null;
}

const HISTORY_LIMIT = 100;
// Repeats of the same control within this window (a slider drag, color
// picker scrub, or typing burst) merge into a single undo step.
const COALESCE_MS = 1000;

function sanitizeUi(raw: unknown): UiState {
  if (typeof raw !== "object" || raw === null) return { ...DEFAULT_UI };
  const r = raw as Record<string, unknown>;
  return {
    platform: r.platform === "chub" ? "chub" : "janitor",
    view: (["design", "preview", "export", "saved"] as const).includes(r.view as View)
      ? (r.view as View)
      : "design",
    openSections: Array.isArray(r.openSections)
      ? r.openSections.filter((s): s is string => typeof s === "string").slice(0, 30)
      : [...DEFAULT_UI.openSections],
    previewWidth: r.previewWidth === "phone" ? "phone" : "desktop",
    signpostDismissed: r.signpostDismissed === true,
    splitView: r.splitView !== false,
    presetQuery: typeof r.presetQuery === "string" ? r.presetQuery.slice(0, 80) : "",
    presetCategory: typeof r.presetCategory === "string" ? r.presetCategory : "all",
    presetSort: r.presetSort === "az" ? "az" : "grouped",
    favoritePresets: Array.isArray(r.favoritePresets)
      ? r.favoritePresets.filter((s): s is string => typeof s === "string").slice(0, 60)
      : [],
    recentPresets: Array.isArray(r.recentPresets)
      ? r.recentPresets.filter((s): s is string => typeof s === "string").slice(0, 8)
      : [],
    presetAtmosphere:
      typeof r.presetAtmosphere === "object" && r.presetAtmosphere !== null
        ? Object.fromEntries(
            Object.entries(r.presetAtmosphere as Record<string, unknown>).filter(
              (entry): entry is [string, boolean] => typeof entry[1] === "boolean",
            )
              .slice(0, 120),
          )
        : {},
  };
}

// ------------------------------------------------------- control primitives

function Section({
  title,
  hint,
  open,
  onToggle,
  children,
}: {
  title: string;
  hint?: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section
      id={`section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      className="scroll-mt-2 border-b border-[var(--border)]"
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3 text-left"
      >
        <span>
          <span className="block text-[15px] font-semibold">{title}</span>
          {hint && <span className="block text-xs text-[var(--dim)]">{hint}</span>}
        </span>
        <span aria-hidden className="text-[var(--dim)]">{open ? "▾" : "▸"}</span>
      </button>
      {open && <div className="pb-4">{children}</div>}
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="pr-3 text-sm text-[var(--dim)]">{label}</span>
      <span className="flex items-center">{children}</span>
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const valid = /^#[0-9a-f]{6}$/i.test(value);
  return (
    <Row label={label}>
      <input
        type="text"
        aria-label={`${label} hex value`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mr-2 w-[86px] px-2 py-1 font-mono text-xs"
        spellCheck={false}
      />
      <input
        type="color"
        aria-label={`${label} color picker`}
        value={valid ? value : "#000000"}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-11"
      />
    </Row>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <Row label={label}>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-32 sm:w-40"
      />
      <span className="w-14 text-right font-mono text-xs text-[var(--dim)]">
        {value}
        {unit}
      </span>
    </Row>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  // Flat options, or grouped ones ({ group, options }) rendered as
  // <optgroup> so long lists (surfaces, card designs, patterns) scan
  // by family instead of one alphabetical-ish run.
  options: Array<[string, string] | { group: string; options: Array<[string, string]> }>;
  onChange: (v: string) => void;
}) {
  return (
    <Row label={label}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="max-w-[210px] px-2 py-1.5 text-sm"
      >
        {options.map((o) =>
          Array.isArray(o) ? (
            <option key={o[0]} value={o[0]}>
              {o[1]}
            </option>
          ) : (
            <optgroup key={o.group} label={o.group}>
              {o.options.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </optgroup>
          ),
        )}
      </select>
    </Row>
  );
}

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Row label={label}>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
        className={`relative h-7 w-12 rounded-full transition-colors ${
          value ? "bg-[var(--accent)]" : "bg-[var(--surface-2)] border border-[var(--border)]"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5.5 w-5.5 rounded-full bg-white transition-all ${
            value ? "left-[24px]" : "left-[3px]"
          }`}
          style={{ height: 22, width: 22 }}
        />
      </button>
    </Row>
  );
}

function FontSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const groups = useMemo(() => {
    const map = new Map<string, typeof FONTS>();
    for (const f of FONTS) {
      const arr = map.get(f.group) ?? [];
      arr.push(f);
      map.set(f.group, arr);
    }
    return [...map.entries()];
  }, []);
  return (
    <Row label={label}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="max-w-[210px] px-2 py-1.5 text-sm"
        style={{ fontFamily: value }}
      >
        {groups.map(([group, fonts]) => (
          <optgroup key={group} label={group}>
            {fonts.map((f) => (
              <option key={f.value + f.label} value={f.value} style={{ fontFamily: f.value }}>
                {f.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </Row>
  );
}

const TRANSFORM_OPTIONS: Array<[string, string]> = [
  ["none", "As typed"],
  ["uppercase", "UPPERCASE"],
  ["lowercase", "lowercase"],
  ["capitalize", "Capitalize"],
];

const SURFACE_OPTIONS: Array<
  [string, string] | { group: string; options: Array<[string, string]> }
> = [
  {
    group: "Plain",
    options: [
      ["solid", "Solid"],
      ["vignette", "Vignette (inset shadow)"],
      ["glass", "Glass (frosted, translucent)"],
      ["framed", "Framed (double hairlines)"],
      ["arch", "Arch (elliptical top)"],
    ],
  },
  {
    group: "Paper & objects",
    options: [
      ["scrapbook", "Scrapbook (hard shadow)"],
      ["dossier", "Dossier (scanlines, dashed)"],
      ["folder", "Manila folder (tab, ruled paper)"],
      ["ruled", "Ruled index card"],
      ["label", "Bottle label (parchment, double rules)"],
      ["parchment", "Parchment (flour-dusted, cookie + cake corners)"],
      ["clipped", "Clipped ticket (cut corners, dashed inner frame)"],
      ["ticket", "Ticket stub (perforation, punched holes)"],
      ["poster", "Gig poster (band, halftone, hard shadow)"],
    ],
  },
  {
    group: "Dark & horror",
    options: [
      ["victorian", "Victorian (double frame)"],
      ["manor", "Manor wall (damask, brass rosettes)"],
      ["headstone", "Headstone (arched top)"],
      ["tombstone", "Tombstone (deep arch, moss plinth)"],
      ["cathedral", "Cathedral (stained-glass edge)"],
      ["stained", "Stained glass (pane strip, lead came)"],
      ["greenhouse", "Greenhouse glass (arched panes)"],
      ["frost", "Frost glass (snow cap, icy rim)"],
      ["noir", "Noir (wet slate, streetlight pool)"],
      ["brassplate", "Brass plate (rivets, gauge ring, pipe sheen)"],
    ],
  },
  {
    group: "Retro, neon & screens",
    options: [
      ["window", "Retro window (title bar, bevels, scanlines)"],
      ["messenger", "Messenger window (blue-green title band, chat bubbles)"],
      ["buddylist", "Buddy list (yellow title band, contact rows)"],
      ["flower", "Flower messenger (green title band, petal corner)"],
      ["terminal", "CRT terminal (phosphor scanlines)"],
      ["vhs", "VHS tape (scanlines, tracking band)"],
      ["jukebox", "Jukebox arch (neon tube rings, chrome)"],
      ["neon", "Neon sign (glowing tube ring)"],
      ["pinstripe", "Pinstripe (rocker)"],
      ["chalk", "Chalkboard (dashed chalk edge, paint line)"],
    ],
  },
];

type OptionList = Array<[string, string] | { group: string; options: Array<[string, string]> }>;

const CARD_STYLE_OPTIONS: OptionList = [
  { group: "Everyday", options: [["standard", "Standard cards"], ["book", "Book covers"], ["polaroid", "Polaroid photos"]] },
  { group: "Paper & print", options: [["tarot", "Tarot card"], ["playing", "Playing card"], ["trading", "Trading card (holographic)"], ["ticketstub", "Ticket stub"], ["postcard", "Postcard"], ["recipe", "Recipe card"], ["scroll", "Scroll"], ["wanted", "Wanted poster"]] },
  { group: "Objects", options: [["vinyl", "Vinyl sleeve"], ["cassette", "Cassette tape"], ["phone", "Phone screen"], ["badge", "ID badge"], ["plaque", "Museum plaque"], ["potion", "Potion bottle"]] },
  { group: "Dark & gothic", options: [["coffin", "Coffin"], ["keyhole", "Keyhole door"], ["stainedglass", "Stained glass window"]] },
];

const CARD_HOVER_OPTIONS: OptionList = [
  { group: "Gentle", options: [["lift", "Lift"], ["tilt", "Lift + tilt"], ["glow", "Glow border"], ["pulse", "Glow pulse"], ["shine", "Shine sweep"], ["zoom", "Zoom plate"], ["float", "Float bob"], ["none", "None"]] },
  { group: "Turn & open", options: [["flip", "Flip over"], ["open", "Open (hinged left)"], ["unfold", "Unfold"], ["curtain", "Curtain reveal"], ["drawer", "Drawer pull"], ["slide", "Slide reveal"], ["peel", "Peel corner"]] },
  { group: "Swing & spin", options: [["swing", "Swing (hanging)"], ["spin", "Spin (coin / flywheel)"], ["shake", "Shake / rattle"]] },
];

const BOOK_OPEN_OPTIONS: Array<[string, string]> = [
  ["spread", "Open page — fuller description"],
  ["flip", "Flip over — back-cover description"],
  ["lift", "Lift only — keep the short blurb"],
];

// Atmosphere choices with the swatch each starts from. "No particles"
// sits on top: it is the plain, static choice, not an afterthought.
const ATMOSPHERE_OPTIONS: Array<{ value: string; label: string; swatch: string }> = [
  { value: "none", label: "No particles", swatch: "transparent" },
  { value: "snow", label: "Snow", swatch: "#eef6ff" },
  { value: "sparkles", label: "Sparkles", swatch: "#ffd76a" },
  { value: "embers", label: "Embers (rising)", swatch: "#ff9a3c" },
  { value: "petals", label: "Petals", swatch: "#f2b8cf" },
  { value: "rain", label: "Rain", swatch: "#aeb9c6" },
  { value: "fireflies", label: "Fireflies", swatch: "#d8e8a0" },
  { value: "dust", label: "Dust motes", swatch: "#e8dcc4" },
];

// Starting colors when an atmosphere effect is first picked (the
// Atmosphere section and the wizard share these).
const ATMOSPHERE_LOOKS: Record<string, { color: string; color2: string; twinkle: boolean }> = {
  snow: { color: "#eef6ff", color2: "#b8d4f0", twinkle: false },
  sparkles: { color: "#ffd76a", color2: "#fff3c4", twinkle: true },
  embers: { color: "#ff9a3c", color2: "#ff5a2a", twinkle: true },
  petals: { color: "#f2b8cf", color2: "#e56b9f", twinkle: false },
  rain: { color: "#aeb9c6", color2: "#7d99b5", twinkle: false },
  fireflies: { color: "#d8e8a0", color2: "#8fae6a", twinkle: true },
  dust: { color: "#e8dcc4", color2: "#c9a35c", twinkle: true },
};

const FILTER_OPTIONS: Array<[string, string]> = [
  ["none", "None"],
  ["grayscale", "Grayscale"],
  ["sepia", "Sepia"],
  ["contrast", "Contrast"],
  ["moody", "Moody (gray + contrast)"],
];

const SURFACE_NOTE =
  "Surfaces are objects, not tints: Window/Folder/Poster and the messenger surfaces (Messenger/Buddy list/Flower) raise content padding to clear their title bar, tab, or band; arch surfaces (Jukebox, Stained, Greenhouse, Tombstone) do the same for the curve; object and design cards clamp the blurb to four lines and tags to two rows so the object keeps its proportions and one long description cannot stretch the row (plain solid standard cards keep the full text; the full description stays on the character page). Glass, Arch, Greenhouse, and Frost use backdrop-filter blur: not on Janitor's known disabled list, but unverified there — if Janitor strips it, the translucent panel still shows. Victorian's outer ring is a box-shadow, not outline-offset (Janitor-risk). Clipped ticket corners clip borders and box-shadows too, so depth uses a drop-shadow filter that follows the cut shape, and bot cards get a dashed inner perforation frame (washi tape, when on, takes that layer instead).";

// ------------------------------------------------------------- mock preview

// Description lengths deliberately vary (one line to five) so card rows
// have uneven heights — the shelf plank under each book has to hold up
// regardless, at desktop and phone widths.
const SAMPLE_BOTS = [
  { name: "The Clockwork Garden", creator: "brassandbloom", desc: "A gardener who winds the flowers each dawn.", tags: ["Fantasy", "Slow burn"], chats: "12.4k", tokens: "1,842 tokens", hue: "#5a7247" },
  { name: "Salt & Cinder", creator: "lowtideletters", desc: "Two rival lighthouse keepers. One storm. A logbook neither of them wrote, in handwriting both of them recognize, dated three days from now.", tags: ["Mystery", "Rivals"], chats: "8.1k", tokens: "2,107 tokens", hue: "#3d5a73" },
  { name: "A Field Guide to Vanishing", creator: "mothandmap", desc: "Catalogue what the fog takes. Do not catalogue yourself.", tags: ["Horror", "Limitless"], chats: "21.9k", tokens: "3,455 tokens", hue: "#4a3d5c" },
  { name: "The Ninth Bell", creator: "towerkeeper", desc: "The bell rings nine times for weddings, funerals, and one other thing. The tower keeper keeps the list in a ledger bound in black calfskin, every name entered in the same careful hand for two hundred years. Your name was added this morning, in fresh ink, and the whole village is pretending not to have noticed. The keeper will not say what the ninth ringing is for. He will only ask, very politely, whether you would like to climb the tower before dark and read the earlier pages for yourself — including the page with his own name on it, dated long before he was born.", tags: ["Gothic", "Drama", "Small town", "Slow burn", "Secrets", "Horror romance", "Archive"], chats: "6.7k", tokens: "1,290 tokens", hue: "#6e4a2f" },
  { name: "Paper Moons", creator: "inkstained", desc: "A forger of love letters falls for the one client who never sends hers.", tags: ["Romance", "Historical"], chats: "15.2k", tokens: "1,764 tokens", hue: "#7a4453" },
  { name: "Winter Arithmetic", creator: "coldsums", desc: "Every debt is counted in firewood. Yours just came due.", tags: ["Folklore"], chats: "4.3k", tokens: "980 tokens", hue: "#44586e" },
];

function MockProfile({
  config,
  preview,
  phone,
  scopeClass = "mock-profile-main",
}: {
  config: ProfileConfig;
  preview: PreviewContent;
  phone: boolean;
  scopeClass?: string;
}) {
  const css = useMemo(
    () => previewCss(config, `.${scopeClass}`, phone),
    [config, phone, scopeClass],
  );
  const [following, setFollowing] = useState(false);
  const initial = (preview.username.trim()[0] ?? "?").toUpperCase();
  const bioParas = preview.bio.split(/\n\s*\n/).filter((p) => p.trim());
  return (
    <div
      className={`mock-profile ${scopeClass}${phone ? " is-phone" : ""}`}
      style={phone ? { width: 360, maxWidth: "100%", margin: "0 auto" } : undefined}
      aria-label="Mock Janitor profile preview"
    >
      <style>{css}</style>
      <div className="pp-page-background" aria-hidden style={{ position: "absolute", inset: 0 }} />
      <header className="pp-top-bar-outer">
        <div className="pp-top-bar">
          <div className="pp-top-bar-logo">
            <p className="pp-top-bar-logo-name">Janitor</p>
            <p className="pp-top-bar-logo-sub-name">Beta</p>
          </div>
          <div className="pp-top-bar-search">Search characters…</div>
          <button type="button" className="pp-top-bar-create-char" aria-label="Create character (mock)">
            + Create
          </button>
          <button type="button" className="pp-top-bar-notifications-button" aria-label="Notifications (mock)">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
          </button>
        </div>
      </header>
      <div className="mock-body">
        <div className="pp-uc-background">
          <div className="profile-background-box-1" aria-hidden />
          <div className="profile-background-box-2" aria-hidden />
          <div className="profile-background-box-3" aria-hidden />
          <div className="profile-info-wrapper-box">
            <div className="profile-info-hstack">
              <div className="pp-uc-avatar-container">
                <div className="pp-uc-avatar" style={{ background: "linear-gradient(150deg,#8a6428,#4a3220)", color: "#f3e5cf" }}>
                  {preview.avatarUrl.trim() ? (
                    <img src={preview.avatarUrl.trim()} alt="" />
                  ) : (
                    initial
                  )}
                </div>
              </div>
              <div className="profile-info-stack-inner">
                <h2 className="pp-uc-title">{preview.username || "YourUsername"}</h2>
                <div className="pp-uc-followers-count">
                  <span>{preview.followers || "0"}</span> <span>followers</span>
                </div>
                <div className="profile-badges">
                  <span className="profile-badge">✦ Creator</span>
                  <span className="profile-badge">❄ Winter event</span>
                </div>
                <div className="pp-uc-member-since">{preview.memberSince}</div>
              </div>
            </div>
            <div className="pp-uc-about-me">
              {bioParas.length ? (
                bioParas.map((p, i) => (
                  <p key={i}>
                    {p
                      .split("\n")
                      .map((line) => line.trim())
                      .filter(Boolean)
                      .map((line, j) => (
                        <span key={j}>
                          {j > 0 && <br />}
                          {parseBioLine(line).map((seg, k) =>
                            seg.href ? (
                              <a key={k} href={seg.href} target="_blank" rel="noreferrer">
                                {seg.text}
                              </a>
                            ) : (
                              <span key={k}>{seg.text}</span>
                            ),
                          )}
                        </span>
                      ))}
                  </p>
                ))
              ) : (
                <p>Your about-me bio goes here.</p>
              )}
            </div>
            <div className="mock-follow-row">
              <button
                type="button"
                className="pp-uc-follow-button"
                data-following={following ? "true" : "false"}
                aria-pressed={following}
                aria-label={following ? "Following (mock — tap to preview the follow state)" : "Follow (mock — tap to preview the following state)"}
                title="Tap to preview the other state. Screen readers still announce Follow/Following."
                onClick={() => setFollowing((f) => !f)}
              >
                <span className="profile-uc-follow-text">{following ? "Following" : "Follow"}</span>
              </button>
              <button
                type="button"
                className="pp-uc-options-menu"
                aria-label="Options — block and report live here (mock)"
                title="Options: block/report live behind this button. It always stays visible."
              >
                •••
              </button>
            </div>
          </div>
        </div>

        <div className="mock-tabs" role="tablist" aria-label="Profile tabs (mock)">
          <button type="button" role="tab" aria-selected="true" className="pp-tabs-button">
            Characters
          </button>
          <button type="button" role="tab" aria-selected="false" className="pp-tabs-button">
            Chats
          </button>
          <button type="button" role="tab" aria-selected="false" className="pp-tabs-button">
            Scripts
          </button>
        </div>
        <div className="pp-tabs-indicator" aria-hidden />

        <div className="mock-controls">
          <span className="pp-pg-total">
            <strong className="pp-pg-total-count">{preview.characterCount || "0"}</strong>{" "}
            <span className="pp-pg-total-text">characters</span>
          </span>
          <input
            className="pp-fl-search-input"
            aria-label="Search characters (mock)"
            placeholder="Search characters…"
            readOnly
          />
          <button type="button" className="pp-fl-filter-button" aria-label="Tag filters (mock)">
            Filters
          </button>
          <button type="button" className="pp-fl-filter-button" aria-label="Sort by latest (mock)">
            Latest ▾
          </button>
        </div>

        <div className="pp-cc-list-container">
          {SAMPLE_BOTS.map((bot) => (
            <article
              key={bot.name}
              className="pp-cc-wrapper"
              tabIndex={0}
              aria-label={`${bot.name} (mock card — hover, tap, or tab to it to open the book)`}
              onMouseLeave={(e) => {
                // A clicked/tapped card keeps focus after the mouse
                // leaves and would stay open; release it. Keyboard
                // focus (mouse never over the card) is untouched.
                if (document.activeElement === e.currentTarget) e.currentTarget.blur();
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") e.currentTarget.blur();
              }}
            >
              <div className="pp-cc-gradient-1" aria-hidden />
              <div className="pp-cc-gradient-2" aria-hidden />
              <div className="pp-cc-gradient-3" aria-hidden />
              <div className="pp-cc-ribbon" aria-hidden>
                <div className="pp-cc-ribbon-wrap">
                  <span className="pp-cc-chats-count">{bot.chats} chats</span>
                </div>
              </div>
              <div
                className="pp-cc-avatar"
                style={{ background: `linear-gradient(160deg, ${bot.hue}, #17110c)`, color: "#f3e5cf" }}
                aria-hidden
              >
                {bot.name.replace(/^The /, "")[0]}
              </div>
              <h3 className="pp-cc-name">{bot.name}</h3>
              <div className="pp-cc-creator-name">@{bot.creator}</div>
              <div className="pp-cc-description">
                <p>{bot.desc}</p>
              </div>
              <div className="pp-cc-star-line" aria-hidden>✦ ✦ ✦</div>
              <div className="pp-cc-tags">
                {bot.tags.map((t) =>
                  t === "Limitless" ? (
                    <span key={t} className="pp-tag-limitless">Limitless</span>
                  ) : (
                    <span key={t} className="pp-cc-tags-item">{t}</span>
                  ),
                )}
              </div>
              <div className="pp-cc-tokens-count">{bot.tokens}</div>
            </article>
          ))}
        </div>
        <div className="mock-pagination">‹ 1 · 2 · 3 ›</div>
      </div>
      <footer>JanitorAI mock footer — restyled, never hidden.</footer>
      {/* Mobile bottom navigation: phone preview only, themed from the
          header colors (.pp-mnb-*). Restyled only, never hidden. */}
      <div className="pp-mnb-wrapper" aria-hidden>
        <div className="pp-mnb-container">
          <span className="pp-mnb-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" /></svg>
            Home
          </span>
          <span className="pp-mnb-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            Chats
          </span>
          <span className="pp-mnb-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            Search
          </span>
          <span className="pp-mnb-user-menu">{initial}</span>
        </div>
      </div>
    </div>
  );
}

// Mock Chub profile: left column (avatar, @name, counts, Follow, bio
// panel, Block this user), tabs + filter row + card grid right — the
// live chub.ai skeleton probed 2026-12-28. Styled by the exact Chub
// CSS Export produces, scoped to the mock. Follow/Block share one
// class on Chub, so both wear the button theme; neither can be
// hidden or relabeled here or in the export.
function MockChub({
  config,
  preview,
  phone,
  scopeClass = "mock-chub-main",
}: {
  config: ProfileConfig;
  preview: PreviewContent;
  phone: boolean;
  scopeClass?: string;
}) {
  const css = useMemo(
    () => chubPreviewCss(config, `.${scopeClass}`, phone),
    [config, phone, scopeClass],
  );
  const initial = (preview.username.trim()[0] ?? "?").toUpperCase();
  const bioParas = preview.bio.split(/\n\s*\n/).filter((p) => p.trim());
  const tabs = ["Characters", "Lorebooks", "Presets", "Stages", "Followers", "Following", "Logs", "Comments"];
  return (
    <div
      className={`mock-chub ${scopeClass}${phone ? " is-phone" : ""}`}
      style={phone ? { width: 360, maxWidth: "100%", margin: "0 auto" } : undefined}
      aria-label="Mock Chub profile preview"
    >
      <style>{css}</style>
      <header className="chub-nav">
        <span className="chub-logo">Chub</span>
        <span className="chub-search">Search for…</span>
        <span className="chub-nav-link">Login</span>
        <span className="chub-nav-link">Register</span>
      </header>
      <div className="chub-body">
        <div className="chub-column">
          <div className="ant-avatar ant-avatar-square ant-avatar-image" style={{ background: "linear-gradient(150deg,#8a6428,#4a3220)", color: "#f3e5cf" }}>
            {preview.avatarUrl.trim() ? <img src={preview.avatarUrl.trim()} alt="" /> : initial}
          </div>
          <h5 className="ant-typography">@{preview.username || "YourUsername"}</h5>
          <div className="chub-counts">
            <span className="mr-4">{preview.followers || "0"} Followers, {preview.following || "0"} Following</span>
            <button type="button" className="ant-btn-variant-outlined" aria-label="Follow (mock)">
              Follow
            </button>
          </div>
          <div className="praesidium-bio">
            {bioParas.length ? (
              bioParas.map((para, i) => (
                <p key={i}>
                  {para.split("\n").map((line) => line.trim()).filter(Boolean).map((line, j) => (
                    <span key={j}>
                      {j > 0 && <br />}
                      {parseBioLine(line).map((seg, k) =>
                        seg.href ? (
                          <a key={k} href={seg.href} target="_blank" rel="noreferrer">{seg.text}</a>
                        ) : (
                          <span key={k}>{seg.text}</span>
                        ),
                      )}
                    </span>
                  ))}
                </p>
              ))
            ) : (
              <p>Your Chub bio goes here.</p>
            )}
          </div>
          <div className="chub-block-row">
            <button
              type="button"
              className="ant-btn-variant-outlined"
              aria-label="Block this user (mock — always visible)"
              title="Block shares the Follow button's class on Chub; both are restyled, never hidden or relabeled."
            >
              Block this user
            </button>
          </div>
        </div>
        <div className="chub-main">
          <div className="chub-tabs" role="tablist" aria-label="Profile tabs (mock)">
            {tabs.map((t, i) => (
              <button key={t} type="button" role="tab" aria-selected={i === 0} className="chub-tab">
                {t}
              </button>
            ))}
          </div>
          <div className="chub-controls">
            <span className="chub-filter">Creation Time ▾</span>
            <span className="chub-filter">Search…</span>
            <span className="chub-filter">Includes Tags</span>
            <span>{preview.characterCount || "0"} results</span>
          </div>
          <div className="chub-grid">
            {SAMPLE_BOTS.map((bot, i) => (
              <article key={bot.name} className="ant-card ant-card-bordered" aria-label={`${bot.name} (mock card)`}>
                <div className="ant-card-head">
                  <div className="ant-row card-title-row">
                    <span className="chub-card-title">{bot.name}</span>
                    <span className="chub-card-chats">💬 {bot.chats}</span>
                  </div>
                </div>
                <div className="chub-card-inner">
                  <div className="chub-cover" style={{ background: `linear-gradient(160deg, ${bot.hue}, #17110c)` }} aria-hidden>
                    {bot.name.replace(/^The /, "")[0]}
                    <span className="fake-ribbon">
                      <span className="anticon-heart">♡</span> {120 + i * 37} · ⬇ {40 + i * 13} · {bot.tokens.replace(" tokens", "")}
                    </span>
                  </div>
                  <div className="chub-card-side">
                    <p className="quote-color">{bot.desc.length > 110 ? `${bot.desc.slice(0, 110)}…` : bot.desc}</p>
                    <div className="chub-tags">
                      {i % 3 !== 2 && <span className="ant-tag ant-tag-error" title="NSFW">🔥</span>}
                      {bot.tags.map((t) => (
                        <span key={t} className="ant-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="chub-card-foot">
                  <span>@{bot.creator}</span>
                  <span>3mo</span>
                  <span aria-hidden>⋮</span>
                </div>
              </article>
            ))}
          </div>
          <div className="chub-pagination">‹ 1 · 2 · 3 ›</div>
        </div>
      </div>
      <footer>Chub mock footer — navigation restyled only, never hidden.</footer>
    </div>
  );
}

// Per-platform drafts: Janitor and Chub each keep their own config,
// bio, and loaded-design pointer. The stored draft is
// { platforms: { janitor: snap, chub: snap } }; a pre-Chub draft
// ({ config, preview, designId }) reads as the Janitor snapshot and
// seeds Chub from it (same theme, custom CSS cleared because Janitor
// custom rules target .pp-* selectors, bio reset to the sample so
// the two bios start separate).
function seededOtherPlatform(from: EditorSnapshot): EditorSnapshot {
  return {
    config: { ...structuredClone(from.config), customCss: "" },
    preview: { ...from.preview, bio: DEFAULT_PREVIEW.bio },
    designId: null,
  };
}
function parseSnapshot(raw: unknown): EditorSnapshot {
  const record = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  return {
    config: sanitizeConfig(record.config),
    preview: sanitizePreview(record.preview),
    designId: typeof record.designId === "number" ? record.designId : null,
  };
}
function serializeDraft(
  platform: Platform,
  active: EditorSnapshot,
  inactive: Record<Platform, EditorSnapshot | null>,
): string {
  const other: Platform = platform === "janitor" ? "chub" : "janitor";
  return JSON.stringify({
    platforms: {
      [platform]: active,
      [other]: inactive[other] ?? seededOtherPlatform(active),
    },
  });
}
const PRISTINE_SNAPSHOT: EditorSnapshot = {
  config: DEFAULT_CONFIG,
  preview: DEFAULT_PREVIEW,
  designId: null,
};
function pristineDraftJson(): string {
  return serializeDraft("janitor", PRISTINE_SNAPSHOT, {
    janitor: null,
    chub: seededOtherPlatform(PRISTINE_SNAPSHOT),
  });
}

// --------------------------------------------------------------------- app

export function App() {
  const queryClient = useQueryClient();
  const place = useQuery({ queryKey: ["place"], queryFn: () => api.getPlace({}) });
  const designsQuery = useQuery({ queryKey: ["designs"], queryFn: () => api.listDesigns({}) });
  const customPresetsQuery = useQuery({
    queryKey: ["customPresets"],
    queryFn: () => api.listCustomPresets({}),
  });
  // Own presets, sanitized on the way in like every stored config.
  const customPresets: CustomPreset[] = useMemo(
    () =>
      (customPresetsQuery.data?.presets ?? []).map((preset) => {
        let parsed: unknown = null;
        try {
          parsed = JSON.parse(preset.configJson);
        } catch {
          parsed = null;
        }
        return {
          id: preset.id,
          name: preset.name,
          category: "My presets" as const,
          blurb: preset.blurb,
          config: sanitizeConfig(parsed),
          updated_at: preset.updated_at,
        };
      }),
    [customPresetsQuery.data],
  );

  const [config, setConfigState] = useState<ProfileConfig>(DEFAULT_CONFIG);
  const [preview, setPreviewState] = useState<PreviewContent>(DEFAULT_PREVIEW);
  const [ui, setUi] = useState<UiState>(DEFAULT_UI);
  const [hydrated, setHydrated] = useState(false);
  const [currentDesignId, setCurrentDesignIdState] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [placeSavedAt, setPlaceSavedAt] = useState<string | null>(null);
  const [saveName, setSaveName] = useState("");
  const [importText, setImportText] = useState("");
  const [copied, setCopied] = useState("");
  // Janitor takes profile CSS as a <style> block inside About Me, after
  // the bio. The export offers both replacements: style only (paste over
  // the old <style> block, bio untouched) and bio + style (replace the
  // whole About Me, bio included). Raw CSS stays available too.
  const [exportFormat, setExportFormat] = useState<"bioStyle" | "style" | "raw" | "theme">("style");
  // A backup file the user picked, held until they confirm replacing
  // everything in this browser with it.
  const [pendingBackup, setPendingBackup] = useState<{ name: string; text: string } | null>(null);
  // Preset wizard: closed, or open with an optional custom preset being
  // edited (its id is replaced on save-as-preset). The wizard works on
  // its own draft; cancelling leaves the current design untouched.
  const [wizard, setWizard] = useState<{ editingId: number | null } | null>(null);
  // The other platform's draft snapshot (the active one lives in
  // config/preview/currentDesignId). Version bumps re-serialize the
  // combined draft for autosave after a platform switch.
  const inactiveRef = useRef<Record<Platform, EditorSnapshot | null>>({
    janitor: null,
    chub: null,
  });
  const [inactiveVersion, setInactiveVersion] = useState(0);

  // ---------------------------------------------------------- undo/redo
  // History is in-memory snapshots of the design state only. It is never
  // persisted: the saved draft always holds the current design, and
  // undoing edits that draft (and autosaves) like any other change.
  // editorRef mirrors the current snapshot synchronously so commits in
  // the same tick compose; the React states mirror it for rendering.
  // Config/preview updates are immutable throughout, so snapshots can
  // hold references safely.
  const editorRef = useRef<EditorSnapshot>({
    config: DEFAULT_CONFIG,
    preview: DEFAULT_PREVIEW,
    designId: null,
  });
  const pastRef = useRef<EditorSnapshot[]>([]);
  const futureRef = useRef<EditorSnapshot[]>([]);
  const burstRef = useRef<{ key: string; at: number } | null>(null);
  const [, setHistoryVersion] = useState(0);
  const canUndo = pastRef.current.length > 0;
  const canRedo = futureRef.current.length > 0;

  const applySnapshot = useCallback((snap: EditorSnapshot) => {
    const prev = editorRef.current;
    editorRef.current = snap;
    if (snap.config !== prev.config) setConfigState(snap.config);
    if (snap.preview !== prev.preview) setPreviewState(snap.preview);
    if (snap.designId !== prev.designId) setCurrentDesignIdState(snap.designId);
  }, []);

  // Record one undoable change. A non-null coalesceKey merges rapid
  // repeats of the same control into the step already on the stack;
  // null (preset apply, load, import) always starts a fresh step, so
  // those whole-design swaps undo in one move.
  const commit = useCallback(
    (next: Partial<EditorSnapshot>, coalesceKey: string | null) => {
      const prev = editorRef.current;
      const merged: EditorSnapshot = { ...prev, ...next };
      if (
        merged.config === prev.config &&
        merged.preview === prev.preview &&
        merged.designId === prev.designId
      ) {
        return;
      }
      const now = Date.now();
      const burst = burstRef.current;
      const coalesce =
        coalesceKey !== null &&
        burst !== null &&
        burst.key === coalesceKey &&
        now - burst.at < COALESCE_MS;
      if (!coalesce) {
        pastRef.current.push(prev);
        if (pastRef.current.length > HISTORY_LIMIT) pastRef.current.shift();
      }
      futureRef.current = [];
      burstRef.current = coalesceKey !== null ? { key: coalesceKey, at: now } : null;
      applySnapshot(merged);
      setHistoryVersion((v) => v + 1);
    },
    [applySnapshot],
  );

  const undo = useCallback(() => {
    const prev = pastRef.current.pop();
    if (!prev) return;
    futureRef.current.push(editorRef.current);
    burstRef.current = null;
    applySnapshot(prev);
    setHistoryVersion((v) => v + 1);
  }, [applySnapshot]);

  const redo = useCallback(() => {
    const next = futureRef.current.pop();
    if (!next) return;
    pastRef.current.push(editorRef.current);
    if (pastRef.current.length > HISTORY_LIMIT) pastRef.current.shift();
    burstRef.current = null;
    applySnapshot(next);
    setHistoryVersion((v) => v + 1);
  }, [applySnapshot]);

  // Which saved design the draft points at changes on save/delete
  // without the design itself changing — bookkeeping, not an undo step.
  // But snapshots carry designId (so undoing a load/preset restores the
  // pointer that went with that design), so bookkeeping must retarget
  // history too, or undo would resurrect the old pointer: save a new
  // design then undo an edit and the draft silently detached from the
  // design just saved; delete the loaded design then undo and the
  // pointer came back pointing at the deleted row. Retarget only the
  // contiguous run of snapshots around the current one that share the
  // old pointer — snapshots beyond a load/preset boundary belong to a
  // different design context and keep their own pointer.
  const setCurrentDesignId = useCallback(
    (id: number | null) => {
      const from = editorRef.current.designId;
      if (from === id) return;
      const retargetRun = (stack: EditorSnapshot[]) => {
        for (let i = stack.length - 1; i >= 0; i--) {
          const snap = stack[i];
          if (!snap || snap.designId !== from) break;
          stack[i] = { ...snap, designId: id };
        }
      };
      retargetRun(pastRef.current);
      retargetRun(futureRef.current);
      applySnapshot({ ...editorRef.current, designId: id });
    },
    [applySnapshot],
  );

  // A deleted design's id is invalid everywhere it appears in history,
  // not just in the current run: load A, load B, delete A, undo must not
  // restore a pointer to the deleted A.
  const forgetDesignId = useCallback(
    (id: number) => {
      const scrub = (stack: EditorSnapshot[]) => {
        for (let i = 0; i < stack.length; i++) {
          const snap = stack[i];
          if (snap && snap.designId === id) stack[i] = { ...snap, designId: null };
        }
      };
      scrub(pastRef.current);
      scrub(futureRef.current);
      if (editorRef.current.designId === id) {
        applySnapshot({ ...editorRef.current, designId: null });
      }
    },
    [applySnapshot],
  );

  // Whole-config / whole-preview updates from individual fields (theme
  // name, credit, custom CSS, preview content): coalesce by the one
  // field that changed, so typing is a single step.
  const setConfig = useCallback(
    (fn: (c: ProfileConfig) => ProfileConfig) => {
      const prev = editorRef.current.config;
      const next = fn(prev);
      const changed = (Object.keys(next) as Array<keyof ProfileConfig>).filter(
        (k) => next[k] !== prev[k],
      );
      commit({ config: next }, changed.length === 1 ? `config:${changed[0]}` : null);
    },
    [commit],
  );
  const setPreview = useCallback(
    (fn: (p: PreviewContent) => PreviewContent) => {
      const prev = editorRef.current.preview;
      const next = fn(prev);
      const changed = (Object.keys(next) as Array<keyof PreviewContent>).filter(
        (k) => next[k] !== prev[k],
      );
      commit({ preview: next }, changed.length === 1 ? `preview:${changed[0]}` : null);
    },
    [commit],
  );

  // Ctrl/Cmd+Z undoes, Shift+Ctrl/Cmd+Z (or Ctrl+Y) redoes. Inside a
  // text field the browser's own text undo wins — those edits are still
  // in history, reachable from the header buttons or after leaving the
  // field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      const isUndo = key === "z" && !e.shiftKey;
      const isRedo = (key === "z" && e.shiftKey) || key === "y";
      if (!isUndo && !isRedo) return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "TEXTAREA" ||
          t.isContentEditable ||
          (t.tagName === "INPUT" &&
            ["text", "search", "url", "email", "password", "number", "tel"].includes(
              (t as HTMLInputElement).type,
            )))
      ) {
        return;
      }
      e.preventDefault();
      if (isUndo) undo();
      else redo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  const canSave = place.data?.canSave ?? false;
  // The `${draftJson}\n${uiJson}` key last known to be saved on the
  // server, so autosave and the pagehide flush only write real changes.
  // Hydration seeds it with the restored state's key (below) — seeding
  // it with the raw stored draft instead never matched the combined
  // key, so every load fired a redundant save 900 ms later.
  const lastSavedRef = useRef<string>("");
  // True when a stored draft existed but couldn't be parsed and the
  // editor fell back to defaults. While the draft is still those
  // untouched defaults, autosave/flush must not stamp them over the
  // stored (possibly recoverable) draft; once the user actually edits
  // the design, saving over it is their doing and proceeds.
  const corruptDraftRef = useRef(false);
  // True from the moment a backup restore starts until the page
  // reloads onto it. Autosave and the pagehide flush must not write
  // the old in-memory draft over the just-restored one — neither in
  // the 900 ms before reload nor from the pagehide reload fires.
  const restoringBackupRef = useRef(false);
  // The last autosave failure already shown, so a failing save warns
  // once instead of re-noticing on every debounced retry.
  const autosaveErrorRef = useRef("");
  const cacheKey: string | null = null;
  const stateRef = useRef({ config, preview, ui, canSave, hydrated, currentDesignId, cacheKey });
  stateRef.current = { config, preview, ui, canSave, hydrated, currentDesignId, cacheKey };

  // Hydrate once from the server place (draft + interface state). The
  // server copy is authoritative; browser storage is only a cache because
  // the Muse shell does not reliably keep it between visits. The cache is
  // keyed by the server-verified viewer identity: drafts are private per
  // person, so an unkeyed cache would hand one person's draft (bio text
  // included) to whoever opens the Space next in the same browser
  // profile. Legacy unkeyed entries are cleared, never read.
  useEffect(() => {
    if (hydrated || place.isPending) return;
    const data = place.data;
    let draftJson: string | null = data?.draft ?? null;
    let uiJson: string | null = data?.uiState ?? null;
    try {
      localStorage.removeItem("profile-css-draft");
      localStorage.removeItem("profile-css-ui");
    } catch {
      // storage blocked; nothing to clear
    }
    let restoredUi: UiState = { ...DEFAULT_UI };
    if (uiJson) {
      try {
        restoredUi = sanitizeUi(JSON.parse(uiJson));
      } catch {
        // keep default interface
      }
    }
    // Restoring is not an edit: set state directly and start history
    // empty, so undo never reaches behind the draft that was loaded.
    const snapshots: Record<Platform, EditorSnapshot> = {
      janitor: { config: DEFAULT_CONFIG, preview: DEFAULT_PREVIEW, designId: null },
      chub: seededOtherPlatform(PRISTINE_SNAPSHOT),
    };
    if (draftJson) {
      try {
        const parsed: unknown = JSON.parse(draftJson);
        if (typeof parsed !== "object" || parsed === null) {
          throw new Error("stored draft is not an object");
        }
        const record = parsed as Record<string, unknown>;
        if (typeof record.platforms === "object" && record.platforms !== null) {
          const platforms = record.platforms as Record<string, unknown>;
          snapshots.janitor = parseSnapshot(platforms.janitor);
          snapshots.chub = platforms.chub
            ? parseSnapshot(platforms.chub)
            : seededOtherPlatform(snapshots.janitor);
        } else {
          // Pre-Chub draft: it is the Janitor draft; Chub seeds from it.
          snapshots.janitor = parseSnapshot(record);
          snapshots.chub = seededOtherPlatform(snapshots.janitor);
        }
      } catch {
        // Corrupt draft: start from the default, but remember a stored
        // draft exists so autosave doesn't stamp the defaults over it
        // (see corruptDraftRef).
        corruptDraftRef.current = true;
      }
    }
    const restored = snapshots[restoredUi.platform];
    const otherPlatform: Platform = restoredUi.platform === "janitor" ? "chub" : "janitor";
    inactiveRef.current = { janitor: null, chub: null, [otherPlatform]: snapshots[otherPlatform] };
    setInactiveVersion((v) => v + 1);
    editorRef.current = restored;
    setConfigState(restored.config);
    setPreviewState(restored.preview);
    setCurrentDesignIdState(restored.designId);
    setUi(restoredUi);
    if (data?.updated_at) setPlaceSavedAt(data.updated_at);
    // Seed the saved-key with the restored state exactly as the
    // autosave effect will serialize it, so an untouched load saves
    // nothing — and a fresh user (no stored draft at all) still gets
    // interface-only changes saved, since their key starts at the
    // pristine default and any toggle moves it.
    lastSavedRef.current = `${serializeDraft(restoredUi.platform, restored, inactiveRef.current)}\n${JSON.stringify(restoredUi)}`;
    setHydrated(true);
  }, [place.isPending, place.data, hydrated]);

  const platform = ui.platform;
  const draftJson = useMemo(
    () =>
      serializeDraft(
        platform,
        { config, preview, designId: currentDesignId },
        inactiveRef.current,
      ),
    // inactiveVersion: the inactive snapshot lives in a ref; a switch
    // bumps the version so the combined draft re-serializes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [config, preview, currentDesignId, platform, inactiveVersion],
  );
  const uiJson = useMemo(() => JSON.stringify(ui), [ui]);
  const pristine = useMemo(() => draftJson === pristineDraftJson(), [draftJson]);

  // Switch sites: park the current draft under its platform, load the
  // other platform's (seeding it from the current theme the first
  // time), and start history empty — undo never crosses platforms.
  const switchPlatform = (next: Platform) => {
    if (next === platform) return;
    inactiveRef.current = { ...inactiveRef.current, [platform]: editorRef.current };
    const target = inactiveRef.current[next] ?? seededOtherPlatform(editorRef.current);
    inactiveRef.current = { ...inactiveRef.current, [next]: null };
    pastRef.current = [];
    futureRef.current = [];
    burstRef.current = null;
    applySnapshot(target);
    setHistoryVersion((v) => v + 1);
    setInactiveVersion((v) => v + 1);
    setWizard(null);
    // "theme" (User Theme .css) exists only on Chub; without this,
    // switching back to Janitor leaves the textarea on Raw CSS with
    // no format button pressed.
    if (next === "janitor") setExportFormat((f) => (f === "theme" ? "style" : f));
    setUi((u) => ({ ...u, platform: next }));
    setNotice(
      next === "chub"
        ? "Chub mode: same presets and theme, Chub selectors and export. Your Chub draft, bio, and saved designs are kept separately from Janitor's."
        : "Janitor mode: your Janitor draft, bio, and saved designs are as you left them.",
    );
  };

  // Autosave draft + interface state to per-person server storage,
  // debounced, only when something actually changed since the last
  // saved key. Interface-only changes save too, even while the design
  // is still the pristine default. The one exception: untouched
  // defaults standing in for a corrupt stored draft are never stamped
  // over it (nor into the browser cache) until the design is edited;
  // interface state still saves on its own in the meantime.
  useEffect(() => {
    if (!hydrated || restoringBackupRef.current) return;
    const blockedDraft = corruptDraftRef.current && pristine;
    if (cacheKey) {
      try {
        if (!blockedDraft) localStorage.setItem(cacheDraftKey(cacheKey), draftJson);
        localStorage.setItem(cacheUiKey(cacheKey), uiJson);
      } catch {
        // Cache only — server is the record. A full shared quota
        // (QuotaExceededError) just means no browser fallback this
        // time; the server save below is what must not fail silently.
      }
    }
    if (!canSave) return;
    const key = `${draftJson}\n${uiJson}`;
    if (key === lastSavedRef.current) return;
      const timer = window.setTimeout(() => {
      if (restoringBackupRef.current) return;
      lastSavedRef.current = key;
      api
        .savePlace(blockedDraft ? { uiState: uiJson } : { draft: draftJson, uiState: uiJson })
        .then((r) => {
          if (!blockedDraft) corruptDraftRef.current = false;
          autosaveErrorRef.current = "";
          setPlaceSavedAt(r.updated_at);
        })
        .catch((e: unknown) => {
          // Forget the key so the pagehide flush retries this state;
          // leave it alone if a newer save has already claimed it.
          if (lastSavedRef.current === key) lastSavedRef.current = "";
          // Warn once per distinct failure, not per retry: a draft
          // that isn't autosaving shouldn't look saved.
          const message =
            e instanceof Error
              ? `Your draft isn't autosaving: ${e.message}`
              : "Your draft isn't autosaving. Copy bio + style or a design bundle from Export to keep your work.";
          if (autosaveErrorRef.current !== message) {
            autosaveErrorRef.current = message;
            setNotice(message);
          }
        });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [draftJson, uiJson, hydrated, canSave, pristine, cacheKey]);

  // Flush immediately when the page hides, so the last change before
  // leaving is durable — but only when something actually changed
  // since the last saved key, under the same corrupt-draft guard as
  // autosave. The write goes over a keepalive fetch so the browser
  // lets it finish after pagehide; keepalive bodies cap around
  // 64 KiB, so an oversized draft falls back to a normal fetch (the
  // debounced autosave and browser cache are its backstops).
  useEffect(() => {
    const flush = () => {
      if (restoringBackupRef.current) return;
      const s = stateRef.current;
      if (!s.hydrated || !s.canSave) return;
      const draft = serializeDraft(
        s.ui.platform,
        { config: s.config, preview: s.preview, designId: s.currentDesignId },
        inactiveRef.current,
      );
      const uiState = JSON.stringify(s.ui);
      const key = `${draft}\n${uiState}`;
      if (key === lastSavedRef.current) return;
      const pristineDraft = draft === pristineDraftJson();
      const blockedDraft = corruptDraftRef.current && pristineDraft;
      if (s.cacheKey) {
        try {
          if (!blockedDraft) localStorage.setItem(cacheDraftKey(s.cacheKey), draft);
          localStorage.setItem(cacheUiKey(s.cacheKey), uiState);
        } catch {
          // cache only; server is the record (see autosave above)
        }
      }
      const args = blockedDraft ? { uiState } : { draft, uiState };
      const client =
        new TextEncoder().encode(JSON.stringify(args)).length <= 60_000 ? keepaliveApi : api;
      lastSavedRef.current = key;
      client
        .savePlace(args)
        .then(() => {
          if (!blockedDraft) corruptDraftRef.current = false;
        })
        .catch(() => {
          if (lastSavedRef.current === key) lastSavedRef.current = "";
        });
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // ------------------------------------------------------------ mutations
  const saveDesign = useMutation({
    mutationFn: (args: { id?: number; name: string; payload: string }) => api.saveDesign(args),
    onSuccess: (r) => {
      setCurrentDesignId(r.design.id);
      setNotice(`Saved “${r.design.name}” in this browser.`);
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "Couldn't save that design."),
  });
  const deleteDesign = useMutation({
    mutationFn: (id: number) => api.deleteDesign({ id }),
    onSuccess: (r, id) => {
      if (!r.ok) {
        setNotice("That design was already gone from this browser.");
        queryClient.invalidateQueries({ queryKey: ["designs"] });
        return;
      }
      forgetDesignId(id);
      setNotice("Design deleted.");
      queryClient.invalidateQueries({ queryKey: ["designs"] });
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "Couldn't delete that design."),
  });

  const saveCustomPreset = useMutation({
    mutationFn: (args: { id?: number; name: string; blurb: string; configJson: string }) =>
      api.saveCustomPreset(args),
    onSuccess: (r) => {
      setNotice(`Saved “${r.preset.name}” to My presets.`);
      queryClient.invalidateQueries({ queryKey: ["customPresets"] });
    },
    onError: (e) =>
      setNotice(e instanceof Error ? e.message : "Couldn't save that preset."),
  });
  const deleteCustomPreset = useMutation({
    mutationFn: (id: number) => api.deleteCustomPreset({ id }),
    onSuccess: (r, id) => {
      // Drop the preset's interface refs too, or favorites/recents
      // counts stay inflated and its atmosphere choice lingers.
      const key = `mine:${id}`;
      setUi((u) => {
        const { [key]: _dropped, ...presetAtmosphere } = u.presetAtmosphere;
        return {
          ...u,
          favoritePresets: u.favoritePresets.filter((n) => n !== key),
          recentPresets: u.recentPresets.filter((n) => n !== key),
          presetAtmosphere,
        };
      });
      setNotice(r.ok ? "Preset deleted from My presets." : "That preset was already gone.");
      queryClient.invalidateQueries({ queryKey: ["customPresets"] });
    },
    onError: (e) =>
      setNotice(e instanceof Error ? e.message : "Couldn't delete that preset."),
  });

  // -------------------------------------------------------------- helpers
  const set = <K extends keyof ProfileConfig>(section: K, patch: Partial<ProfileConfig[K]>) => {
    const prev = editorRef.current.config;
    commit(
      { config: { ...prev, [section]: { ...(prev[section] as object), ...patch } } },
      `config:${section}.${Object.keys(patch).sort().join(",")}`,
    );
  };
  const toggleSection = (title: string) =>
    setUi((u) => ({
      ...u,
      openSections: u.openSections.includes(title)
        ? u.openSections.filter((s) => s !== title)
        : [...u.openSections, title],
    }));
  const sectionProps = (title: string) => ({
    title,
    open: ui.openSections.includes(title),
    onToggle: () => toggleSection(title),
  });

  const isChub = platform === "chub";
  const css = useMemo(
    () => (isChub ? exportChubStyleBlock(config).replace(/^<style>|<\/style>\n$/g, "") : exportCss(config)),
    [config, isChub],
  );
  const styleBlock = useMemo(
    () => (isChub ? exportChubStyleBlock(config) : exportStyleBlock(config)),
    [config, isChub],
  );
  const bioStyleBlock = useMemo(
    () =>
      isChub
        ? exportChubBioAndStyle(config, preview.bio)
        : exportBioAndStyleBlock(config, preview.bio),
    [config, preview.bio, isChub],
  );
  const themeCss = useMemo(() => chubThemeCss(config), [config]);
  const themePanelValues = useMemo(() => chubThemePanelValues(config), [config]);
  const seededBio = isSeededBio(preview.bio);
  const bioEmpty = preview.bio.trim() === "";
  // HTML pasted into the plain-text bio field (copied from Janitor's
  // About Me or a profile page) exports as escaped, visible tags —
  // the "&lt;p&gt;…" plain-text look on the live profile. Detected
  // here so Export can warn and offer conversion instead of letting
  // Copy bio + style ship it silently.
  const bioHtml = useMemo(() => detectBioHtml(preview.bio), [preview.bio]);
  const issues = useMemo(() => {
    if (isChub) {
      const note = chubFollowLabelNote(config);
      return [
        ...validateChubCustomCss(config.customCss),
        ...followLabelIssues(config),
        ...(note && followLabelIssues(config).length === 0
          ? [{ level: "warning" as const, message: note }]
          : []),
      ];
    }
    return [
      ...validateCustomCss(config.customCss, {
        hasGeneratedFollowLabel: [config.buttons.followLabel, config.buttons.followingLabel].some(
          (label) => cleanFollowLabel(label) !== "" && !isDangerousFollowLabel(label),
        ),
      }),
      ...followLabelIssues(config),
    ];
  }, [config, isChub]);
  const errors = issues.filter((i) => i.level === "error");
  const warnings = issues.filter((i) => i.level === "warning");
  // Paste simulation: would Janitor's About Me renderer apply this
  // block whole, or cut it and print the rest as bio text?
  const pasteCheck = useMemo(
    () => (isChub ? validateChubStyleBlock(styleBlock) : validateStyleBlock(styleBlock)),
    [styleBlock, isChub],
  );
  const pasteErrors = pasteCheck.issues.filter((i) => i.level === "error");
  const bioPasteCheck = useMemo(
    () =>
      isChub
        ? {
            ...validateChubBioAndStyle(bioStyleBlock),
            paragraphCount: preview.bio.split(/\n\s*\n/).filter((para) => para.trim()).length,
          }
        : validateBioAndStyleBlock(bioStyleBlock),
    [bioStyleBlock, isChub, preview.bio],
  );
  const bioPasteErrors = bioPasteCheck.issues.filter((i) => i.level === "error");
  const contrast = useMemo(() => contrastChecks(config), [config]);
  const contrastFails = contrast.filter((c) => c.ratio < c.minimum);
  const exportBlocked = errors.length > 0 || pasteErrors.length > 0;
  const bioExportBlocked = exportBlocked || bioPasteErrors.length > 0 || bioEmpty;

  const copyText = async (text: string, what: string, notice?: string) => {
    // The character count rides along in the notice so a truncated
    // clipboard is visible against the Export check / textarea count
    // instead of silently pasting a partial theme.
    const done = () => {
      setCopied(what);
      setNotice(`${notice ?? `${what} copied.`} (${text.length.toLocaleString()} characters)`);
      window.setTimeout(() => setCopied(""), 2500);
    };
    try {
      await navigator.clipboard.writeText(text);
      done();
      return;
    } catch {
      // Sandboxed iframes can refuse the async clipboard API; fall
      // back to selecting a temporary textarea and execCommand.
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      // readOnly + explicit range: iOS Safari / mobile WebViews
      // otherwise select unreliably (or zoom) on a bare select().
      ta.readOnly = true;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      ta.remove();
      if (!ok) throw new Error("execCommand copy refused");
      done();
    } catch {
      setNotice("Copy failed — select the text in the box below and copy it manually.");
    }
  };

  const downloadText = (text: string, filename: string, type: string, what: string) => {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    // Defer revocation: revoking synchronously after click() can
    // interrupt the download in Safari and mobile WebViews.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice(`${what} downloaded.`);
  };
  const themeSlug =
    (config.name || "profile-theme").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
    "profile-theme";
  const downloadBioStyleBlock = () =>
    downloadText(bioStyleBlock, `${themeSlug}-${platform}-bio-and-style.txt`, "text/plain", "Bio + style");
  const downloadStyleBlock = () =>
    downloadText(styleBlock, `${themeSlug}-${platform}-style-block.txt`, "text/plain", "<style> block");
  const downloadCss = () => downloadText(css, `${themeSlug}-${platform}.css`, "text/css", "Raw CSS");
  const downloadThemeCss = () =>
    downloadText(themeCss, `${themeSlug}-chub-user-theme.css`, "text/css", "Chub User Theme CSS");

  const downloadBackup = () =>
    downloadText(
      exportBackupJson(),
      "praesidium-janitor-profile-editor-backup.json",
      "application/json",
      "Backup",
    );

  const pickBackupFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      setPendingBackup({ name: file.name, text: await file.text() });
    } catch {
      setNotice("That backup file couldn't be read. Nothing was changed.");
    }
  };

  const restoreBackup = () => {
    if (!pendingBackup) return;
    restoringBackupRef.current = true;
    try {
      const { designCount, presetCount } = importBackupJson(pendingBackup.text);
      setPendingBackup(null);
      setNotice(
        `Backup restored: ${designCount} saved ${designCount === 1 ? "design" : "designs"}, ${presetCount} custom ${presetCount === 1 ? "preset" : "presets"}, draft, and preferences. Reloading so the editor opens on them…`,
      );
      window.setTimeout(() => window.location.reload(), 900);
    } catch (e) {
      restoringBackupRef.current = false;
      setPendingBackup(null);
      setNotice(e instanceof Error ? e.message : "That backup couldn't be restored.");
    }
  };

  // The two paste-ready copies, rendered at the top of Export AND
  // duplicated in Downloads & other formats and directly above the
  // format textarea — on a phone those lower spots are where a person
  // actually is when they go looking for a copy button, and the top
  // pair is screens away. One renderer so every copy stays identical
  // (same text, same disabled rules, same Copied ✓ feedback).
  const pasteReadyCopyButtons = (location: "top" | "downloads" | "textarea") => {
    const where =
      location === "downloads"
        ? " (in Downloads & other formats)"
        : location === "textarea"
          ? " (above the export text box)"
          : "";
    const bioLabel = isChub
      ? "Copy bio + style (whole Chub bio)"
      : "Copy bio + style (whole About me)";
    const styleLabel = "Copy style only (replace old style block)";
    return (
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          disabled={bioExportBlocked}
          aria-label={`${copied === "Bio + style" ? "Copied ✓ — " : ""}${bioLabel}${where}`}
          onClick={() => {
            setExportFormat("bioStyle");
            copyText(
              bioStyleBlock,
              "Bio + style",
              isChub
                ? "Bio + style copied — replace your whole Chub profile bio with it; your bio is included."
                : "Bio + style copied — replace the whole About Me with it; your bio is included.",
            );
          }}
          className={`w-full rounded-lg px-4 py-3 disabled:opacity-40 sm:w-auto ${
            seededBio || bioEmpty
              ? "border border-[var(--border)] bg-[var(--surface)]"
              : "bg-[var(--accent)] font-semibold text-[var(--on-accent)]"
          }`}
        >
          {copied === "Bio + style" ? "Copied ✓" : bioLabel}
        </button>
        <button
          type="button"
          disabled={exportBlocked}
          aria-label={`${copied === "Style only" ? "Copied ✓ — " : ""}${styleLabel}${where}`}
          onClick={() => {
            setExportFormat("style");
            copyText(
              styleBlock,
              "Style only",
              isChub
                ? "Style only copied — paste it over the old <style>…</style> block in your Chub bio only. Replacing the whole bio with this would eat your words."
                : "Style only copied — paste it over the old <style>…</style> block only. Replacing the whole About Me with this would eat your bio.",
            );
          }}
          className={`w-full rounded-lg px-4 py-3 disabled:opacity-40 sm:w-auto ${
            seededBio || bioEmpty
              ? "bg-[var(--accent)] font-semibold text-[var(--on-accent)]"
              : "border border-[var(--border)] bg-[var(--surface)]"
          }`}
        >
          {copied === "Style only" ? "Copied ✓" : styleLabel}
        </button>
      </div>
    );
  };

  // Applying any preset — built-in, custom, or a wizard finish — keeps
  // the person's bio text, credit line, and custom CSS. Only the theme
  // changes, in one undo step.
  const applyThemeConfig = (theme: ProfileConfig, notice: string) => {
    const prev = editorRef.current;
    commit(
      {
        config: {
          ...structuredClone(theme),
          credit: prev.config.credit,
          customCss: prev.config.customCss,
        },
        designId: null,
      },
      null,
    );
    setNotice(notice);
  };

  const applyPreset = (name: string, atmosphereOverride?: boolean) => {
    const p = PRESETS.find((x) => x.name === name);
    if (!p) return;
    const atmosphereOn = atmosphereOverride ?? ui.presetAtmosphere[name] !== false;
    applyThemeConfig(
      configWithPresetAtmosphere(p.config, atmosphereOn),
      atmosphereOn || p.config.atmosphere.effect === "none"
        ? `Applied the ${name} preset. Your bio text, credit line, and custom CSS were kept.`
        : `Applied the ${name} preset with its ${ATMOSPHERE_LABELS[p.config.atmosphere.effect]?.toLowerCase() ?? "falling effect"} off. Your bio text, credit line, and custom CSS were kept.`,
    );
    setUi((u) => ({
      ...u,
      recentPresets: [name, ...u.recentPresets.filter((n) => n !== name)].slice(0, 8),
    }));
  };

  const applyCustomPreset = (preset: CustomPreset, atmosphereOverride?: boolean) => {
    const atmosphereOn =
      atmosphereOverride ?? ui.presetAtmosphere[`mine:${preset.id}`] !== false;
    applyThemeConfig(
      configWithPresetAtmosphere(preset.config, atmosphereOn),
      `Applied your preset “${preset.name}”. Your bio text, credit line, and custom CSS were kept.`,
    );
    setUi((u) => ({
      ...u,
      recentPresets: [
        `mine:${preset.id}`,
        ...u.recentPresets.filter((n) => n !== `mine:${preset.id}`),
      ].slice(0, 8),
    }));
  };

  // Remember a preset's atmosphere choice. When that preset is the one
  // currently applied (exactly, in either atmosphere state), the toggle
  // re-applies it in the new state right away; an edited-since-applying
  // design is never overwritten by flipping a toggle in the list.
  const togglePresetAtmosphere = (key: string, on: boolean, reapply: (() => void) | null) => {
    setUi((u) => ({ ...u, presetAtmosphere: { ...u.presetAtmosphere, [key]: on } }));
    if (reapply) reapply();
  };

  const resetPresetAtmosphere = () => {
    setUi((u) => ({ ...u, presetAtmosphere: {} }));
    setNotice("Preset atmosphere choices reset — every preset applies with its falling effect on again.");
  };

  const toggleFavoritePreset = (name: string) =>
    setUi((u) => ({
      ...u,
      favoritePresets: u.favoritePresets.includes(name)
        ? u.favoritePresets.filter((n) => n !== name)
        : [...u.favoritePresets, name],
    }));

  const loadDesign = (id: number, payload: string, name: string) => {
    try {
      const parsed = JSON.parse(payload) as Record<string, unknown>;
      commit(
        {
          config: sanitizeConfig(parsed.config),
          // A saved design is a theme, not a bio: loading one must not
          // revert the current bio text to whatever was saved with it.
          preview: {
            ...sanitizePreview(parsed.preview),
            bio: editorRef.current.preview.bio,
          },
          designId: id,
        },
        null,
      );
      setSaveName(name);
      setUi((u) => ({ ...u, view: "design" }));
      setNotice(`Loaded “${name}”. Your bio text was kept.`);
    } catch {
      setNotice("That saved design couldn't be read.");
    }
  };

  const importBundle = () => {
    try {
      const parsed = JSON.parse(importText) as Record<string, unknown>;
      const cfgRaw = (parsed.config ?? parsed) as unknown;
      commit(
        {
          config: sanitizeConfig(cfgRaw),
          ...(parsed.preview
            ? {
                preview: {
                  ...sanitizePreview(parsed.preview),
                  // Same as loading a design: a bundle is a theme, and
                  // importing one must not revert the current bio.
                  bio: editorRef.current.preview.bio,
                },
              }
            : {}),
          designId: null,
        },
        null,
      );
      setImportText("");
      const fromPlatform =
        parsed.platform === "janitor" || parsed.platform === "chub"
          ? parsed.platform
          : null;
      setNotice(
        fromPlatform && fromPlatform !== platform
          ? `Design bundle imported. Heads up: it was exported in ${fromPlatform === "chub" ? "Chub" : "Janitor"} mode, so its custom CSS targets ${fromPlatform === "chub" ? "Chub" : "Janitor"} selectors — check Custom CSS before exporting here. Your bio text was kept.`
          : "Design bundle imported. Your bio text was kept.",
      );
    } catch {
      setNotice("That doesn't look like a design bundle (JSON). Nothing was changed.");
    }
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[var(--bg)]">
        <main className="px-4 py-16 text-center text-[var(--dim)]">
          Opening your profile editor…
        </main>
      </div>
    );
  }

  const phone = ui.previewWidth === "phone";
  const views: Array<[View, string]> = [
    ["design", "Design"],
    ["preview", "Preview"],
    ["export", "Export"],
    ["saved", "Saved"],
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/95 pt-safe backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center px-3 py-2">
          <div className="mr-3 flex rounded-lg border border-[var(--border)] p-0.5" role="group" aria-label="Platform">
            {(
              [
                ["janitor", "Janitor"],
                ["chub", "Chub"],
              ] as Array<[Platform, string]>
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={platform === value}
                aria-label={`${label} platform mode`}
                title={
                  value === "chub"
                    ? "Design for chub.ai: Chub selectors, bio style block + User Theme CSS export. Draft, bio, and saved designs are separate from Janitor's."
                    : "Design for JanitorAI: About Me style block export. Draft, bio, and saved designs are separate from Chub's."
                }
                onClick={() => switchPlatform(value)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  platform === value
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "text-[var(--dim)] hover:text-[var(--text)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <nav aria-label="Editor views" className="flex">
            {views.map(([v, label]) => (
              <button
                key={v}
                type="button"
                aria-pressed={ui.view === v}
                onClick={() => setUi((u) => ({ ...u, view: v }))}
                className={`mr-1 rounded-lg px-3.5 py-2 text-sm font-medium ${
                  ui.view === v
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "text-[var(--dim)] hover:text-[var(--text)]"
                } ${v === "preview" && ui.splitView ? "lg:hidden" : ""}`}
              >
                {label}
                {v === "export" && exportBlocked && (
                  <span aria-label={`${errors.length + pasteErrors.length} export errors`} className="ml-1.5 rounded-full bg-[var(--danger)] px-1.5 text-xs text-white">
                    {errors.length + pasteErrors.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <div className="flex items-center" role="group" aria-label="History">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              aria-label="Undo"
              title="Undo (Ctrl/Cmd+Z)"
              className="mr-1 flex items-center rounded-lg px-2.5 py-2 text-sm text-[var(--dim)] hover:text-[var(--text)] disabled:opacity-35 disabled:hover:text-[var(--dim)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 14 4 9l5-5" />
                <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
              </svg>
              <span className="ml-1 hidden md:inline">Undo</span>
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={!canRedo}
              aria-label="Redo"
              title="Redo (Shift+Ctrl/Cmd+Z)"
              className="mr-1 flex items-center rounded-lg px-2.5 py-2 text-sm text-[var(--dim)] hover:text-[var(--text)] disabled:opacity-35 disabled:hover:text-[var(--dim)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m15 14 5-5-5-5" />
                <path d="M20 9H9.5A5.5 5.5 0 0 0 9.5 20H13" />
              </svg>
              <span className="ml-1 hidden md:inline">Redo</span>
            </button>
          </div>
          <button
            type="button"
            aria-pressed={ui.splitView}
            aria-label="Split view: controls and preview side by side"
            title={
              ui.splitView
                ? "Split view on: controls and preview side by side on wide windows (tabs on narrow). Turn off for full-width controls."
                : "Split view off: controls full width, preview on its own tab. Turn on for side-by-side on wide windows."
            }
            onClick={() =>
              setUi((u) => ({
                ...u,
                splitView: !u.splitView,
                // Turning split on while on the Preview tab lands on
                // Design beside the preview instead of a hidden tab.
                view: !u.splitView && u.view === "preview" ? "design" : u.view,
              }))
            }
            className={`mr-1 flex items-center rounded-lg px-2.5 py-2 text-sm ${
              ui.splitView
                ? "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
                : "text-[var(--dim)] hover:text-[var(--text)]"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M12 4v16" />
            </svg>
            <span className="ml-1.5">Split</span>
          </button>
          <span
            className="ml-auto hidden min-w-0 truncate pl-3 text-sm text-[var(--dim)] sm:block"
            title="Current theme"
          >
            {config.name || "Untitled theme"}
          </span>
        </div>
      </header>

      <main
        className={`mx-auto max-w-[1500px] px-3 pb-10 ${
          ui.splitView ? "lg:flex lg:items-start" : ""
        }`}
      >
        {/* ------------------------------------------------ left panel */}
        <div
          className={
            ui.splitView
              ? `w-full shrink-0 lg:sticky lg:top-[57px] lg:max-h-[calc(100vh-57px)] lg:w-[440px] lg:overflow-y-auto lg:pr-5 ${
                  ui.view === "preview" ? "hidden lg:block" : ""
                }`
              : // Split off: controls take the full width (page scroll,
                // no sticky column); Preview is its own full-width tab.
                `w-full ${ui.view === "preview" ? "hidden" : ""}`
          }
        >
          {!ui.signpostDismissed && ui.view === "design" && (
            <div className="mt-3 rounded-xl border border-[var(--accent)]/50 bg-[var(--surface)] p-4">
              <div className="flex items-start justify-between">
                <h2 className="text-[15px] font-semibold">Start here</h2>
                <button
                  type="button"
                  aria-label="Dismiss start here"
                  onClick={() => setUi((u) => ({ ...u, signpostDismissed: true }))}
                  className="px-2 text-[var(--dim)]"
                >
                  ✕
                </button>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--dim)]">
                <li>Pick a preset below (search, category, ★ favorites, recent), build your own with the <strong className="text-[var(--text)]">Preset wizard</strong>, then adjust each part of the page top to bottom. Presets with a falling effect (snow, sparkles, petals…) have an atmosphere toggle on their row, remembered per preset. The mock profile updates live; use the <strong className="text-[var(--text)]">Jump to section</strong> menu to skip around.</li>
                <li><strong className="text-[var(--text)]">Undo/redo</strong> are in the header (<code>Ctrl/Cmd+Z</code>, add <code>Shift</code> to redo). Applying a preset is one step back.</li>
                <li><strong className="text-[var(--text)]">Split</strong> keeps controls and preview side by side on wide windows. Check the <strong className="text-[var(--text)]">Phone</strong> preview width (above the mock){isChub ? " — Chub stacks the profile column above your cards on narrow screens." : " — Janitor profiles clip badly around 576px."}</li>
                {isChub ? (
                  <li>In <strong className="text-[var(--text)]">Export</strong> there are two Chub surfaces: <strong className="text-[var(--text)]">bio + style</strong> pasted into your profile bio (visitors see it), and a <strong className="text-[var(--text)]">User Theme .css file</strong> for Edit Theme → Upload Custom CSS (only your own view). Full instructions live in Export.</li>
                ) : (
                  <li>In <strong className="text-[var(--text)]">Export</strong>: <strong className="text-[var(--text)]">Copy bio + style</strong> replaces the <em>whole</em> About Me (bio included); <strong className="text-[var(--text)]">Copy style only</strong> pastes over just the old <code>&lt;style&gt;…&lt;/style&gt;</code> block. <strong className="text-[var(--text)]">Replacing the whole About Me with style only eats your bio.</strong> Full pasting instructions live in Export.</li>
                )}
                <li>{isChub ? "Fonts are the Janitor-loaded list; on Chub they render only where Chub or the visitor's device provides them, with generic fallbacks. " : "Fonts are only ones Janitor already loads. "}Your draft, place, favorites, and saved designs are saved in this browser, separately per platform — download a JSON backup from Saved to move them or keep a copy.</li>
              </ul>
            </div>
          )}

          {notice && (
            <p role="status" className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--dim)] shadow-lg">
              {notice}
            </p>
          )}

          {ui.view === "design" || ui.view === "preview" ? (
            <DesignPanel
              config={config}
              preview={preview}
              set={set}
              setConfig={setConfig}
              setPreview={setPreview}
              sectionProps={sectionProps}
              applyPreset={applyPreset}
              applyCustomPreset={applyCustomPreset}
              customPresets={customPresets}
              togglePresetAtmosphere={togglePresetAtmosphere}
              resetPresetAtmosphere={resetPresetAtmosphere}
              deleteCustomPreset={(id) => deleteCustomPreset.mutate(id)}
              wizard={wizard}
              setWizard={setWizard}
              canSave={canSave}
              saveCustomPreset={(args) => saveCustomPreset.mutateAsync(args)}
              savingPreset={saveCustomPreset.isPending}
              applyThemeConfig={applyThemeConfig}
              ui={ui}
              setUi={setUi}
              toggleFavoritePreset={toggleFavoritePreset}
            />
          ) : ui.view === "export" ? (
            <div className="py-3">
              <h2 className="text-lg font-semibold">Export profile CSS</h2>
              {isChub ? (
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Chub has <strong className="text-[var(--text)]">two different CSS surfaces</strong>.
                  Visitor-visible profile styling is HTML + a one-line <code>&lt;style&gt;</code> block
                  inside your <strong className="text-[var(--text)]">profile bio</strong> (verified live
                  on chub.ai 2026-12-28; the deprecated characterhub.org prints it as text instead).
                  Separately, <strong className="text-[var(--text)]">Edit Theme → Upload Custom CSS</strong>{" "}
                  takes a plain .css file that themes <em>only your own view</em> of chat and site —
                  visitors never see it. Both exports are below; don't mix them up.
                </p>
              ) : (
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Janitor keeps profile CSS inside <strong className="text-[var(--text)]">Profile Settings → About me</strong> as a <code>&lt;style&gt;</code> block after your bio. Pick the copy that matches what you are replacing:
                </p>
              )}
              <div className="mt-4">{pasteReadyCopyButtons("top")}</div>
              <p className="mt-2 text-sm text-[var(--dim)]">
                These two are the paste-ready copies for {isChub ? "your Chub bio" : "Janitor About Me"} — each
                includes the <code>&lt;style&gt;</code> wrapper. Raw CSS further down has no wrapper:
                pasting it into {isChub ? "your bio" : "About Me"} prints it as plain text instead of applying it.
              </p>
              <div className="mt-4">
                <label htmlFor="export-bio" className="text-sm font-semibold">
                  Your bio text
                </label>
                <p className="mt-0.5 text-sm text-[var(--dim)]">
                  Your real {isChub ? "Chub bio" : "About Me"} words (kept separate per platform). Saved in this browser with your draft, shown in
                  the preview, and included in <strong className="text-[var(--text)]">Copy bio + style</strong> —
                  keep it current here and a style update never has to eat it. Plain
                  text: a blank line starts a new paragraph, a single line break stays
                  a line break, and <code>[label](https://…)</code> makes a link. HTML
                  tags print as visible text, so a bio copied from{" "}
                  {isChub ? "Janitor" : "a profile page"} needs converting first — a
                  button appears below if this field contains HTML.{" "}
                  {preview.bio.length.toLocaleString()} / {BIO_MAX_LENGTH.toLocaleString()} characters.
                </p>
                {seededBio && (
                  <p className="mt-1.5 text-sm text-[var(--warn)]">
                    ⚠ This is still the seeded sample bio. Replace it with your real
                    bio before using Copy bio + style, or the sample is what lands on
                    your profile. (Copy style only doesn't touch your bio either way.)
                  </p>
                )}
                {bioEmpty && (
                  <p className="mt-1.5 text-sm text-[var(--warn)]">
                    ⚠ The bio field is empty, so Copy bio + style is off — it would
                    replace your whole {isChub ? "Chub bio" : "About Me"} with style alone. Type your bio here,
                    or use Copy style only over the old style block.
                  </p>
                )}
                <textarea
                  id="export-bio"
                  value={preview.bio}
                  rows={7}
                  maxLength={BIO_MAX_LENGTH}
                  onChange={(e) => setPreview((p) => ({ ...p, bio: e.target.value }))}
                  placeholder={isChub ? "Your Chub bio…" : "Your about-me bio…"}
                  className="mt-1.5 w-full px-3 py-2 text-sm leading-relaxed"
                />
                {bioHtml && (
                  <div className="mt-2 rounded-xl border border-[var(--warn)] bg-[var(--surface)] p-3">
                    <p className="text-sm text-[var(--warn)]">
                      ⚠ This bio contains HTML tags (
                      {bioHtml.tags.map((t) => `<${t}>`).join(", ")})
                      {bioHtml.escaped ? ", in escaped form," : ""} — probably
                      copied from {isChub ? "Janitor's About Me" : "a profile page"}. This
                      field is plain text, so Copy bio + style would print those tags as
                      visible text on your {isChub ? "Chub profile" : "About Me"} (the{" "}
                      {"&lt;p&gt;…"} look) and encode underscores in link URLs. Convert it
                      first: paragraphs and line breaks are kept, links become{" "}
                      <code>[label](url)</code>
                      {bioHtml.hasStyleBlock
                        ? ", and the pasted <style> block is dropped (the editor generates its own)"
                        : ""}
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const converted = convertBioHtmlToPlainText(preview.bio);
                        commit(
                          { preview: { ...editorRef.current.preview, bio: converted } },
                          null,
                        );
                        setNotice(
                          "Bio converted from HTML to plain text — paragraphs, line breaks, and links kept. Undo brings the HTML version back if that wasn't what you wanted.",
                        );
                      }}
                      className="mt-2 w-full rounded-lg bg-[var(--accent)] px-4 py-3 font-semibold text-[var(--on-accent)] sm:w-auto"
                    >
                      Convert HTML bio to plain text
                    </button>
                    <p className="mt-2 text-sm text-[var(--dim)]">
                      If those tags are meant to show literally, leave the bio as is —
                      export prints them as text on purpose then.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                <h3 className="text-sm font-semibold">Export check</h3>
                {pasteErrors.length === 0 ? (
                  <p className="mt-1.5 text-sm text-[var(--ok)]">
                    {isChub ? (
                      <>✓ Chub paste check: {pasteCheck.ruleCount} rules, {pasteCheck.length.toLocaleString()}{" "}
                      characters, CSS all on one line inside one <code>&lt;style&gt;</code> block, Follow/Block/
                      navigation/🔥 untouched. Chub's bio length limit isn't publicly documented, so
                      length is reported, not blocked. First live paste (2026-12-29) landed the
                      style block in the bio; still check your profile after pasting, and keep the
                      bio text above plain — HTML in it prints as visible tags.</>
                    ) : (
                      <>✓ Paste check: {pasteCheck.ruleCount} rules,{" "}
                      {pasteCheck.length.toLocaleString()} characters, one rule per line with
                      no comments, blank lines, indented lines, or <code>*</code>/<code>/</code>/<code>~</code>/<code>+</code>{" "}
                      characters — the shape Janitor's About Me applies whole instead of
                      printing as bio text.</>
                    )}
                  </p>
                ) : (
                  pasteErrors.map((e, i) => (
                    <p key={`p${i}`} className="mt-1.5 text-sm text-[var(--danger)]">⛔ {e.message}</p>
                  ))
                )}
                {pasteCheck.issues
                  .filter((i) => i.level === "warning")
                  .map((w, i) => (
                    <p key={`pw${i}`} className="mt-1.5 text-sm text-[var(--warn)]">⚠ {w.message}</p>
                  ))}
                {!bioEmpty && bioPasteErrors.length === 0 && !bioHtml && (
                  <p className="mt-1.5 text-sm text-[var(--ok)]">
                    ✓ Bio + style check: {bioPasteCheck.paragraphCount}{" "}
                    {bioPasteCheck.paragraphCount === 1 ? "bio paragraph" : "bio paragraphs"},{" "}
                    {bioPasteCheck.length.toLocaleString()} characters all together
                    {isChub
                      ? ", bio wrapped in its panel div with the one-line style block after it — safe to replace the whole Chub bio with."
                      : ", plain bio text immediately followed by the style block on the same line, tags hugging the CSS and no blank line or newline around them — safe to replace the whole About Me with."}
                  </p>
                )}
                {bioPasteCheck.issues
                  .filter((issue) => issue.message.toLowerCase().includes("bio + style check"))
                  .map((issue, i) =>
                  issue.level === "error" ? (
                    <p key={`bp${i}`} className="mt-1.5 text-sm text-[var(--danger)]">⛔ {issue.message}</p>
                  ) : (
                    <p key={`bp${i}`} className="mt-1.5 text-sm text-[var(--warn)]">⚠ {issue.message}</p>
                  ),
                )}
                {errors.map((e, i) => (
                  <p key={`e${i}`} className="mt-1.5 text-sm text-[var(--danger)]">⛔ {e.message}</p>
                ))}
                {warnings.map((w, i) => (
                  <p key={`w${i}`} className="mt-1.5 text-sm text-[var(--warn)]">⚠ {w.message}</p>
                ))}
                {exportBlocked && (
                  <p className="mt-2 text-sm text-[var(--dim)]">
                    {isChub
                      ? "Export is blocked until the errors are fixed — they'd break out of the bio style block or hide/obstruct Follow, Block, navigation, or the NSFW flame."
                      : "Export is blocked until the errors are fixed — they'd either be stripped by Janitor, break its malicious-CSS rules, or make About Me print the CSS as plain text."}
                  </p>
                )}
              </div>

              {contrastFails.length > 0 && (
                <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <h3 className="text-sm font-semibold">Contrast warnings</h3>
                  {contrastFails.map((c) => (
                    <p key={c.label} className="mt-1.5 text-sm text-[var(--warn)]">
                      ⚠ {c.label}: {c.ratio.toFixed(2)}:1 (aim for {c.minimum}:1)
                    </p>
                  ))}
                </div>
              )}
              {contrastFails.length === 0 && (
                <p className="mt-4 text-sm text-[var(--ok)]">✓ All checked text pairs meet contrast minimums.</p>
              )}

              <p className="text-xs text-[var(--dim)]">
                <strong className="text-[var(--text)]">Copy bio + style</strong> replaces the
                whole {isChub ? "Chub bio" : "About Me"} (bio included).{" "}
                <strong className="text-[var(--text)]">Copy style only</strong> replaces just
                the old <code>&lt;style&gt;…&lt;/style&gt;</code> block — never the whole{" "}
                {isChub ? "bio" : "About Me"}, or your bio is eaten. Raw CSS (advanced, further down)
                is the same stylesheet without the tags — never paste it into{" "}
                {isChub ? "your bio" : "About Me"}; without the wrapper it prints as plain text.
                {isChub && " The User Theme .css file below is a different surface entirely (your own view only)."}
              </p>

              <div className="mt-4">
                <label htmlFor="theme-name" className="text-sm text-[var(--dim)]">{isChub ? "Theme name (for your saved design, download filenames, and the User Theme file header)" : "Theme name (for your saved design and download filenames — not pasted to Janitor; comments cut its stylesheet)"}</label>
                <input
                  maxLength={120}
                  id="theme-name"
                  type="text"
                  value={config.name}
                  onChange={(e) => setConfig((c) => ({ ...c, name: e.target.value }))}
                  className="mt-1 w-full px-3 py-2"
                />
              </div>
              <div className="mt-3">
                <label htmlFor="credit-line" className="text-sm text-[var(--dim)]">
                  {isChub ? "Credit line — if this builds on someone's template, name them (put the credit in your bio text above; the one-line style block can't carry it)" : "Credit line — if this builds on someone's template, name them (Janitor requires permission + credit; the style can't carry it in a comment, so put the credit in your bio text above)"}
                </label>
                <input
                  id="credit-line"
                  type="text"
                  value={config.credit}
                  onChange={(e) => setConfig((c) => ({ ...c, credit: e.target.value }))}
                  placeholder="e.g. Based on a template by @creator, used with permission"
                  className="mt-1 w-full px-3 py-2"
                />
              </div>

              <h3 className="mt-5 text-[15px] font-semibold">Downloads & other formats</h3>
              <p className="mt-2 text-sm font-semibold">
                Paste-ready copies (with the <code>&lt;style&gt;</code> wrapper)
              </p>
              <div className="mt-2">{pasteReadyCopyButtons("downloads")}</div>
              <p className="mt-3 text-sm text-[var(--warn)]">
                ⚠ Raw CSS below is the stylesheet <em>without</em> its <code>&lt;style&gt;</code> wrapper —
                advanced use only (inspecting or reusing the rules elsewhere). Pasting raw CSS into{" "}
                {isChub ? "your Chub bio" : "Janitor About Me"} prints it as plain text on your profile.
                To paste into {isChub ? "your bio" : "About Me"}, use{" "}
                <strong>Copy bio + style</strong> or <strong>Copy style only</strong> just above.
              </p>
              <div className="mt-2 flex flex-wrap">
                <button
                  type="button"
                  disabled={bioExportBlocked}
                  onClick={downloadBioStyleBlock}
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 disabled:opacity-40"
                >
                  Download bio + style
                </button>
                <button
                  type="button"
                  disabled={exportBlocked}
                  onClick={downloadStyleBlock}
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 disabled:opacity-40"
                >
                  {"Download style only"}
                </button>
                <button
                  type="button"
                  disabled={exportBlocked}
                  onClick={() => {
                    setExportFormat("raw");
                    copyText(
                      css,
                      "Raw CSS",
                      isChub
                        ? "⚠ Raw CSS copied — advanced, not paste-ready: it has no <style> wrapper, so pasting it into your Chub bio prints it as text. For your bio use Copy bio + style or Copy style only just above in Downloads & other formats; for your own view use the User Theme .css below."
                        : "⚠ Raw CSS copied — advanced, not paste-ready: it has no <style> wrapper, so pasting it into Janitor About Me prints it as plain text. To paste into Janitor, use Copy bio + style or Copy style only just above in Downloads & other formats.",
                    );
                  }}
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 disabled:opacity-40"
                >
                  {copied === "Raw CSS" ? "Copied ✓" : "Copy raw CSS (advanced — not paste-ready)"}
                </button>
                <button
                  type="button"
                  disabled={exportBlocked}
                  onClick={downloadCss}
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 disabled:opacity-40"
                >
                  Download raw .css (advanced — not paste-ready)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      JSON.stringify({ platform, config, preview }, null, 2),
                      "Design bundle",
                    )
                  }
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5"
                >
                  {copied === "Design bundle" ? "Copied ✓" : "Copy design bundle (JSON)"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadText(
                      JSON.stringify({ platform, config, preview }, null, 2),
                      `${themeSlug}-${platform}-design-bundle.json`,
                      "application/json",
                      "Design bundle",
                    )
                  }
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5"
                >
                  Download design bundle (JSON)
                </button>
              </div>
              {isChub && (
                <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <h3 className="text-sm font-semibold">Chub User Theme (your own view only)</h3>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    In Chub: profile → <strong className="text-[var(--text)]">Edit Theme</strong> →
                    turn on <strong className="text-[var(--text)]">Custom CSS Enabled</strong> (and{" "}
                    <strong className="text-[var(--text)]">Show Background Image</strong> if you use
                    one), then <strong className="text-[var(--text)]">Upload Custom CSS</strong> with
                    this plain .css file — no <code>&lt;style&gt;</code> tags in it. It themes your
                    chat and site view (font size, line height, card font size, and in-chat avatar
                    size stay as panel settings); <strong className="text-[var(--text)]">profile
                    visitors never see it</strong>. For visitor-visible styling use bio + style above.
                    Theme Presets in that panel are Chub's own; this file doesn't change them.
                  </p>
                  <div className="mt-2 flex flex-wrap">
                    <button
                      type="button"
                      disabled={exportBlocked}
                      onClick={downloadThemeCss}
                      className="mb-2 mr-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)] disabled:opacity-40"
                    >
                      Download User Theme .css
                    </button>
                    <button
                      type="button"
                      disabled={exportBlocked}
                      onClick={() => { setExportFormat("theme"); copyText(themeCss, "User Theme CSS"); }}
                      className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 disabled:opacity-40"
                    >
                      {copied === "User Theme CSS" ? "Copied ✓" : "Copy User Theme CSS"}
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Suggested panel colors to match this theme (type them into Edit Theme):
                  </p>
                  <ul className="mt-1 grid grid-cols-1 gap-x-4 text-sm text-[var(--dim)] sm:grid-cols-2">
                    {themePanelValues.map(([label, value]) => (
                      <li key={label} className="flex items-center justify-between py-0.5">
                        <span>{label}</span>
                        <span className="flex items-center font-mono text-xs">
                          <span
                            aria-hidden
                            className="mr-1.5 inline-block h-3.5 w-3.5 rounded border border-[var(--border)]"
                            style={{ background: value.split(",")[0] }}
                          />
                          {value}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        themePanelValues.map(([label, value]) => `${label}: ${value}`).join("\n"),
                        "Panel colors",
                      )
                    }
                    className="mt-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                  >
                    {copied === "Panel colors" ? "Copied ✓" : "Copy panel colors"}
                  </button>
                </div>
              )}
              {isChub && (
                <details className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                  <summary className="cursor-pointer text-sm font-semibold">How pasting into Chub works (read once)</summary>
                  <div className="mt-2 space-y-3 text-sm text-[var(--dim)]">
                    <p>
                      <strong className="text-[var(--text)]">Visitor-visible profile — bio + style.</strong>{" "}
                      Paste into your profile bio/description in profile settings.{" "}
                      <strong className="text-[var(--text)]">Copy bio + style</strong> replaces the whole
                      bio (your words ride along inside a <code>praesidium-bio</code> panel div, with the
                      one-line <code>&lt;style&gt;</code> block after it).{" "}
                      <strong className="text-[var(--text)]">Copy style only</strong> replaces just the old{" "}
                      <code>&lt;style&gt;…&lt;/style&gt;</code> block inside the bio — keep the panel div
                      and your words above it. Keep the style block on one line exactly as copied; the
                      community guide warns multi-line styles get dropped or printed.
                    </p>
                    <p>
                      Use <strong className="text-[var(--text)]">chub.ai</strong>, not characterhub.org —
                      the deprecated UI prints the style block as visible text (verified 2026-12-28).
                      Selectors are Chub's Ant Design classes (<code>.ant-card</code>,{" "}
                      <code>.ant-tag</code>, <code>.quote-color</code>…), verified against live profiles;
                      they can break when Chub rearranges its page. Follow and Block this user share one
                      class, so both wear the button theme and neither is ever hidden or relabeled; the
                      🔥 NSFW tag stays readable. Object card designs (book, polaroid, tarot…) simplify
                      to their colors on Chub cards, and display fonts render only where Chub or the
                      visitor's device provides them.
                    </p>
                    <p className="text-[var(--warn)]">
                      ⚠ Still unverified: Chub's bio length limit isn't publicly documented, and
                      the first live paste (2026-12-29) showed the style block lands but an HTML
                      bio copied from Janitor prints as escaped plain text — the bio field above
                      warns and offers conversion when it spots HTML. After pasting, reload your
                      profile signed-out (or in a private window) and confirm the theme applies, the bio
                      words are intact, and Follow/Block are visible — then tell the editor's author what
                      you saw.
                    </p>
                  </div>
                </details>
              )}
              {!isChub && (
              <details className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                <summary className="cursor-pointer text-sm font-semibold">How pasting into Janitor works (read once)</summary>
                <h3 className="text-sm font-semibold">Where this goes on Janitor</h3>
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Janitor has no separate profile CSS field — profile CSS lives{" "}
                  <strong className="text-[var(--text)]">
                    inside About Me as a <code>&lt;style&gt;</code> block, after your bio text
                  </strong>
                  . There are two paste-ready copies, and they replace different things —
                  pick the one that matches what you're about to select on Janitor.
                  Go to <strong className="text-[var(--text)]">Profile Settings → About me</strong>{" "}
                  (the verified route — the <code>&lt;style&gt;</code> block survives saving there).
                </p>
                <div className="mt-3 space-y-3 text-sm text-[var(--dim)]">
                  <div>
                    <p>
                      <strong className="text-[var(--text)]">Updating the style, keeping your bio — Copy style only.</strong>{" "}
                      In About Me, select <em>only</em> the old{" "}
                      <code>&lt;style&gt;…&lt;/style&gt;</code> block — from{" "}
                      <code>&lt;style&gt;</code> through <code>&lt;/style&gt;</code>,
                      including any CSS text an older export left printed in the bio —
                      and paste over that selection. Leave everything above it (your bio)
                      untouched. No old block yet? Click at the very end, right after
                      your last bio paragraph, and paste there.
                    </p>
                    <p className="mt-1 text-[var(--warn)]">
                      ⚠ Don't select-all and replace the whole About Me with style
                      only — that eats your bio. Style only is for replacing the old
                      style block, nothing else.
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong className="text-[var(--text)]">Replacing the whole About Me — Copy bio + style.</strong>{" "}
                      This is your bio text from the field above as plain text
                      (line breaks kept, no paragraph-tag wrapper — Janitor dropped the style
                      after paragraph tags) immediately followed by the style block
                      on the same line, in one paste. Select all
                      in About Me and paste over it; the bio comes with it, so nothing
                      is eaten. Only use it once the bio field above holds the words
                      you actually want on your profile.
                    </p>
                  </div>
                  <p>
                    Either way:{" "}
                    <strong className="text-[var(--text)]">
                      paste exactly as copied — don't add a blank line or newline
                      before, inside, or after the style block (the tags hug the
                      CSS on purpose), and don't reformat it
                    </strong>{" "}
                    — Janitor reads About Me as Markdown and cuts the stylesheet at blank
                    lines, indented lines, comments, and <code>*</code>/<code>/</code>/<code>~</code>/<code>+</code>{" "}
                    characters, printing the rest as plain text in your bio. Both exports
                    are already shaped to avoid all of that (one rule per line, no
                    comments, plain bio text, no blank lines anywhere). Then
                    Save Changes and reload your profile to see it.
                  </p>
                </div>
                <p className="mt-2 text-sm text-[var(--warn)]">
                  ⚠ Don't paste through the Edit-profile <code>&lt;/&gt;</code> source dialog —
                  it strips <code>&lt;style&gt;</code> blocks on save, so the theme silently
                  never applies. Because comments cut Janitor's stylesheet, the style
                  carries no theme name or credit line — if a credit matters, put it in
                  your bio text above and it rides along with Copy bio + style.
                </p>
                <p className="mt-2 text-sm text-[var(--dim)]">
                  Raw CSS (no <code>&lt;style&gt;</code> tags) is still available below for
                  advanced use if you want the stylesheet on its own — but never paste it into
                  About Me: without the wrapper Janitor prints it as plain bio text. Selectors are stable{" "}
                  <code>.pp-*</code> / <code>.profile-*</code> labels (the JAI Page Breakdown by
                  Puppy / PuppyWasTaken) — they can still break if Janitor rearranges its page, but
                  hashed <code>.css-*</code> classes break far more often, so none are used.
                </p>
              </details>
              )}

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <label htmlFor="export-css" className="text-sm text-[var(--dim)]">
                  {exportFormat === "bioStyle"
                    ? `Ready to paste — bio + style, whole ${isChub ? "Chub bio" : "About me"} (${bioStyleBlock.length.toLocaleString()} characters)`
                    : exportFormat === "style"
                      ? `Ready to paste — style only, over the old style block (${styleBlock.length.toLocaleString()} characters)`
                      : exportFormat === "theme" && isChub
                        ? `Chub User Theme .css file — own view only (${themeCss.length.toLocaleString()} characters)`
                        : `Raw CSS — advanced, NOT paste-ready: no <style> wrapper, pasting into ${isChub ? "your bio" : "About Me"} prints it (${css.length.toLocaleString()} characters)`}
                </label>
                <span className="flex flex-wrap gap-1" role="group" aria-label="Export format shown">
                  {(
                    (isChub
                      ? [
                          ["bioStyle", "Bio + style"],
                          ["style", "Style only"],
                          ["raw", "Raw CSS (advanced)"],
                          ["theme", "User Theme .css"],
                        ]
                      : [
                          ["bioStyle", "Bio + style"],
                          ["style", "Style only"],
                          ["raw", "Raw CSS (advanced)"],
                        ]) as Array<["bioStyle" | "style" | "raw" | "theme", string]>
                  ).map(([format, label]) => (
                    <button
                      key={format}
                      type="button"
                      aria-pressed={exportFormat === format}
                      onClick={() => setExportFormat(format)}
                      className={`rounded-lg px-3 py-1.5 text-sm ${
                        exportFormat === format
                          ? "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
                          : "text-[var(--dim)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold">
                Paste-ready copies (with the <code>&lt;style&gt;</code> wrapper)
              </p>
              <div className="mt-2">{pasteReadyCopyButtons("textarea")}</div>
              <div className="mt-3">
                <AboutMeBudgetMeter
                  styleLength={styleBlock.length}
                  bioLength={Math.max(0, bioStyleBlock.length - styleBlock.length)}
                  isChub={isChub}
                />
              </div>
              <textarea
                id="export-css"
                readOnly
                value={
                  exportFormat === "bioStyle"
                    ? bioStyleBlock
                    : exportFormat === "style"
                      ? styleBlock
                      : exportFormat === "theme" && isChub
                        ? themeCss
                        : css
                }
                rows={22}
                className="mt-1 w-full px-3 py-2 font-mono text-xs leading-relaxed"
                spellCheck={false}
              />

              <h3 className="mt-6 text-[15px] font-semibold">Import a design bundle</h3>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Paste a bundle copied from this editor to restore its settings.
              </p>
              <textarea
                aria-label="Design bundle JSON to import"
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                rows={4}
                className="mt-2 w-full px-3 py-2 font-mono text-xs"
                spellCheck={false}
                placeholder='{"config": {…}, "preview": {…}}'
              />
              <button
                type="button"
                disabled={!importText.trim()}
                onClick={importBundle}
                className="mt-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 disabled:opacity-40"
              >
                Import bundle
              </button>
            </div>
          ) : (
            <div className="py-3">
              <h2 className="text-lg font-semibold">Saved designs — {isChub ? "Chub" : "Janitor"}</h2>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Saved designs are kept separately per platform; switch platform in the
                header to see the other library. Presets and My presets are shared.
              </p>
              {!canSave && (
                <p className="mt-2 rounded-lg bg-[var(--surface)] px-3 py-2 text-sm text-[var(--warn)]">
                  Browser storage is unavailable here, so designs can't be saved. Your work
                  stays in this tab — copy bio + style or a design bundle from Export to keep it.
                </p>
              )}
              {canSave && (
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Saved in this browser only.
                  {placeSavedAt &&
                    ` Your place and draft last saved ${new Date(placeSavedAt).toLocaleString()}.`}
                </p>
              )}
              <StorageMeter
                refreshKey={`${designsQuery.data?.designs.length ?? 0}:${placeSavedAt ?? ""}`}
              />
              <div className="mt-4 flex">
                <input
                  maxLength={120}
                  type="text"
                  aria-label="Design name"
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  placeholder={config.name || "Design name"}
                  className="mr-2 min-w-0 flex-1 px-3 py-2"
                />
                <button
                  type="button"
                  disabled={!canSave || saveDesign.isPending}
                  onClick={() =>
                    saveDesign.mutate({
                      id: currentDesignId ?? undefined,
                      name: (saveName || config.name || "Untitled theme").trim(),
                      payload: JSON.stringify({ platform, config, preview }),
                    })
                  }
                  className="rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)] disabled:opacity-40"
                >
                  {currentDesignId ? "Save changes" : "Save design"}
                </button>
              </div>
              {currentDesignId && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentDesignId(null);
                    setNotice("Next save will create a new design instead of updating the loaded one.");
                  }}
                  className="mt-2 text-sm text-[var(--dim)] underline"
                >
                  Save as a new design instead
                </button>
              )}
              <ul className="mt-4 space-y-2">
                {(designsQuery.data?.designs ?? [])
                  .filter((d) => {
                    try {
                      const parsed = JSON.parse(d.payload) as Record<string, unknown>;
                      // Designs saved before Chub mode have no platform: Janitor's.
                      return (parsed.platform === "chub" ? "chub" : "janitor") === platform;
                    } catch {
                      return platform === "janitor";
                    }
                  })
                  .map((d) => (
                  <li
                    key={d.id}
                    className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">
                        {d.name}
                        {d.id === currentDesignId && (
                          <span className="ml-2 text-xs text-[var(--accent)]">loaded</span>
                        )}
                      </span>
                      <span className="block text-xs text-[var(--dim)]">
                        Updated {new Date(d.updated_at).toLocaleString()}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => loadDesign(d.id, d.payload, d.name)}
                      className="mr-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${d.name}`}
                      onClick={() => deleteDesign.mutate(d.id)}
                      className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--danger)]"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
              {designsQuery.data &&
                designsQuery.data.designs.every((d) => {
                  try {
                    const parsed = JSON.parse(d.payload) as Record<string, unknown>;
                    return (parsed.platform === "chub" ? "chub" : "janitor") !== platform;
                  } catch {
                    return platform !== "janitor";
                  }
                }) && (
                  <p className="mt-3 text-sm text-[var(--dim)]">
                    No saved {isChub ? "Chub" : "Janitor"} designs yet. Name this theme above
                    and save it — it stays in this browser.
                  </p>
                )}
              <h3 className="mt-8 text-[15px] font-semibold">Backup &amp; move browsers</h3>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Everything here lives in this browser's local storage — clearing site
                data erases it, and another browser or device starts empty. A backup
                file holds all your saved designs, your draft, and your preferences;
                restore it here or in any other browser running this editor.
              </p>
              <div className="mt-3 flex flex-wrap items-center">
                <button
                  type="button"
                  onClick={downloadBackup}
                  className="mb-2 mr-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5"
                >
                  Download backup (JSON)
                </button>
                <label className="mb-2 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                  Restore from backup…
                  <input
                    type="file"
                    accept=".json,application/json"
                    aria-label="Backup JSON file to restore"
                    className="sr-only"
                    onChange={(e) => {
                      void pickBackupFile(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              {pendingBackup && (
                <div className="mt-2 rounded-xl border border-[var(--warn)]/60 bg-[var(--surface)] p-3">
                  <p className="text-sm">
                    Restore <strong>{pendingBackup.name}</strong>? It replaces the saved
                    designs, draft, and preferences in this browser. Download a backup
                    first if you want to keep what's here now.
                  </p>
                  <div className="mt-2 flex flex-wrap">
                    <button
                      type="button"
                      onClick={restoreBackup}
                      className="mb-1 mr-2 rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)]"
                    >
                      Replace everything with this backup
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingBackup(null)}
                      className="mb-1 rounded-lg border border-[var(--border)] px-4 py-2"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* --------------------------------------------------- preview */}
        <div
          className={`min-w-0 flex-1 pt-3 ${
            ui.view === "preview"
              ? ui.splitView
                ? "lg:pl-2"
                : ""
              : ui.splitView
                ? "hidden lg:block lg:pl-2"
                : "hidden"
          }`}
        >
          <div className="flex flex-wrap items-center pb-2">
            <span className="mr-2 text-sm font-semibold">Mock preview</span>
            <span className="mr-2 text-xs text-[var(--dim)]">Preview width</span>
            {(["desktop", "phone"] as const).map((w) => (
              <button
                key={w}
                type="button"
                aria-pressed={ui.previewWidth === w}
                aria-label={`${w === "desktop" ? "Desktop" : "Phone (360px)"} preview width`}
                onClick={() => setUi((u) => ({ ...u, previewWidth: w }))}
                className={`mr-1 rounded-lg px-3 py-1.5 text-sm ${
                  ui.previewWidth === w
                    ? "border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
                    : "text-[var(--dim)]"
                }`}
              >
                {w === "desktop" ? "Desktop" : "Phone"}
              </button>
            ))}
            <span className="text-xs text-[var(--dim)]">
              {phone ? "360px — mobile rules applied." : "Styled by the exact CSS Export produces."}
            </span>
          </div>
          {isChub ? (
            <MockChub config={config} preview={preview} phone={phone} />
          ) : (
            <MockProfile config={config} preview={preview} phone={phone} />
          )}
          <p className="px-1 py-2 text-xs text-[var(--dim)]">
            {isChub
              ? "Sample cards. Follow and Block this user share one class on Chub — both are restyled, never hidden, moved, or relabeled; navigation, tabs, and the 🔥 NSFW tag stay visible too."
              : "Sample bots. Tap the follow button to preview its following state. Options (block/report), header, notifications, and the mobile bottom nav are restyled only — never hidden, moved, or relabeled."}
          </p>
        </div>
      </main>

      <footer className="border-t border-[var(--border)] pb-safe">
        <div className="mx-auto max-w-[1500px] px-3 py-4 text-sm text-[var(--dim)]">
          <p>
            Praesidium Profile Editor (Janitor + Chub) by Sana Praesidium — the Vintermyr
            Winter preset, and the project that spawned these editors, is where it started.
            Not affiliated with JanitorAI or Chub.{" "}
            <a href={KOFI_URL} target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">
              Support on Ko-fi
            </a>{" · "}
            <a href="https://sanaprae.github.io/praesidium-css-editor/" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">
              Bio editor ↗
            </a>
          </p>
          <details className="mt-2">
            <summary className="cursor-pointer font-semibold text-[var(--text)]">Credits &amp; terms</summary>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Puppy / PuppyWasTaken —{" "}
                <a href="https://rentry.co/jaielements" target="_blank" rel="noreferrer" className="underline">JAI Page Breakdown</a>{" "}
                selector map,{" "}
                <a href="https://puppywastaken.github.io/JAI-Bio-Builder/" target="_blank" rel="noreferrer" className="underline">JAI Bio Builder</a>, and{" "}
                <a href="https://puppywastaken.github.io/puppygradients/" target="_blank" rel="noreferrer" className="underline">Text Gradients</a>.
                Referenced with permission; no code, templates, or classes used — knowledge only.
              </li>
              <li>
                Tigerdropped —{" "}
                <a href="https://tigerdropped.github.io/tigerfonts/" target="_blank" rel="noreferrer" className="underline">Tigerfonts</a>,
                the catalog of fonts Janitor already loads (the font picker offers exactly those).
                No credit requirement stated; credited as courtesy.
              </li>
              <li>333Faerieology — bio tutorial workflow; Tezavrus, credited by her as her teacher.</li>
              <li>
                JanitorAI Code Collection (lunaxlee, with contributors Ikyokeye, Maddieismystar,
                Rosewing, Ursium, weirdykins, Iorveths, Oishiidesu, Silverado, and Crowbirdie) —
                base codes free to modify and use as reference.
              </li>
              <li>
                Temani Afif —{" "}
                <a href="https://css-generators.com" target="_blank" rel="noreferrer" className="underline">CSS Generators</a>.
                No credit requirement stated; credited as courtesy.
              </li>
              <li>
                Google Fonts — the preview loads Janitor's font families from Google Fonts so the
                mock renders the way visitors will see it. Exports never import fonts; they only
                name families Janitor already has.
              </li>
              <li>
                Kazra —{" "}
                <a href="https://kkazra.github.io/CSS-Profile-Customization-Help-CHUB.AI/" target="_blank" rel="noreferrer" className="underline">CSS Profile Customization Help for Chub.AI</a>{" "}
                (checked 2025-09-26), the community selector guide Chub mode's selectors were
                verified against live chub.ai profiles. Inspiration only; no code copied.
              </li>
              <li>
                Sana Praesidium — the editor and its presets.{" "}
                <a href={KOFI_URL} target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">
                  Support on Ko-fi
                </a>
              </li>
            </ul>
            <p className="mt-2">
              Preset terms: presets are free to use on your own profiles, bios, and character
              cards. Credit Sana Praesidium / Praesidium Profile Editor where the design
              appears. Please don't resell the presets themselves, use them for paid
              commissions, or claim them as your own work. The editor's code is MIT-licensed
              (see the repository LICENSE). If a design builds on someone else's
              template, Janitor requires their permission and credit — the Export tab has a
              credit-line field for that. Follow-button relabeling is Janitor-only (on Chub it
              would rename Block too); this editor never hides, moves, or relabels block,
              report, options, or navigation on either site.
            </p>
          </details>
        </div>
      </footer>
    </div>
  );
}

// ------------------------------------------------------------ design panel

const SECTION_GROUPS: Array<[string, string[]]> = [
  ["Start", ["Presets"]],
  ["Page frame", ["Page background", "Atmosphere", "Header", "Footer"]],
  ["Profile header", ["Profile box", "Avatar", "Username", "Stats"]],
  ["Bio & follow button", ["Bio panel", "Follow & options"]],
  ["Characters", ["Tabs & character controls", "Bot cards"]],
  ["Effects", ["Neon glow", "Cursor"]],
  ["Mock content & advanced", ["Preview content", "Custom CSS"]],
];
const ALL_SECTIONS = SECTION_GROUPS.flatMap(([, titles]) => titles);

function GroupHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-5 pb-0.5 text-[13px] font-bold tracking-wide text-[var(--accent)]">
      {children}
    </h3>
  );
}

function Subhead({ children }: { children: ReactNode }) {
  return (
    <h4 className="pt-3 pb-0.5 text-[13px] font-semibold text-[var(--text)]">{children}</h4>
  );
}

// Compact preset browser: search + category dropdown + sort, starred
// favorites and recently applied, grouped compact rows with color dots.
// Applying is one tap on the row; the star is a separate button.
// Serialized preset configs, computed once: isExact compares against
// these instead of re-stringifying every preset on every render.
// credit/customCss survive applying a preset, so both sides blank
// them before comparing — no regex splicing, which would interpret
// $&, $', and $$ inside a credit line or custom CSS.
const PRESET_CONFIG_JSON = new Map<string, string>();

interface PresetRow {
  key: string; // preset name (built-in) or "mine:<id>" (custom)
  name: string;
  category: string;
  blurb: string;
  config: ProfileConfig;
  mine: CustomPreset | null;
}

function PresetBrowser({
  config,
  ui,
  setUi,
  applyPreset,
  applyCustomPreset,
  customPresets,
  togglePresetAtmosphere,
  resetPresetAtmosphere,
  deleteCustomPreset,
  toggleFavoritePreset,
  openWizard,
}: {
  config: ProfileConfig;
  ui: UiState;
  setUi: (fn: (u: UiState) => UiState) => void;
  applyPreset: (name: string, atmosphereOverride?: boolean) => void;
  applyCustomPreset: (preset: CustomPreset, atmosphereOverride?: boolean) => void;
  customPresets: CustomPreset[];
  togglePresetAtmosphere: (key: string, on: boolean, reapply: (() => void) | null) => void;
  resetPresetAtmosphere: () => void;
  deleteCustomPreset: (id: number) => void;
  toggleFavoritePreset: (name: string) => void;
  openWizard: (editingId: number | null) => void;
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const query = ui.presetQuery.trim().toLowerCase();
  const matches = (row: PresetRow) =>
    !query ||
    row.name.toLowerCase().includes(query) ||
    row.category.toLowerCase().includes(query) ||
    row.blurb.toLowerCase().includes(query);
  const allRows: PresetRow[] = [
    ...customPresets.map((preset) => ({
      key: `mine:${preset.id}`,
      name: preset.name,
      category: "My presets",
      blurb: preset.blurb || "Your own preset, built in the wizard.",
      config: preset.config,
      mine: preset,
    })),
    ...PRESETS.map((p) => ({
      key: p.name,
      name: p.name,
      category: p.category,
      blurb: p.blurb,
      config: p.config,
      mine: null,
    })),
  ];
  let shown = allRows.filter(matches);
  if (ui.presetCategory === "favorites") {
    shown = shown.filter((row) => ui.favoritePresets.includes(row.key));
  } else if (ui.presetCategory === "recent") {
    shown = ui.recentPresets
      .map((key) => shown.find((row) => row.key === key))
      .filter((row): row is PresetRow => Boolean(row));
  } else if (ui.presetCategory !== "all") {
    shown = shown.filter((row) => row.category === ui.presetCategory);
  }
  const grouped = ui.presetSort === "grouped" && ui.presetCategory === "all" && !query;
  const sorted =
    ui.presetSort === "az" || ui.presetCategory === "favorites"
      ? [...shown].sort((x, y) => x.name.localeCompare(y.name))
      : shown;
  // Exact-match check on stripped JSON (credit/customCss blanked on
  // both sides, no regex): is the current design this preset, in the
  // atmosphere state its toggle currently says — or in the other one?
  const strippedJson = (c: ProfileConfig) =>
    JSON.stringify({ ...c, credit: "", customCss: "" });
  const configJson = strippedJson(config);
  const variantJson = (row: PresetRow, atmosphereOn: boolean) => {
    const cacheKey = `${row.key}|${atmosphereOn ? "on" : "off"}|${row.mine?.updated_at ?? ""}`;
    let base = PRESET_CONFIG_JSON.get(cacheKey);
    if (base === undefined) {
      base = strippedJson(configWithPresetAtmosphere(row.config, atmosphereOn));
      PRESET_CONFIG_JSON.set(cacheKey, base);
    }
    return base;
  };

  const row = (r: PresetRow) => {
    const fav = ui.favoritePresets.includes(r.key);
    const atmosphereOn = ui.presetAtmosphere[r.key] !== false;
    const hasAtmosphere = r.config.atmosphere.effect !== "none";
    const exact = variantJson(r, atmosphereOn) === configJson;
    const exactEither = exact || variantJson(r, !atmosphereOn) === configJson;
    const edited = !exactEither && config.name === r.name;
    const apply = (override?: boolean) =>
      r.mine ? applyCustomPreset(r.mine, override) : applyPreset(r.name, override);
    return (
      <li
        key={r.key}
        className={`flex items-start rounded-lg border px-2.5 py-2 ${
          exact
            ? "border-[var(--accent)] bg-[var(--surface-2)]"
            : "border-[var(--border)] bg-[var(--surface)]"
        }`}
      >
        <button
          type="button"
          onClick={() => apply()}
          aria-label={`Apply ${r.name} preset`}
          className="min-w-0 flex-1 text-left"
        >
          <span className="flex flex-wrap items-center">
            <span className="flex items-center" aria-hidden>
              {[r.config.page.bg1, r.config.box.bg1, r.config.buttons.followBg1, r.config.username.grad2].map(
                (col, i) => (
                  <span
                    key={i}
                    className="mr-1 inline-block h-3 w-3 rounded-full border border-black/30"
                    style={{ background: col }}
                  />
                ),
              )}
            </span>
            <span className="font-semibold">{r.name}</span>
            {r.mine && (
              <span className="ml-2 rounded-full border border-[var(--accent)] px-1.5 text-[11px] font-semibold text-[var(--accent)]">
                my preset
              </span>
            )}
            {exact && (
              <span className="ml-2 rounded-full bg-[var(--accent)] px-1.5 text-[11px] font-semibold text-[var(--on-accent)]">
                applied
              </span>
            )}
            {edited && (
              <span className="ml-2 rounded-full border border-[var(--border)] px-1.5 text-[11px] text-[var(--dim)]">
                edited since applying
              </span>
            )}
            {hasAtmosphere && (
              <span className="ml-2 rounded-full border border-[var(--border)] px-1.5 text-[11px] text-[var(--dim)]">
                {ATMOSPHERE_LABELS[r.config.atmosphere.effect] ?? r.config.atmosphere.effect}
                {atmosphereOn ? "" : " · off"}
              </span>
            )}
          </span>
          <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-[var(--dim)]">
            {r.blurb}
          </span>
        </button>
        <span className="ml-1 flex shrink-0 flex-col items-end">
          <button
            type="button"
            onClick={() => toggleFavoritePreset(r.key)}
            aria-pressed={fav}
            aria-label={fav ? `Remove ${r.name} from favorites` : `Star ${r.name} as a favorite`}
            title={fav ? "Remove from favorites" : "Star as favorite"}
            className={`rounded-lg px-2 py-1 text-base ${
              fav ? "text-[var(--accent)]" : "text-[var(--dim)]"
            }`}
          >
            {fav ? "★" : "☆"}
          </button>
          {hasAtmosphere && (
            <span className="flex items-center pb-0.5">
              <span className="mr-1.5 text-[11px] text-[var(--dim)]">Atmosphere</span>
              <button
                type="button"
                role="switch"
                aria-checked={atmosphereOn}
                aria-label={`${r.name} atmosphere (${ATMOSPHERE_LABELS[r.config.atmosphere.effect] ?? r.config.atmosphere.effect})`}
                title={
                  atmosphereOn
                    ? `Atmosphere on: applying ${r.name} includes its ${ATMOSPHERE_LABELS[r.config.atmosphere.effect]?.toLowerCase() ?? "falling effect"}. Turn off for the same look without it. Remembered for this preset.`
                    : `Atmosphere off: applying ${r.name} skips its ${ATMOSPHERE_LABELS[r.config.atmosphere.effect]?.toLowerCase() ?? "falling effect"}. Turn on to include it. Remembered for this preset.`
                }
                onClick={() =>
                  togglePresetAtmosphere(
                    r.key,
                    !atmosphereOn,
                    exactEither ? () => apply(!atmosphereOn) : null,
                  )
                }
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  atmosphereOn
                    ? "bg-[var(--accent)]"
                    : "border border-[var(--border)] bg-[var(--surface-2)]"
                }`}
              >
                <span
                  className={`absolute top-[2px] rounded-full bg-white transition-all ${
                    atmosphereOn ? "left-[24px]" : "left-[2px]"
                  }`}
                  style={{ height: 18, width: 18 }}
                />
              </button>
            </span>
          )}
          {r.mine &&
            (confirmDeleteId === r.mine.id ? (
              <span className="flex items-center pb-0.5">
                <button
                  type="button"
                  onClick={() => {
                    deleteCustomPreset(r.mine!.id);
                    setConfirmDeleteId(null);
                  }}
                  aria-label={`Confirm delete my preset ${r.name}`}
                  className="rounded-lg px-1.5 py-1 text-xs font-semibold text-[var(--danger)]"
                >
                  Delete?
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  aria-label={`Keep my preset ${r.name}`}
                  className="rounded-lg px-1.5 py-1 text-xs text-[var(--dim)]"
                >
                  Keep
                </button>
              </span>
            ) : (
              <span className="flex items-center pb-0.5">
                <button
                  type="button"
                  onClick={() => openWizard(r.mine!.id)}
                  aria-label={`Edit my preset ${r.name} in the wizard`}
                  className="rounded-lg px-1.5 py-1 text-xs text-[var(--dim)] underline"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(r.mine!.id)}
                  aria-label={`Delete my preset ${r.name}`}
                  className="rounded-lg px-1.5 py-1 text-xs text-[var(--dim)] underline"
                >
                  Delete
                </button>
              </span>
            ))}
        </span>
      </li>
    );
  };

  const hasAtmosphereChoices = Object.keys(ui.presetAtmosphere).length > 0;
  return (
    <div>
      <div className="flex flex-wrap items-center pb-2">
        <button
          type="button"
          onClick={() => openWizard(null)}
          className="mr-2 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-sm font-semibold text-[var(--on-accent)]"
        >
          Preset wizard — build your own
        </button>
        {hasAtmosphereChoices && (
          <button
            type="button"
            onClick={resetPresetAtmosphere}
            className="text-sm text-[var(--dim)] underline"
          >
            Reset preset defaults
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center">
        <input
          type="search"
          aria-label="Search presets"
          value={ui.presetQuery}
          onChange={(e) => setUi((u) => ({ ...u, presetQuery: e.target.value }))}
          placeholder="Search presets… (e.g. gears, polaroid, neon)"
          className="mb-2 mr-2 min-w-[180px] flex-1 px-3 py-2 text-sm"
        />
        <select
          aria-label="Preset category"
          value={ui.presetCategory}
          onChange={(e) => setUi((u) => ({ ...u, presetCategory: e.target.value }))}
          className="mb-2 mr-2 px-2 py-2 text-sm"
        >
          <option value="all">All categories ({allRows.length})</option>
          <option value="My presets">My presets ({customPresets.length})</option>
          <option value="favorites">★ Favorites ({ui.favoritePresets.length})</option>
          <option value="recent">Recently applied ({ui.recentPresets.length})</option>
          {PRESET_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat} ({PRESETS.filter((p) => p.category === cat).length})
            </option>
          ))}
        </select>
        <select
          aria-label="Preset sort"
          value={ui.presetSort}
          onChange={(e) =>
            setUi((u) => ({ ...u, presetSort: e.target.value === "az" ? "az" : "grouped" }))
          }
          className="mb-2 px-2 py-2 text-sm"
        >
          <option value="grouped">Grouped by category</option>
          <option value="az">A–Z</option>
        </select>
      </div>
      <p className="pb-2 text-xs text-[var(--dim)]" role="status">
        {shown.length} of {allRows.length} presets
        {query ? ` matching “${ui.presetQuery.trim()}”` : ""}. Tap a preset to apply it;
        your bio text, credit line, and custom CSS are kept, and undo brings the
        previous look back. Presets with a falling effect have an Atmosphere
        toggle — off applies the same look without the particles, and the
        choice is remembered for that preset.
      </p>
      {shown.length === 0 ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm text-[var(--dim)]">
          {ui.presetCategory === "My presets" && !query
            ? "No presets of your own yet — the Preset wizard builds one and saves it here, style only, no bio."
            : ui.presetCategory === "favorites" && !query
              ? "No favorites yet — tap ☆ on any preset to star it here."
              : ui.presetCategory === "recent" && !query
                ? "Nothing applied yet in this editor — presets you apply land here."
                : "No presets match that search."}
          {(query || ui.presetCategory !== "all") && (
            <button
              type="button"
              onClick={() => setUi((u) => ({ ...u, presetQuery: "", presetCategory: "all" }))}
              className="ml-2 text-[var(--accent)] underline"
            >
              Show all presets
            </button>
          )}
        </div>
      ) : (
        <div className="max-h-[540px] overflow-y-auto pr-1">
          {grouped ? (
            ["My presets", ...PRESET_CATEGORIES].map((cat) => {
              const inCat = shown.filter((r) => r.category === cat);
              if (!inCat.length) return null;
              return (
                <div key={cat}>
                  <h4 className="pt-3 pb-1.5 text-[13px] font-bold text-[var(--accent)]">
                    {cat} <span className="font-normal text-[var(--dim)]">({inCat.length})</span>
                  </h4>
                  <ul className="space-y-1.5">{inCat.map(row)}</ul>
                </div>
              );
            })
          ) : (
            <ul className="space-y-1.5">{sorted.map(row)}</ul>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------- preset wizard
// Step flow over its own draft config: color theme (base preset) ->
// card design -> movement (book open mode for book cards) ->
// atmosphere -> follow label -> apply / save as my preset. The draft
// previews live at every step in its own mock; the current design is
// untouched until Apply, which is a single commit (one undo step)
// preserving bio, credit line, and custom CSS. Cancel discards the
// draft — the design you had is exactly the design you keep.

const WIZARD_STEPS = [
  "Color theme",
  "Card design",
  "Movement",
  "Atmosphere",
  "Follow label",
  "Apply / save",
] as const;

function hexLuminance(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m || !m[1]) return 0;
  const n = parseInt(m[1], 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

function flattenOptions(options: OptionList): Array<[string, string]> {
  return options.flatMap((o) => (Array.isArray(o) ? [o] : o.options));
}

function ChoiceButton({
  selected,
  label,
  onClick,
  swatch,
}: {
  selected: boolean;
  label: string;
  onClick: () => void;
  swatch?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex items-center rounded-lg border px-2.5 py-2 text-left text-sm ${
        selected
          ? "border-[var(--accent)] bg-[var(--surface-2)] font-semibold"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"
      }`}
    >
      {swatch !== undefined && (
        <span
          aria-hidden
          className="mr-2 inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-black/30"
          style={{
            background:
              swatch === "transparent"
                ? "repeating-conic-gradient(#888 0% 25%, #ddd 0% 50%) 0 0/8px 8px"
                : swatch,
          }}
        />
      )}
      <span className="min-w-0">{label}</span>
      {selected && <span aria-hidden className="ml-auto pl-2 text-[var(--accent)]">✓</span>}
    </button>
  );
}


// Live About Me budget meter, shared by the Preset wizard and the main
// Export tab so both count the same way: style block + bio against
// Janitor's ~70,000-character About Me budget, warning past 68,000.
// Chub has no documented bio limit, so there it just reports the count.
function AboutMeBudgetMeter({
  styleLength,
  bioLength,
  isChub,
}: {
  styleLength: number;
  bioLength: number;
  isChub: boolean;
}) {
  const total = styleLength + bioLength;
  const overBudget = !isChub && styleLength > 68_000;
  const headroom = 70_000 - total;
  return (
    <div role="status" aria-label={isChub ? "Chub export character count" : "About Me character budget"}>
      <div className="flex flex-wrap justify-between text-xs text-[var(--dim)]">
        <span>
          Style block {styleLength.toLocaleString()} chars · bio {bioLength.toLocaleString()} ·{" "}
          {isChub
            ? `${total.toLocaleString()} characters (Chub's bio limit isn't publicly documented)`
            : `${total.toLocaleString()} of ~70,000 About Me budget — ${
                headroom >= 0
                  ? `about ${headroom.toLocaleString()} characters of headroom left`
                  : `about ${(-headroom).toLocaleString()} characters over`
              }`}
        </span>
        {overBudget && (
          <span className="font-semibold text-[var(--warn)]">
            Over the 68,000 warning line — Janitor may cut the end.
          </span>
        )}
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden>
        <div
          className={`h-full rounded-full ${overBudget ? "bg-[var(--warn)]" : "bg-[var(--accent)]"}`}
          style={{ width: `${isChub ? 100 : Math.min(100, (total / 70_000) * 100)}%` }}
        />
      </div>
    </div>
  );
}

// Browser-storage readout for Saved. Both Praesidium editors share one
// ~5 MB localStorage quota on sanaprae.github.io, so this sums every
// key on the origin (key + value lengths, × 2 bytes for UTF-16), not
// just this editor's — quota pressure from the other editor counts too.
// Recomputed whenever refreshKey changes (save/delete) and on storage
// events from other tabs.
function StorageMeter({ refreshKey }: { refreshKey: string }) {
  const [usedBytes, setUsedBytes] = useState<number | null>(null);
  useEffect(() => {
    const measure = () => {
      try {
        let chars = 0;
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key === null) continue;
          chars += key.length + (localStorage.getItem(key)?.length ?? 0);
        }
        setUsedBytes(chars * 2);
      } catch {
        setUsedBytes(null);
      }
    };
    measure();
    window.addEventListener("storage", measure);
    return () => window.removeEventListener("storage", measure);
  }, [refreshKey]);
  if (usedBytes === null) return null;
  const usedMb = usedBytes / (1024 * 1024);
  const pct = Math.min(100, (usedMb / 5) * 100);
  return (
    <div className="mt-3" role="status" aria-label="Browser storage used on this site">
      <p className="text-xs text-[var(--dim)]">
        ~{usedMb.toFixed(1)} MB of ~5 MB browser storage used on this site
        {usedMb >= 4
          ? " — nearly full; deleting saved designs or presets frees space for both editors."
          : " (the two Praesidium editors share this quota)."}
      </p>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden>
        <div
          className={`h-full rounded-full ${usedMb >= 4 ? "bg-[var(--warn)]" : "bg-[var(--accent)]"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function PresetWizard({
  config,
  preview,
  phone,
  platform,
  customPresets,
  editingId,
  presetAtmosphere,
  canSave,
  savingPreset,
  saveCustomPreset,
  applyThemeConfig,
  closeWizard,
}: {
  config: ProfileConfig;
  preview: PreviewContent;
  phone: boolean;
  platform: Platform;
  customPresets: CustomPreset[];
  editingId: number | null;
  presetAtmosphere: Record<string, boolean>;
  canSave: boolean;
  savingPreset: boolean;
  saveCustomPreset: (args: {
    id?: number;
    name: string;
    blurb: string;
    configJson: string;
  }) => Promise<unknown>;
  applyThemeConfig: (theme: ProfileConfig, notice: string) => void;
  closeWizard: () => void;
}) {
  const editing = editingId !== null
    ? customPresets.find((preset) => preset.id === editingId) ?? null
    : null;
  const [step, setStep] = useState(0);
  const [baseKey, setBaseKey] = useState<string>(
    editing
      ? `mine:${editing.id}`
      : (PRESETS.find((p) => p.name === config.name)?.name ?? ""),
  );
  const [baseName, setBaseName] = useState<string>(editing?.name ?? config.name ?? "");
  const [draft, setDraft] = useState<ProfileConfig>(() =>
    stripForCustomPreset(sanitizeConfig(editing ? editing.config : config)),
  );
  const [baseQuery, setBaseQuery] = useState("");
  const [keepJanitorLabels, setKeepJanitorLabels] = useState(
    () =>
      (editing?.config ?? config).buttons.followLabel === "" &&
      (editing?.config ?? config).buttons.followingLabel === "",
  );
  const [saveName, setSaveName] = useState(editing?.name ?? "");
  const [saveBlurb, setSaveBlurb] = useState(editing?.blurb ?? "");
  const [replaceId, setReplaceId] = useState<number | null>(null);
  const [saveFailed, setSaveFailed] = useState("");
  // The wizard mock lives in the controls column: on a narrow window
  // that column is phone-width, so the mock takes phone rules there
  // whatever the main preview width says — desktop rules crammed into
  // 390px wrap the username one syllable per line.
  const [narrowWindow, setNarrowWindow] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const onChange = () => setNarrowWindow(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // The preview (and the character budget) include the credit line and
  // custom CSS that applying preserves, so what you see and count is
  // what Export will produce. The draft itself stays stripped.
  const previewConfig = useMemo(
    () => ({ ...draft, credit: config.credit, customCss: config.customCss }),
    [draft, config.credit, config.customCss],
  );
  const isChub = platform === "chub";
  const styleLength = useMemo(
    () =>
      isChub
        ? exportChubStyleBlock(previewConfig).length
        : exportStyleBlock(previewConfig).length,
    [previewConfig, isChub],
  );
  const bioLength = preview.bio.length;
  const followIssues = followLabelIssues(draft);
  const followBlocked = followIssues.some((issue) => issue.level === "error");

  const patch = <K extends keyof ProfileConfig>(section: K, part: Partial<ProfileConfig[K]>) =>
    setDraft((d) => ({ ...d, [section]: { ...(d[section] as object), ...part } }));

  const chooseBase = (key: string, name: string, baseConfig: ProfileConfig) => {
    setBaseKey(key);
    setBaseName(name);
    setDraft(
      stripForCustomPreset(
        configWithPresetAtmosphere(baseConfig, presetAtmosphere[key] !== false),
      ),
    );
    setKeepJanitorLabels(
      baseConfig.buttons.followLabel === "" && baseConfig.buttons.followingLabel === "",
    );
  };

  // Shuffle a sensible combo: a base theme, a card design that suits
  // its family, movement that suits the design, and an atmosphere that
  // reads on its background (light pages get petals/sparkles/none,
  // dark pages the glowing ones). Follow label comes from the base.
  const shuffle = () => {
    const bases: Array<{ key: string; name: string; category: string; config: ProfileConfig }> = [
      ...PRESETS.map((p) => ({ key: p.name, name: p.name, category: p.category, config: p.config })),
      ...customPresets.map((preset) => ({
        key: `mine:${preset.id}`,
        name: preset.name,
        category: "My presets",
        config: preset.config,
      })),
    ];
    const base = pickRandom(bases);
    const next = stripForCustomPreset(structuredClone(base.config));
    const dark = hexLuminance(next.page.bg1) < 0.45;
    const cardPool =
      base.category === "Library & books"
        ? ["book", "standard", "tarot", "scroll"]
        : base.category === "Dark & horror"
          ? ["coffin", "keyhole", "tarot", "stainedglass", "standard", "polaroid"]
          : base.category === "Paper & craft"
            ? ["polaroid", "postcard", "recipe", "ticketstub", "standard", "scroll"]
            : base.category === "Retro & messengers"
              ? ["phone", "cassette", "vinyl", "trading", "standard"]
              : base.category === "Neon & night"
                ? ["standard", "trading", "playing", "badge", "plaque"]
                : ["standard", "polaroid", "postcard", "plaque", "tarot"];
    next.cards = { ...next.cards, style: pickRandom(cardPool) };
    if (next.cards.style === "book") {
      next.cards = { ...next.cards, bookOpenMode: pickRandom(["spread", "flip", "lift"]) };
    } else if (next.cards.style === "polaroid") {
      next.cards = { ...next.cards, hover: pickRandom(["tilt", "lift", "peel", "none"]), hoverLift: true };
    } else {
      const hover = pickRandom([
        "lift", "tilt", "glow", "shine", "zoom", "float", "flip", "open",
        "unfold", "curtain", "drawer", "slide", "swing", "spin", "none",
      ]);
      next.cards = { ...next.cards, hover, hoverLift: hover !== "none" };
    }
    const atmospherePool = dark
      ? ["none", "sparkles", "embers", "fireflies", "dust", "snow", "rain"]
      : ["none", "petals", "sparkles", "dust", "snow"];
    const effect = pickRandom(atmospherePool);
    next.atmosphere = {
      ...next.atmosphere,
      effect,
      ...(ATMOSPHERE_LOOKS[effect] ?? {}),
      density: "sparse",
      speed: effect === "rain" ? "fast" : "slow",
      drift: "gentle",
      opacity: 55,
      depth: true,
    };
    setBaseKey(base.key);
    setBaseName(base.name);
    setDraft(next);
    setKeepJanitorLabels(
      next.buttons.followLabel === "" && next.buttons.followingLabel === "",
    );
  };

  const trimmedSaveName = saveName.trim();
  const builtInClash = PRESETS.some(
    (p) => p.name.toLowerCase() === trimmedSaveName.toLowerCase(),
  );
  const customClash = customPresets.find(
    (preset) =>
      preset.id !== editingId &&
      preset.id !== replaceId &&
      preset.name.toLowerCase() === trimmedSaveName.toLowerCase(),
  );
  const nameClash = trimmedSaveName !== "" && (builtInClash || Boolean(customClash));
  // "… custom" suggestion, trimmed to fit the 120-character name cap.
  const customSaveName = `${trimmedSaveName.slice(0, 113).trim()} custom`;
  const applyName = trimmedSaveName || draft.name || baseName || "Wizard mix";

  const finishApplyOnly = () => {
    applyThemeConfig(
      { ...draft, name: applyName },
      `Applied your wizard mix${baseName ? ` based on ${baseName}` : ""}. Your bio text, credit line, and custom CSS were kept — one undo brings the previous look back.`,
    );
    closeWizard();
  };

  const finishApplyAndSave = async () => {
    if (!trimmedSaveName || nameClash || followBlocked) return;
    setSaveFailed("");
    const named = { ...draft, name: trimmedSaveName };
    try {
      await saveCustomPreset({
        id: replaceId ?? editingId ?? undefined,
        name: trimmedSaveName,
        blurb: saveBlurb.trim(),
        configJson: JSON.stringify(stripForCustomPreset(named)),
      });
    } catch (e) {
      // The mutation already notices; keep the wizard open so the name
      // can be fixed without rebuilding the combo.
      setSaveFailed(e instanceof Error ? e.message : "That preset couldn't be saved.");
      return;
    }
    applyThemeConfig(
      named,
      `Saved “${trimmedSaveName}” to My presets and applied it. Your bio text, credit line, and custom CSS were kept.`,
    );
    closeWizard();
  };

  const baseRows = [
    ...customPresets.map((preset) => ({
      key: `mine:${preset.id}`,
      name: preset.name,
      category: "My presets",
      config: preset.config,
    })),
    ...PRESETS.map((p) => ({ key: p.name, name: p.name, category: p.category, config: p.config })),
  ].filter(
    (base) =>
      !baseQuery.trim() ||
      base.name.toLowerCase().includes(baseQuery.trim().toLowerCase()) ||
      base.category.toLowerCase().includes(baseQuery.trim().toLowerCase()),
  );

  return (
    <div className="rounded-xl border border-[var(--accent)]/60 bg-[var(--surface)] p-3">
      <div className="flex flex-wrap items-center">
        <h3 className="mr-2 text-[15px] font-semibold">
          {editing ? `Edit “${editing.name}”` : "Preset wizard"}
        </h3>
        <button
          type="button"
          onClick={shuffle}
          className="mr-2 rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm"
        >
          Shuffle a combo
        </button>
        <button
          type="button"
          onClick={closeWizard}
          className="ml-auto text-sm text-[var(--dim)] underline"
        >
          Cancel
        </button>
      </div>
      <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
        Pick each part; the preview updates as you go. Nothing changes in
        your design until Apply, and Cancel keeps the design you had.
      </p>

      <ol className="flex flex-wrap pt-2" aria-label="Wizard steps">
        {WIZARD_STEPS.map((label, i) => (
          <li key={label} className="mb-1.5 mr-1.5">
            <button
              type="button"
              aria-current={step === i ? "step" : undefined}
              onClick={() => setStep(i)}
              className={`rounded-full px-2.5 py-1 text-xs ${
                step === i
                  ? "bg-[var(--accent)] font-semibold text-[var(--on-accent)]"
                  : "border border-[var(--border)] text-[var(--dim)]"
              }`}
            >
              {i + 1}. {label}
            </button>
          </li>
        ))}
      </ol>

      <div
        className="mt-1 max-h-[300px] overflow-y-auto rounded-xl sm:max-h-[360px]"
        aria-label="Wizard live preview"
      >
        {isChub ? (
          <MockChub
            config={previewConfig}
            preview={preview}
            phone={phone || narrowWindow}
            scopeClass="mock-chub-wizard"
          />
        ) : (
          <MockProfile
            config={previewConfig}
            preview={preview}
            phone={phone || narrowWindow}
            scopeClass="mock-profile-wizard"
          />
        )}
      </div>
      <div className="pt-2">
        <AboutMeBudgetMeter styleLength={styleLength} bioLength={bioLength} isChub={isChub} />
      </div>

      <div className="pt-3">
        {step === 0 && (
          <div>
            <h4 className="pb-1 text-sm font-semibold">1. Color theme — start from a preset</h4>
            <p className="pb-2 text-xs text-[var(--dim)]">
              The base brings its colors, fonts, surfaces, and follow label.
              Card design, movement, and atmosphere are yours to change in
              the next steps. Your own presets are listed first.
            </p>
            <input
              type="search"
              aria-label="Search base presets"
              value={baseQuery}
              onChange={(e) => setBaseQuery(e.target.value)}
              placeholder="Search themes…"
              className="mb-2 w-full px-3 py-2 text-sm"
            />
            <div className="max-h-64 overflow-y-auto pr-1">
              <ul className="space-y-1.5">
                {baseRows.map((base) => (
                  <li key={base.key}>
                    <button
                      type="button"
                      aria-pressed={baseKey === base.key}
                      onClick={() => chooseBase(base.key, base.name, base.config)}
                      className={`flex w-full items-center rounded-lg border px-2.5 py-2 text-left text-sm ${
                        baseKey === base.key
                          ? "border-[var(--accent)] bg-[var(--surface-2)] font-semibold"
                          : "border-[var(--border)] bg-[var(--surface)]"
                      }`}
                    >
                      <span className="flex items-center" aria-hidden>
                        {[base.config.page.bg1, base.config.box.bg1, base.config.buttons.followBg1].map(
                          (col, i) => (
                            <span
                              key={i}
                              className="mr-1 inline-block h-3 w-3 rounded-full border border-black/30"
                              style={{ background: col }}
                            />
                          ),
                        )}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{base.name}</span>
                      <span className="pl-2 text-xs text-[var(--dim)]">{base.category}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {baseRows.length === 0 && (
                <p className="text-sm text-[var(--dim)]">No themes match that search.</p>
              )}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h4 className="pb-1 text-sm font-semibold">2. Card design — what bot cards look like</h4>
            <p className="pb-2 text-xs text-[var(--dim)]">
              The design owns the silhouette and ornaments; the base theme's
              card colors and fonts stay.
            </p>
            {CARD_STYLE_OPTIONS.map((group) =>
              Array.isArray(group) ? null : (
                <div key={group.group}>
                  <h5 className="pt-2 pb-1 text-xs font-bold text-[var(--accent)]">{group.group}</h5>
                  <div className="grid grid-cols-2 gap-1.5">
                    {group.options.map(([value, label]) => (
                      <ChoiceButton
                        key={value}
                        label={label}
                        selected={draft.cards.style === value}
                        onClick={() => patch("cards", { style: value })}
                      />
                    ))}
                  </div>
                </div>
              ),
            )}
            {draft.cards.style === "polaroid" && (
              <Select
                label="Polaroid tone"
                value={draft.cards.polaroidTone}
                options={[["cream", "Cream"], ["aged", "Aged evidence"], ["black", "Matte black zine"], ["spirit", "Spirit (curled)"]]}
                onChange={(v) => patch("cards", { polaroidTone: v })}
              />
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h4 className="pb-1 text-sm font-semibold">3. Movement — what cards do on hover</h4>
            {draft.cards.style === "book" ? (
              <>
                <p className="pb-2 text-xs text-[var(--dim)]">
                  Book covers have their own opening instead of the generic
                  movement list. Hover the preview books to see it.
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {BOOK_OPEN_OPTIONS.map(([value, label]) => (
                    <ChoiceButton
                      key={value}
                      label={label}
                      selected={draft.cards.bookOpenMode === value}
                      onClick={() => patch("cards", { bookOpenMode: value })}
                    />
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="pb-2 text-xs text-[var(--dim)]">
                  Hover or tab to a card in the preview to try it. Touch
                  visitors lose nothing but the motion.
                </p>
                {CARD_HOVER_OPTIONS.map((group) =>
                  Array.isArray(group) ? null : (
                    <div key={group.group}>
                      <h5 className="pt-2 pb-1 text-xs font-bold text-[var(--accent)]">{group.group}</h5>
                      <div className="grid grid-cols-2 gap-1.5">
                        {group.options.map(([value, label]) => (
                          <ChoiceButton
                            key={value}
                            label={label}
                            selected={draft.cards.hover === value}
                            onClick={() =>
                              patch("cards", { hover: value, hoverLift: value !== "none" })
                            }
                          />
                        ))}
                      </div>
                    </div>
                  ),
                )}
              </>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h4 className="pb-1 text-sm font-semibold">4. Atmosphere — falling particles</h4>
            <p className="pb-2 text-xs text-[var(--dim)]">
              Pure CSS over the whole page; clicks pass through, and
              reduced-motion visitors see them standing still.
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {ATMOSPHERE_OPTIONS.map((option) => (
                <ChoiceButton
                  key={option.value}
                  label={option.label}
                  swatch={option.swatch}
                  selected={draft.atmosphere.effect === option.value}
                  onClick={() =>
                    patch("atmosphere", {
                      effect: option.value,
                      ...(ATMOSPHERE_LOOKS[option.value] ?? {}),
                    })
                  }
                />
              ))}
            </div>
            {draft.atmosphere.effect !== "none" && (
              <div className="pt-2">
                <Slider
                  label="Intensity (opacity)"
                  value={draft.atmosphere.opacity}
                  min={10}
                  max={100}
                  unit="%"
                  onChange={(v) => patch("atmosphere", { opacity: v })}
                />
                <Select
                  label="Density"
                  value={draft.atmosphere.density}
                  options={[["sparse", "Sparse"], ["medium", "Medium"], ["heavy", "Heavy"]]}
                  onChange={(v) => patch("atmosphere", { density: v })}
                />
                <Select
                  label="Speed"
                  value={draft.atmosphere.speed}
                  options={[["slow", "Slow"], ["normal", "Normal"], ["fast", "Fast"]]}
                  onChange={(v) => patch("atmosphere", { speed: v })}
                />
                <Select
                  label="Drift"
                  value={draft.atmosphere.drift}
                  options={[["straight", "Straight"], ["gentle", "Gentle"], ["windy", "Windy"]]}
                  onChange={(v) => patch("atmosphere", { drift: v })}
                />
                <Toggle
                  label="Twinkle (gentle pulse)"
                  value={draft.atmosphere.twinkle}
                  onChange={(v) => patch("atmosphere", { twinkle: v })}
                />
                <Toggle
                  label="Depth layer (slower second layer)"
                  value={draft.atmosphere.depth}
                  onChange={(v) => patch("atmosphere", { depth: v })}
                />
                <ColorField
                  label="Particle color"
                  value={draft.atmosphere.color}
                  onChange={(v) => patch("atmosphere", { color: v })}
                />
                {draft.atmosphere.depth && (
                  <ColorField
                    label="Depth color"
                    value={draft.atmosphere.color2}
                    onChange={(v) => patch("atmosphere", { color2: v })}
                  />
                )}
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div>
            <h4 className="pb-1 text-sm font-semibold">5. Follow label — optional</h4>
            {isChub ? (
              <p className="pb-2 text-xs leading-relaxed text-[var(--dim)]">
                Janitor-only: on Chub, Follow and Block this user share one
                button class, so a label here would rename Block too. Chub
                keeps its own wording; the label below still applies when
                you switch back to Janitor.
              </p>
            ) : (
              <p className="pb-2 text-xs leading-relaxed text-[var(--dim)]">
                Starts from the base theme's label. Relabeling is visual only —
                screen readers still announce “Follow” / “Following”, and
                block/report wording is refused.
              </p>
            )}
            <Toggle
              label="Keep Janitor's Follow / Following"
              value={keepJanitorLabels}
              onChange={(v) => {
                setKeepJanitorLabels(v);
                if (v) patch("buttons", { followLabel: "", followingLabel: "" });
              }}
            />
            {!keepJanitorLabels && (
              <>
                <Row label="Follow label">
                  <input
                    type="text"
                    aria-label="Wizard follow button label"
                    value={draft.buttons.followLabel}
                    maxLength={40}
                    placeholder="Follow"
                    onChange={(e) => patch("buttons", { followLabel: e.target.value })}
                    className="w-44 px-2 py-1.5 text-sm"
                  />
                </Row>
                <Row label="Following label">
                  <input
                    type="text"
                    aria-label="Wizard following button label"
                    value={draft.buttons.followingLabel}
                    maxLength={40}
                    placeholder="Following"
                    onChange={(e) => patch("buttons", { followingLabel: e.target.value })}
                    className="w-44 px-2 py-1.5 text-sm"
                  />
                </Row>
              </>
            )}
            <p className="pt-1 text-xs text-[var(--dim)]" role="status">
              Button will read “
              {cleanFollowLabel(draft.buttons.followLabel) || "Follow"}” / “
              {cleanFollowLabel(draft.buttons.followingLabel) || "Following"}”.
            </p>
            {followIssues.map((issue) => (
              <p key={issue.message} className="pt-1 text-xs font-semibold text-[var(--danger)]" role="alert">
                {issue.message}
              </p>
            ))}
          </div>
        )}

        {step === 5 && (
          <div>
            <h4 className="pb-1 text-sm font-semibold">6. Apply / save</h4>
            <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--dim)]">
              <li>Base theme: <span className="text-[var(--text)]">{baseName || "current design"}</span></li>
              <li>
                Cards:{" "}
                <span className="text-[var(--text)]">
                  {flattenOptions(CARD_STYLE_OPTIONS).find(([v]) => v === draft.cards.style)?.[1] ?? draft.cards.style}
                </span>
                {" · "}
                {draft.cards.style === "book"
                  ? BOOK_OPEN_OPTIONS.find(([v]) => v === draft.cards.bookOpenMode)?.[1]
                  : flattenOptions(CARD_HOVER_OPTIONS).find(([v]) => v === draft.cards.hover)?.[1] ?? draft.cards.hover}
              </li>
              <li>
                Atmosphere:{" "}
                <span className="text-[var(--text)]">
                  {ATMOSPHERE_LABELS[draft.atmosphere.effect] ?? draft.atmosphere.effect}
                </span>
              </li>
              <li>
                {isChub
                  ? "Follow / Block keep Chub's wording (shared button class)"
                  : `Follow reads “${cleanFollowLabel(draft.buttons.followLabel) || "Follow"}”`}
              </li>
            </ul>
            <p className="pt-2 text-xs leading-relaxed text-[var(--dim)]">
              Applying keeps your bio text, credit line, and custom CSS, and
              is one undo step. Saving puts the combo in My presets — style
              only, no bio, no credit line, no custom CSS — where it applies,
              stars, and toggles like any preset.
            </p>
            <Row label="Preset name">
              <input
                type="text"
                aria-label="My preset name"
                value={saveName}
                maxLength={120}
                placeholder={`${baseName || "My"} mix`}
                onChange={(e) => {
                  setSaveName(e.target.value);
                  setReplaceId(null);
                  setSaveFailed("");
                }}
                className="w-52 px-2 py-1.5 text-sm"
              />
            </Row>
            <Row label="Short description">
              <input
                type="text"
                aria-label="My preset description"
                value={saveBlurb}
                maxLength={400}
                placeholder="What this look is (optional)"
                onChange={(e) => setSaveBlurb(e.target.value)}
                className="w-52 px-2 py-1.5 text-sm"
              />
            </Row>
            {nameClash && (
              <div className="rounded-lg border border-[var(--warn)] px-3 py-2 text-sm" role="alert">
                <p>
                  {builtInClash
                    ? `“${trimmedSaveName}” is a built-in preset name.`
                    : `You already have a preset named “${customClash?.name}”.`}{" "}
                  Rename it above, or:
                </p>
                <div className="flex flex-wrap pt-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSaveName(customSaveName);
                      setReplaceId(null);
                    }}
                    className="mb-1 mr-2 rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm"
                  >
                    Save as “{customSaveName}”
                  </button>
                  {customClash && (
                    <button
                      type="button"
                      onClick={() => setReplaceId(customClash.id)}
                      className="mb-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm"
                    >
                      Replace “{customClash.name}”
                    </button>
                  )}
                </div>
              </div>
            )}
            {replaceId !== null && !nameClash && (
              <p className="pt-1 text-xs text-[var(--dim)]" role="status">
                Saving will replace your existing preset with this combo.
              </p>
            )}
            {saveFailed && (
              <p className="pt-1 text-xs font-semibold text-[var(--danger)]" role="alert">
                {saveFailed}
              </p>
            )}
            {!canSave && (
              <p className="pt-1 text-xs text-[var(--warn)]">
                Browser storage is unavailable here, so the combo can't be
                saved to My presets — Apply still works, and Export can copy it.
              </p>
            )}
            {followBlocked && (
              <p className="pt-1 text-xs font-semibold text-[var(--danger)]" role="alert">
                Fix the follow label in step 5 before applying.
              </p>
            )}
            <div className="flex flex-wrap pt-3">
              <button
                type="button"
                disabled={followBlocked}
                onClick={finishApplyOnly}
                className="mb-2 mr-2 rounded-lg border border-[var(--border)] px-4 py-2.5 font-semibold disabled:opacity-40"
              >
                Apply only
              </button>
              <button
                type="button"
                disabled={
                  followBlocked || !canSave || !trimmedSaveName || nameClash || savingPreset
                }
                onClick={() => void finishApplyAndSave()}
                className="mb-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)] disabled:opacity-40"
              >
                {savingPreset ? "Saving…" : "Apply + save to My presets"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center pt-3">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm disabled:opacity-40"
        >
          Back
        </button>
        <span className="mx-auto text-xs text-[var(--dim)]">
          Step {step + 1} of {WIZARD_STEPS.length}
        </span>
        {step < WIZARD_STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(WIZARD_STEPS.length - 1, s + 1))}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={closeWizard}
            className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm"
          >
            Close wizard
          </button>
        )}
      </div>
    </div>
  );
}

function DesignPanel({
  config: c,
  preview,
  set,
  setConfig,
  setPreview,
  sectionProps,
  applyPreset,
  applyCustomPreset,
  customPresets,
  togglePresetAtmosphere,
  resetPresetAtmosphere,
  deleteCustomPreset,
  wizard,
  setWizard,
  canSave,
  saveCustomPreset,
  savingPreset,
  applyThemeConfig,
  ui,
  setUi,
  toggleFavoritePreset,
}: {
  config: ProfileConfig;
  preview: PreviewContent;
  set: <K extends keyof ProfileConfig>(section: K, patch: Partial<ProfileConfig[K]>) => void;
  setConfig: (fn: (c: ProfileConfig) => ProfileConfig) => void;
  setPreview: (fn: (p: PreviewContent) => PreviewContent) => void;
  sectionProps: (title: string) => { title: string; open: boolean; onToggle: () => void };
  applyPreset: (name: string, atmosphereOverride?: boolean) => void;
  applyCustomPreset: (preset: CustomPreset, atmosphereOverride?: boolean) => void;
  customPresets: CustomPreset[];
  togglePresetAtmosphere: (key: string, on: boolean, reapply: (() => void) | null) => void;
  resetPresetAtmosphere: () => void;
  deleteCustomPreset: (id: number) => void;
  wizard: { editingId: number | null } | null;
  setWizard: (wizard: { editingId: number | null } | null) => void;
  canSave: boolean;
  saveCustomPreset: (args: {
    id?: number;
    name: string;
    blurb: string;
    configJson: string;
  }) => Promise<unknown>;
  savingPreset: boolean;
  applyThemeConfig: (theme: ProfileConfig, notice: string) => void;
  ui: UiState;
  setUi: (fn: (u: UiState) => UiState) => void;
  toggleFavoritePreset: (name: string) => void;
}) {
  const isChub = ui.platform === "chub";
  const jumpTo = (title: string) => {
    if (!title) return;
    setUi((u) => ({
      ...u,
      openSections: u.openSections.includes(title)
        ? u.openSections
        : [...u.openSections, title],
    }));
    window.setTimeout(() => {
      document
        .getElementById(`section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };
  return (
    <div>
      <div className="flex flex-wrap items-center pt-3">
        <label htmlFor="jump-to-section" className="mr-2 text-sm text-[var(--dim)]">
          Jump to section
        </label>
        <select
          id="jump-to-section"
          aria-label="Jump to section"
          value=""
          onChange={(e) => jumpTo(e.target.value)}
          className="mr-2 px-2 py-1.5 text-sm"
        >
          <option value="">Choose…</option>
          {SECTION_GROUPS.map(([group, titles]) => (
            <optgroup key={group} label={group}>
              {titles.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setUi((u) => ({ ...u, openSections: ["Presets"] }))}
          className="mr-2 text-sm text-[var(--dim)] underline"
        >
          Collapse all
        </button>
        <button
          type="button"
          onClick={() => setUi((u) => ({ ...u, openSections: [...ALL_SECTIONS] }))}
          className="text-sm text-[var(--dim)] underline"
        >
          Expand all
        </button>
      </div>
      {isChub && (
        <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--dim)]">
          <strong className="text-[var(--text)]">Chub mode.</strong> Same presets, wizard, and
          controls — rendered to Chub's selectors. Object card designs simplify to their colors
          on Chub cards, follow labels don't export (Follow/Block share a class), and
          Header/Footer/Tabs colors feed the User Theme panel values instead of the profile.
          Atmosphere (snow, sparkles, embers, petals, rain, fireflies, dust) ports as-is.
        </p>
      )}
      <GroupHeading>Start</GroupHeading>
      <Section {...sectionProps("Presets")} hint="Complete looks, organized by category — or build your own">
        {wizard ? (
          <PresetWizard
            key={wizard.editingId ?? "new"}
            config={c}
            preview={preview}
            phone={ui.previewWidth === "phone" || ui.splitView}
            platform={ui.platform}
            customPresets={customPresets}
            editingId={wizard.editingId}
            presetAtmosphere={ui.presetAtmosphere}
            canSave={canSave}
            savingPreset={savingPreset}
            saveCustomPreset={saveCustomPreset}
            applyThemeConfig={applyThemeConfig}
            closeWizard={() => setWizard(null)}
          />
        ) : (
          <PresetBrowser
            config={c}
            ui={ui}
            setUi={setUi}
            applyPreset={applyPreset}
            applyCustomPreset={applyCustomPreset}
            customPresets={customPresets}
            togglePresetAtmosphere={togglePresetAtmosphere}
            resetPresetAtmosphere={resetPresetAtmosphere}
            deleteCustomPreset={deleteCustomPreset}
            toggleFavoritePreset={toggleFavoritePreset}
            openWizard={(editingId) => setWizard({ editingId })}
          />
        )}
      </Section>

      <GroupHeading>Page frame</GroupHeading>
      <Section {...sectionProps("Page background")} hint={isChub ? "body background (particles keep body::before/after)" : "body and .pp-page-background"}>
        <Select label="Background type" value={c.page.bgType}
          options={[["solid", "Solid"], ["gradient", "Gradient"], ["pattern", "Pattern over gradient"]]}
          onChange={(v) => set("page", { bgType: v })} />
        <ColorField label="Color 1" value={c.page.bg1} onChange={(v) => set("page", { bg1: v })} />
        {c.page.bgType !== "solid" && (
          <>
            <ColorField label="Color 2" value={c.page.bg2} onChange={(v) => set("page", { bg2: v })} />
            <ColorField label="Color 3" value={c.page.bg3} onChange={(v) => set("page", { bg3: v })} />
            <Slider label="Gradient angle" value={c.page.angle} min={0} max={360} unit="°"
              onChange={(v) => set("page", { angle: v })} />
          </>
        )}
        {c.page.bgType === "pattern" && (
          <>
            <Select label="Pattern" value={c.page.pattern}
              options={[
              { group: "Texture", options: [["dots", "Dots"], ["halftone", "Halftone dots"], ["grid", "Grid (24px)"], ["cork", "Cork board"], ["static", "VHS static"], ["crt", "CRT scanlines"], ["grille", "Speaker grille dots"], ["vignette", "Vignette (dark edges)"]] },
              { group: "Paper & cloth", options: [["gingham", "Gingham"], ["flour-gingham", "Flour-dusted gingham"], ["damask", "Damask wallpaper"], ["wood", "Wood planks"], ["checker", "Checkerboard floor"], ["tent", "Circus tent stripes"], ["stripes", "Diagonal stripes"], ["hazard", "Hazard stripes"], ["pinstripe-v", "Vertical pinstripe"], ["blinds", "Venetian blinds (soft)"]] },
              { group: "Nature & sky", options: [["stars", "Stars"], ["snow", "Falling snow"], ["rain", "Rain streaks"], ["reeds", "Reed stalks"], ["waves", "Lake wave rows"], ["fog", "Fog bands + moon"], ["panes", "Greenhouse panes"], ["lightpools", "Stained-glass light pools"]] },
              { group: "Machines & posters", options: [["gears", "Gear train (brass rings, spokes, pipes)"], ["rays", "Poster sunburst rays"]] },
            ]}
              onChange={(v) => set("page", { pattern: v })} />
            <ColorField label="Pattern color" value={c.page.patternColor}
              onChange={(v) => set("page", { patternColor: v })} />
            <Slider label="Pattern opacity" value={c.page.patternOpacity} min={0} max={100} unit="%"
              onChange={(v) => set("page", { patternOpacity: v })} />
          </>
        )}
        <ColorField label="Page text" value={c.page.textColor} onChange={(v) => set("page", { textColor: v })} />
        <ColorField label="Links" value={c.page.linkColor} onChange={(v) => set("page", { linkColor: v })} />
        <FontSelect label="Page font" value={c.page.font} onChange={(v) => set("page", { font: v })} />
        <Toggle label="Selection colors" value={c.page.selection}
          onChange={(v) => set("page", { selection: v })} />
        {c.page.selection && (
          <>
            <ColorField label="Selection background" value={c.page.selectionBg}
              onChange={(v) => set("page", { selectionBg: v })} />
            <ColorField label="Selection text" value={c.page.selectionText}
              onChange={(v) => set("page", { selectionText: v })} />
          </>
        )}
        <Toggle label="Custom scrollbar" value={c.page.scrollbar}
          onChange={(v) => set("page", { scrollbar: v })} />
        {c.page.scrollbar && (
          <>
            <ColorField label="Scrollbar thumb" value={c.page.scrollbarThumb}
              onChange={(v) => set("page", { scrollbarThumb: v })} />
            <ColorField label="Scrollbar track" value={c.page.scrollbarTrack}
              onChange={(v) => set("page", { scrollbarTrack: v })} />
          </>
        )}
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          Background images can't be loaded — url() is disabled on Janitor — so patterns
          are pure gradients. A custom scrollbar can't be scoped to your profile:
          ::-webkit-scrollbar restyles the whole page for every visitor, and Janitor
          may strip it. Off unless you turn it on.
        </p>
      </Section>

      <Section {...sectionProps("Atmosphere")} hint="Falling weather / particles over the whole page">
        <Select label="Effect" value={c.atmosphere.effect}
          options={[["none", "None"], ["snow", "Snow"], ["sparkles", "Sparkles"], ["embers", "Embers (rising)"], ["petals", "Petals"], ["rain", "Rain"], ["fireflies", "Fireflies"], ["dust", "Dust motes"]]}
          onChange={(v) =>
            set("atmosphere", { effect: v, ...(ATMOSPHERE_LOOKS[v] ?? {}) })
          } />
        {c.atmosphere.effect !== "none" && (
          <>
            <ColorField label="Particle color" value={c.atmosphere.color}
              onChange={(v) => set("atmosphere", { color: v })} />
            <ColorField label="Second color (depth layer)" value={c.atmosphere.color2}
              onChange={(v) => set("atmosphere", { color2: v })} />
            <Select label="Density" value={c.atmosphere.density}
              options={[["sparse", "Sparse"], ["medium", "Medium"], ["heavy", "Heavy"]]}
              onChange={(v) => set("atmosphere", { density: v })} />
            <Select label="Speed" value={c.atmosphere.speed}
              options={[["slow", "Slow"], ["normal", "Normal"], ["fast", "Fast"]]}
              onChange={(v) => set("atmosphere", { speed: v })} />
            <Select label="Drift" value={c.atmosphere.drift}
              options={[["straight", "Straight"], ["gentle", "Gentle"], ["windy", "Windy"]]}
              onChange={(v) => set("atmosphere", { drift: v })} />
            <Slider label="Opacity" value={c.atmosphere.opacity} min={10} max={100} unit="%"
              onChange={(v) => set("atmosphere", { opacity: v })} />
            <Toggle label="Twinkle (gentle pulse)" value={c.atmosphere.twinkle}
              onChange={(v) => set("atmosphere", { twinkle: v })} />
            <Toggle label="Depth layer (slower second layer)" value={c.atmosphere.depth}
              onChange={(v) => set("atmosphere", { depth: v })} />
          </>
        )}
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          Uses pure CSS gradients and @keyframes (verified live on Janitor).
          Overlays use pointer-events: none so buttons, cards, and
          block/report stay clickable. Reduced-motion visitors see static particles.
        </p>
      </Section>

      <Section {...sectionProps("Header")} hint={isChub ? "Janitor header; on Chub these colors feed Menu/Sub Menu panel values" : ".pp-top-bar + mobile bottom nav (.pp-mnb-*) — navigation, restyled only"}>
        <Select label="Header chrome" value={c.header.chrome}
          options={[["none", "None"], ["window", "Retro window (bevels + taskbar footer)"], ["neon", "Neon tube line"], ["marquee", "Marquee bulbs"], ["tent", "Tent stripes"], ["frost", "Snow line"], ["wood", "Wood planks"], ["frosting", "Frosting scallops"]]}
          onChange={(v) => set("header", { chrome: v })} />
        <ColorField label="Background 1" value={c.header.bg1} onChange={(v) => set("header", { bg1: v })} />
        <ColorField label="Background 2" value={c.header.bg2} onChange={(v) => set("header", { bg2: v })} />
        <Slider label="Gradient angle" value={c.header.angle} min={0} max={360} unit="°"
          onChange={(v) => set("header", { angle: v })} />
        <ColorField label="Text & icons" value={c.header.textColor} onChange={(v) => set("header", { textColor: v })} />
        <ColorField label="Logo text" value={c.header.logoColor} onChange={(v) => set("header", { logoColor: v })} />
        <ColorField label="Logo sub-text" value={c.header.logoSubColor} onChange={(v) => set("header", { logoSubColor: v })} />
        <ColorField label="Border" value={c.header.borderColor} onChange={(v) => set("header", { borderColor: v })} />
        <ColorField label="Search background" value={c.header.searchBg} onChange={(v) => set("header", { searchBg: v })} />
        <ColorField label="Search text" value={c.header.searchText} onChange={(v) => set("header", { searchText: v })} />
        <ColorField label="Create button" value={c.header.createBg} onChange={(v) => set("header", { createBg: v })} />
        <ColorField label="Create button text" value={c.header.createText} onChange={(v) => set("header", { createText: v })} />
      </Section>

      <Section {...sectionProps("Footer")} hint="Restyled only">
        <ColorField label="Background" value={c.footer.bg} onChange={(v) => set("footer", { bg: v })} />
        <ColorField label="Text" value={c.footer.textColor} onChange={(v) => set("footer", { textColor: v })} />
        <ColorField label="Border" value={c.footer.borderColor} onChange={(v) => set("footer", { borderColor: v })} />
      </Section>

      <GroupHeading>Profile header</GroupHeading>
      <Section {...sectionProps("Profile box")} hint={isChub ? "Profile column surfaces; shadow also under avatar/bio" : ".pp-uc-background"}>
        <Select label="Panel surface" value={c.box.surface} options={SURFACE_OPTIONS}
          onChange={(v) => set("box", { surface: v })} />
        <Select label="Ambient animation" value={c.box.ambient}
          options={[["none", "None"], ["flicker", "Candle flicker"], ["pulse", "Glow pulse"], ["blink", "REC blink (by name)"], ["cursor", "Blinking block cursor (by name)"]]}
          onChange={(v) => set("box", { ambient: v })} />
        <ColorField label="Background 1" value={c.box.bg1} onChange={(v) => set("box", { bg1: v })} />
        <ColorField label="Background 2" value={c.box.bg2} onChange={(v) => set("box", { bg2: v })} />
        <Slider label="Gradient angle" value={c.box.angle} min={0} max={360} unit="°"
          onChange={(v) => set("box", { angle: v })} />
        <ColorField label="Border" value={c.box.borderColor} onChange={(v) => set("box", { borderColor: v })} />
        <ColorField label="Box text" value={c.box.textColor} onChange={(v) => set("box", { textColor: v })} />
        <Slider label="Border width" value={c.box.borderWidth} min={0} max={6} unit="px"
          onChange={(v) => set("box", { borderWidth: v })} />
        <Slider label="Corner radius" value={c.box.radius} min={0} max={40} unit="px"
          onChange={(v) => set("box", { radius: v })} />
        <ColorField label="Shadow color" value={c.box.shadowColor} onChange={(v) => set("box", { shadowColor: v })} />
        <Slider label="Shadow opacity" value={c.box.shadowOpacity} min={0} max={100} unit="%"
          onChange={(v) => set("box", { shadowOpacity: v })} />
        <Slider label="Shadow blur" value={c.box.shadowBlur} min={0} max={80} unit="px"
          onChange={(v) => set("box", { shadowBlur: v })} />
        <Slider label="Shadow drop" value={c.box.shadowY} min={-10} max={40} unit="px"
          onChange={(v) => set("box", { shadowY: v })} />
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          {SURFACE_NOTE} Ambient animation uses @keyframes — verified live on
          Janitor (the REC blink runs; keyframes are not stripped). Without
          them the panel would simply sit still, and reduced-motion visitors
          get no animation either way.
        </p>
      </Section>

      <Section {...sectionProps("Avatar")} hint={isChub ? ".ant-avatar frame (Chub caps size ~115px)" : ".pp-uc-avatar frame"}>
        <Select label="Shape" value={c.avatar.shape}
          options={[["circle", "Circle"], ["oval", "Oval portrait"], ["rounded", "Rounded square"], ["square", "Square"], ["arch", "Arch"]]}
          onChange={(v) => set("avatar", { shape: v })} />
        <Slider label="Size" value={c.avatar.size} min={64} max={180} unit="px"
          onChange={(v) => set("avatar", { size: v })} />
        <Slider label="Frame width" value={c.avatar.borderWidth} min={0} max={10} unit="px"
          onChange={(v) => set("avatar", { borderWidth: v })} />
        <ColorField label="Frame color" value={c.avatar.borderColor} onChange={(v) => set("avatar", { borderColor: v })} />
        <Select label="Frame style" value={c.avatar.borderStyle}
          options={[["solid", "Solid"], ["double", "Double"], ["dashed", "Dashed"], ["dotted", "Dotted"]]}
          onChange={(v) => set("avatar", { borderStyle: v })} />
        <ColorField label="Glow color" value={c.avatar.glowColor} onChange={(v) => set("avatar", { glowColor: v })} />
        <Slider label="Glow" value={c.avatar.glowBlur} min={0} max={48} unit="px"
          onChange={(v) => set("avatar", { glowBlur: v })} />
        <Select label="Image filter" value={c.avatar.imageFilter} options={FILTER_OPTIONS}
          onChange={(v) => set("avatar", { imageFilter: v })} />
        {c.avatar.imageFilter !== "none" && (
          <p className="pt-1 text-xs text-[var(--dim)]">Hovering the avatar restores full color.</p>
        )}
      </Section>

      <Section {...sectionProps("Username")} hint={isChub ? "h5 username heading" : ".pp-uc-title"}>
        <FontSelect label="Font" value={c.username.font} onChange={(v) => set("username", { font: v })} />
        <Slider label="Size" value={c.username.size} min={18} max={56} unit="px"
          onChange={(v) => set("username", { size: v })} />
        <Slider label="Weight" value={c.username.weight} min={300} max={900} step={100}
          onChange={(v) => set("username", { weight: v })} />
        <Slider label="Letter spacing" value={c.username.spacing} min={-10} max={80}
          onChange={(v) => set("username", { spacing: v })} />
        <Select label="Case" value={c.username.transform} options={TRANSFORM_OPTIONS}
          onChange={(v) => set("username", { transform: v })} />
        <Toggle label="Italic" value={c.username.italic} onChange={(v) => set("username", { italic: v })} />
        <Toggle label="Rule under name" value={c.username.bottomRule}
          onChange={(v) => set("username", { bottomRule: v })} />
        {c.username.bottomRule && (
          <>
            <Select label="Rule style" value={c.username.ruleStyle}
              options={[["single", "Single line"], ["double", "Double line"]]}
              onChange={(v) => set("username", { ruleStyle: v })} />
            <ColorField label="Rule color" value={c.username.ruleColor}
              onChange={(v) => set("username", { ruleColor: v })} />
          </>
        )}
        <Select label="Text effect" value={c.username.effect}
          options={[["none", "Plain"], ["engraved", "Engraved"], ["neon", "Neon glow"], ["foil", "Gold foil gradient"]]}
          onChange={(v) => set("username", { effect: v, colorMode: v === "foil" ? "gradient" : "solid" })} />
        <Select label="Hover effect" value={c.username.hoverEffect}
          options={[["none", "None"], ["chromatic", "Chromatic split (spooky)"], ["crooked", "Crooked tilt"]]}
          onChange={(v) => set("username", { hoverEffect: v })} />
        {c.username.effect !== "foil" ? (
          <>
            <ColorField label="Color" value={c.username.color} onChange={(v) => set("username", { color: v })} />
            <ColorField label="Glow color" value={c.username.glowColor} onChange={(v) => set("username", { glowColor: v })} />
            <Slider label="Glow" value={c.username.glowBlur} min={0} max={32} unit="px"
              onChange={(v) => set("username", { glowBlur: v })} />
          </>
        ) : (
          <>
            <ColorField label="Gradient start" value={c.username.grad1} onChange={(v) => set("username", { grad1: v })} />
            <ColorField label="Gradient middle" value={c.username.grad2} onChange={(v) => set("username", { grad2: v })} />
            <Toggle label="Third gradient color" value={c.username.useGrad3}
              onChange={(v) => set("username", { useGrad3: v })} />
            {c.username.useGrad3 && (
              <ColorField label="Gradient end" value={c.username.grad3} onChange={(v) => set("username", { grad3: v })} />
            )}
            <Slider label="Gradient angle" value={c.username.gradAngle} min={0} max={360} unit="°"
              onChange={(v) => set("username", { gradAngle: v })} />
            <Toggle label="Animate gradient (shine)" value={c.username.animate}
              onChange={(v) => set("username", { animate: v })} />
            <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
              Foil is gradient text with a solid fallback color (the middle
              gradient color) where background-clip is unsupported. Animation
              respects prefers-reduced-motion in the export; @keyframes are
              verified live on Janitor (the REC blink runs).
            </p>
          </>
        )}
      </Section>

      <Section {...sectionProps("Stats")} hint={isChub ? "Followers/following counts (.mr-4) — restyled, never hidden" : "Followers and member-since — restyled, never hidden"}>
        <FontSelect label="Font" value={c.stats.font} onChange={(v) => set("stats", { font: v })} />
        <Slider label="Size" value={c.stats.size} min={11} max={22} unit="px"
          onChange={(v) => set("stats", { size: v })} />
        <ColorField label="Label color" value={c.stats.color} onChange={(v) => set("stats", { color: v })} />
        <ColorField label="Number color" value={c.stats.numberColor} onChange={(v) => set("stats", { numberColor: v })} />
        <ColorField label="Member-since color" value={c.stats.memberColor} onChange={(v) => set("stats", { memberColor: v })} />
      </Section>

      <GroupHeading>Bio & follow button</GroupHeading>
      <Section {...sectionProps("Bio panel")} hint={isChub ? "Your bio panel (.praesidium-bio wrapper in the export)" : ".pp-uc-about-me"}>
        <Select label="Panel surface" value={c.bio.surface} options={SURFACE_OPTIONS}
          onChange={(v) => set("bio", { surface: v })} />
        <ColorField label="Background" value={c.bio.bg} onChange={(v) => set("bio", { bg: v })} />
        <Slider label="Background opacity" value={c.bio.bgOpacity} min={0} max={100} unit="%"
          onChange={(v) => set("bio", { bgOpacity: v })} />
        <ColorField label="Border" value={c.bio.borderColor} onChange={(v) => set("bio", { borderColor: v })} />
        <Slider label="Border width" value={c.bio.borderWidth} min={0} max={6} unit="px"
          onChange={(v) => set("bio", { borderWidth: v })} />
        <Slider label="Corner radius" value={c.bio.radius} min={0} max={36} unit="px"
          onChange={(v) => set("bio", { radius: v })} />
        <Slider label="Padding" value={c.bio.padding} min={8} max={44} unit="px"
          onChange={(v) => set("bio", { padding: v })} />
        <ColorField label="Text" value={c.bio.textColor} onChange={(v) => set("bio", { textColor: v })} />
        <FontSelect label="Font" value={c.bio.font} onChange={(v) => set("bio", { font: v })} />
        <Slider label="Text size" value={c.bio.size} min={13} max={22} unit="px"
          onChange={(v) => set("bio", { size: v })} />
        <Slider label="Line height" value={c.bio.lineHeight} min={120} max={220} unit="%"
          onChange={(v) => set("bio", { lineHeight: v })} />
        <ColorField label="Links" value={c.bio.linkColor} onChange={(v) => set("bio", { linkColor: v })} />
        <Toggle label="Drop cap" value={c.bio.dropCap}
          onChange={(v) => set("bio", { dropCap: v })} />
        {c.bio.dropCap && (
          <>
            <Slider label="Drop cap size" value={c.bio.dropCapSize} min={28} max={80} unit="px"
              onChange={(v) => set("bio", { dropCapSize: v })} />
            <ColorField label="Drop cap color" value={c.bio.dropCapColor}
              onChange={(v) => set("bio", { dropCapColor: v })} />
            <FontSelect label="Drop cap font" value={c.bio.dropCapFont}
              onChange={(v) => set("bio", { dropCapFont: v })} />
          </>
        )}
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          The drop cap takes the first letter of the first bio paragraph.
          Dossier sets the bio in Courier Prime mono; Victorian tilts bio links
          crooked on hover. {SURFACE_NOTE}
        </p>
      </Section>

      <Section {...sectionProps("Follow & options")} hint={isChub ? "Follow + Block share one class: restyled together, never relabeled" : "Follow may be relabeled; block/report stay locked"}>
        <Row label="Follow label">
          <input
            type="text"
            aria-label="Follow button label"
            value={c.buttons.followLabel}
            maxLength={40}
            placeholder="Follow"
            onChange={(e) => set("buttons", { followLabel: e.target.value })}
            className="w-44 px-2 py-1.5 text-sm"
          />
        </Row>
        <Row label="Following label">
          <input
            type="text"
            aria-label="Following button label"
            value={c.buttons.followingLabel}
            maxLength={40}
            placeholder="Following"
            onChange={(e) => set("buttons", { followingLabel: e.target.value })}
            className="w-44 px-2 py-1.5 text-sm"
          />
        </Row>
        {(c.buttons.followLabel || c.buttons.followingLabel) && (
          <div className="flex justify-end pb-1">
            <button
              type="button"
              onClick={() => set("buttons", { followLabel: "", followingLabel: "" })}
              className="text-sm text-[var(--dim)] underline"
            >
              Reset to Follow / Following
            </button>
          </div>
        )}
        <p className="pb-2 text-xs leading-relaxed text-[var(--dim)]">
          {isChub
            ? "Labels are Janitor-only — on Chub, Follow and Block this user share one button class, so relabeling would rename Block too. The colors below style both buttons together."
            : "Leave a label blank to keep Janitor's word for that state. Relabeling is visual only — screen readers still announce “Follow” / “Following”, so pick words that still read as following someone. Tap the mock follow button to preview both states."}
        </p>
        <ColorField label="Follow background 1" value={c.buttons.followBg1} onChange={(v) => set("buttons", { followBg1: v })} />
        <ColorField label="Follow background 2" value={c.buttons.followBg2} onChange={(v) => set("buttons", { followBg2: v })} />
        <Slider label="Gradient angle" value={c.buttons.angle} min={0} max={360} unit="°"
          onChange={(v) => set("buttons", { angle: v })} />
        <ColorField label="Follow text" value={c.buttons.textColor} onChange={(v) => set("buttons", { textColor: v })} />
        <ColorField label="Follow border" value={c.buttons.borderColor} onChange={(v) => set("buttons", { borderColor: v })} />
        <Slider label="Border width" value={c.buttons.borderWidth} min={0} max={5} unit="px"
          onChange={(v) => set("buttons", { borderWidth: v })} />
        <Slider label="Corner radius" value={c.buttons.radius} min={0} max={999} unit="px"
          onChange={(v) => set("buttons", { radius: v })} />
        <FontSelect label="Font" value={c.buttons.font} onChange={(v) => set("buttons", { font: v })} />
        <Slider label="Text size" value={c.buttons.size} min={12} max={22} unit="px"
          onChange={(v) => set("buttons", { size: v })} />
        <Slider label="Weight" value={c.buttons.weight} min={300} max={900} step={100}
          onChange={(v) => set("buttons", { weight: v })} />
        <Slider label="Letter spacing" value={c.buttons.spacing} min={0} max={60}
          onChange={(v) => set("buttons", { spacing: v })} />
        <Select label="Case" value={c.buttons.transform} options={TRANSFORM_OPTIONS}
          onChange={(v) => set("buttons", { transform: v })} />
        <Toggle label="Hover lift" value={c.buttons.hoverLift} onChange={(v) => set("buttons", { hoverLift: v })} />
        <Toggle label="Glossy follow button" value={c.buttons.gloss} onChange={(v) => set("buttons", { gloss: v })} />
        <ColorField label="Options background" value={c.buttons.optionsBg} onChange={(v) => set("buttons", { optionsBg: v })} />
        <ColorField label="Options dots" value={c.buttons.optionsText} onChange={(v) => set("buttons", { optionsText: v })} />
        <ColorField label="Options border" value={c.buttons.optionsBorder} onChange={(v) => set("buttons", { optionsBorder: v })} />
        <p className="pt-1 text-xs text-[var(--dim)]">
          {isChub
            ? "Block this user sits under your bio and shares the Follow button's class. There's no control here to hide, move, or relabel Follow, Block, navigation, tabs, or the 🔥 NSFW tag — the Chub custom CSS checker blocks it too."
            : "Block and report live behind the options (•••) button. There's no control here to hide, move, or relabel options, block, or report — that's Janitor's malicious-CSS ban, and the custom CSS checker blocks it too. The follow label also can't impersonate block/report wording."}
        </p>
      </Section>

      <GroupHeading>Characters</GroupHeading>
      <Section {...sectionProps("Tabs & character controls")} hint={isChub ? "Janitor tabs/controls; Chub tabs stay Chub-styled" : ".pp-tabs-button, search, filters, count badge"}>
        <ColorField label="Tab background" value={c.tabs.bg} onChange={(v) => set("tabs", { bg: v })} />
        <ColorField label="Tab text" value={c.tabs.textColor} onChange={(v) => set("tabs", { textColor: v })} />
        <ColorField label="Selected tab" value={c.tabs.selectedBg} onChange={(v) => set("tabs", { selectedBg: v })} />
        <ColorField label="Selected tab text" value={c.tabs.selectedText} onChange={(v) => set("tabs", { selectedText: v })} />
        <ColorField label="Indicator bar" value={c.tabs.indicatorColor} onChange={(v) => set("tabs", { indicatorColor: v })} />
        <Slider label="Tab radius" value={c.tabs.radius} min={0} max={999} unit="px"
          onChange={(v) => set("tabs", { radius: v })} />
        <FontSelect label="Tab font" value={c.tabs.font} onChange={(v) => set("tabs", { font: v })} />
        <Slider label="Tab text size" value={c.tabs.size} min={12} max={22} unit="px"
          onChange={(v) => set("tabs", { size: v })} />
        <Slider label="Tab letter spacing" value={c.tabs.spacing} min={0} max={60}
          onChange={(v) => set("tabs", { spacing: v })} />
        <Select label="Tab case" value={c.tabs.transform} options={TRANSFORM_OPTIONS}
          onChange={(v) => set("tabs", { transform: v })} />
        <ColorField label="Search background" value={c.controls.inputBg} onChange={(v) => set("controls", { inputBg: v })} />
        <ColorField label="Search text" value={c.controls.inputText} onChange={(v) => set("controls", { inputText: v })} />
        <ColorField label="Search border" value={c.controls.inputBorder} onChange={(v) => set("controls", { inputBorder: v })} />
        <ColorField label="Filter button" value={c.controls.filterBg} onChange={(v) => set("controls", { filterBg: v })} />
        <ColorField label="Filter button text" value={c.controls.filterText} onChange={(v) => set("controls", { filterText: v })} />
        <ColorField label="Count badge" value={c.controls.totalBg} onChange={(v) => set("controls", { totalBg: v })} />
        <ColorField label="Count badge text" value={c.controls.totalText} onChange={(v) => set("controls", { totalText: v })} />
        <Slider label="Control radius" value={c.controls.radius} min={0} max={999} unit="px"
          onChange={(v) => set("controls", { radius: v })} />
      </Section>

      <Section {...sectionProps("Bot cards")} hint={isChub ? "Chub cards (.ant-card): colors/tagline/tags/ribbon; objects simplify" : "The character cards — design, movement, colors, text"}>
        <Subhead>Design & movement</Subhead>
        <Select label="Card style" value={c.cards.style}
          options={CARD_STYLE_OPTIONS}
          onChange={(v) => set("cards", { style: v })} />
        {!["book", "standard", "polaroid"].includes(c.cards.style) && (
          <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
            Object designs keep your card colors, fonts, and tags below —
            the design owns the silhouette, frame, art shape, and ornaments
            (stamp, cork, keyhole, perforation…). Card surface still paints
            underneath, and washi tape gives way to the design's own frame.
          </p>
        )}
        {c.cards.style === "polaroid" && (
          <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
            Polaroids: thick bottom chin, faded art, alternating tilt that
            straightens and pops on hover. Tone sets the paper and caption ink.
          </p>
        )}
        {c.cards.style === "polaroid" && (
          <Select label="Polaroid tone" value={c.cards.polaroidTone}
            options={[["cream", "Cream"], ["aged", "Aged evidence"], ["black", "Matte black zine"], ["spirit", "Spirit (curled)"]]}
            onChange={(v) => set("cards", { polaroidTone: v })} />
        )}
        <Select label="Card hover movement" value={c.cards.hover}
          options={CARD_HOVER_OPTIONS}
          onChange={(v) => set("cards", { hover: v, hoverLift: v !== "none" })} />
        {c.cards.style === "book" && (
          <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
            Book covers use their own opening below; the movement list
            applies to every other card style (glow still tints the book's
            border).
          </p>
        )}
        {c.cards.style !== "book" && (
          <>
            <Toggle label="Washi tape / pushpin" value={c.cards.tape}
              onChange={(v) => set("cards", { tape: v })} />
            {c.cards.tape && (
              <>
                <Select label="Tape style" value={c.cards.tapeStyle}
                  options={[["strip", "Washi tape (translucent)"], ["duct", "Duct tape (opaque, torn)"], ["pin", "Pushpin dot"]]}
                  onChange={(v) => set("cards", { tapeStyle: v })} />
                <ColorField label="Tape color" value={c.cards.tapeColor}
                  onChange={(v) => set("cards", { tapeColor: v })} />
                <Slider label="Tape angle" value={c.cards.tapeAngle} min={-14} max={14} unit="°"
                  onChange={(v) => set("cards", { tapeAngle: v })} />
                <Select label="Tape position" value={c.cards.tapePosition}
                  options={[["left", "Top left"], ["center", "Top center"], ["right", "Top right"]]}
                  onChange={(v) => set("cards", { tapePosition: v })} />
              </>
            )}
          </>
        )}
        {c.cards.style !== "book" && c.cards.style !== "polaroid" && (
          <>
            <Select label="Card surface" value={c.cards.surface} options={SURFACE_OPTIONS}
              onChange={(v) => set("cards", { surface: v })} />
            <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
              Headstone arches the card top and carves the name like an epitaph;
              Victorian tilts crooked on hover. {SURFACE_NOTE}
            </p>
          </>
        )}
        {c.cards.style === "book" && (
          <>
            <ColorField label="Spine color" value={c.cards.spineColor} onChange={(v) => set("cards", { spineColor: v })} />
            <Slider label="Spine width" value={c.cards.spineWidth} min={22} max={44} unit="px"
              onChange={(v) => set("cards", { spineWidth: v })} />
            <Slider label="Book width (max)" value={c.cards.bookWidth} min={205} max={330} unit="px"
              onChange={(v) => set("cards", { bookWidth: v })} />
            <ColorField label="Gold foil (gilt)" value={c.cards.giltColor} onChange={(v) => set("cards", { giltColor: v })} />
            <Select label="When a book opens (hover / keyboard focus)" value={c.cards.bookOpenMode}
              options={BOOK_OPEN_OPTIONS}
              onChange={(v) => set("cards", { bookOpenMode: v })} />
            {c.cards.bookOpenMode === "flip" && (
              <Slider label="Opened description height" value={c.cards.bookOpenHeight} min={180} max={420} unit="px"
                onChange={(v) => set("cards", { bookOpenHeight: v })} />
            )}
            <Toggle label="Page edges (page block)" value={c.cards.pageEdges}
              onChange={(v) => set("cards", { pageEdges: v })} />
            {c.cards.pageEdges && (
              <ColorField label="Page color" value={c.cards.pageColor} onChange={(v) => set("cards", { pageColor: v })} />
            )}
            <ColorField label="Endpaper (inside cover)" value={c.cards.endpaperColor} onChange={(v) => set("cards", { endpaperColor: v })} />
            <Toggle label="Ribbon bookmark" value={c.cards.bookmark}
              onChange={(v) => set("cards", { bookmark: v })} />
            {c.cards.bookmark && (
              <ColorField label="Bookmark color" value={c.cards.bookmarkColor} onChange={(v) => set("cards", { bookmarkColor: v })} />
            )}
            <Toggle label="Varied leather covers" value={c.cards.varyCovers}
              onChange={(v) => set("cards", { varyCovers: v })} />
            <Toggle label="Lean + height variance" value={c.cards.tiltVariance}
              onChange={(v) => set("cards", { tiltVariance: v })} />
            <Toggle label="Shelf under each book" value={c.cards.shelf} onChange={(v) => set("cards", { shelf: v })} />
            {c.cards.shelf && (
              <>
                <ColorField label="Shelf background" value={c.cards.shelfBg} onChange={(v) => set("cards", { shelfBg: v })} />
                <ColorField label="Shelf edge" value={c.cards.shelfEdge} onChange={(v) => set("cards", { shelfEdge: v })} />
              </>
            )}
            <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
              Archival books at book size, not colored squares: capped width
              (slider above) at roughly 2:3 proportions, a wide banded spine with
              gilt ornament and a hinge groove, aged mottled leather with worn
              edges, a double gilt frame, the title as embossed cover type at the
              top, the bot image matted as a smaller cover plate, a wide fabric
              ribbon bookmark with gold edge stitching tucked under the cover top,
              and a cream page block on the fore-edge and bottom with hard
              thickness shadows. Varied leathers cycle oxblood, forest, navy,
              plum, and umber by card position; the first book keeps your cover
              and spine colors below. The export also asks Janitor's card grid
              for narrower auto-fill columns so more books fit per row; that
              grid rule is unverified live, and if Janitor strips it, its fixed
              columns return and each book simply sits capped and centered in
              its column with wider gaps — the mock uses the same rule, so it
              doesn't promise columns the export can't ask for.
            </p>
            <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
              Opening the book: hover (or keyboard focus on the character link)
              pulls it off the shelf and swings the cover open — the board,
              gilt frame, title, plate, star line, tags, author, and tokens
              rotate together around the spine hinge, fore-edge travelling
              right-to-left toward you until the cover is edge-on at the
              spine and fades. The description page underneath never moves:
              it fills almost the entire card — 22px from the top and
              bottom, spine and page block still visible around it — and is
              uncovered right-to-left as the cover swings off it, so it
              never opens through the cover. The bookmark and ribbon fade
              out, so nothing overlays the description text, and the page
              scrolls inside itself if the full text is longer than the
              card. The motion is a plain hover
              transition, not keyframes, so there's nothing extra for Janitor
              to strip. “Flip over” turns the
              whole book to its back cover, spine on the right, with the fuller
              description as the back-cover blurb at the height set above;
              every part of the card counter-rotates, so the text is never
              mirrored and stays readable through the turn. Opening moves no
              layout: the book does not grow tall, the shelf row does not
              shift, neighboring books stay put, and the bookmark keeps its
              fixed length. Try it in the mock: hover a book, or tap / tab to
              one.
            </p>
            <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
              Limits, stated plainly: closed, live Janitor cards run ~950px tall
              on description alone, so book proportions require demotion — in
              “Open page” and “Flip over” the closed cover shows title, plate,
              author, and catalog tags with no blurb (the description is the
              page you open to; “Lift only” keeps a clamped three-line blurb
              instead), tags clamp to two catalog-label rows, and titles to two
              lines. On touch screens there is no reliable hover and tapping a
              live card follows its link to the character page, so opening is a
              mouse/keyboard reading aid — some mobile browsers show hover on a
              first tap, but don't count on it. Flip mode counter-rotates the
              card parts Janitor is known to serve; if Janitor ever adds a new
              part inside the card, that part could mirror in flip mode — “Open
              page” has no such risk. On phones two full books fit side by side
              at 360px — spine, page block, type, and plate all scale down, the
              opened page fills the card the same way, and the static anatomy
              reads as a book
              with no hover at all.
            </p>
            <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
              What live Janitor may strip: 3D transforms (perspective() /
              rotateY, including the flip counter-rotations), pseudo-element
              frames, clip-path, the line-clamp removal, and the grid-column
              rule are not on its known disabled list and hover already works
              live, but they are unverified there. If the 3D is stripped, the
              cover swing goes but the board and contents still fade out and
              the description page fades in flat beneath them; if everything
              fancy is stripped, spine, page
              block, thickness shadows, gilt colors, and cover typography are
              plain backgrounds and shadows and still read as a book.
              Reduced-motion visitors get no rotation at all — the cover
              vanishes and the description page appears instantly on
              hover/focus instead.
            </p>
          </>
        )}
        <Subhead>Colors, border & shadow</Subhead>
        <ColorField label="Card background 1" value={c.cards.bg1} onChange={(v) => set("cards", { bg1: v })} />
        <ColorField label="Card background 2" value={c.cards.bg2} onChange={(v) => set("cards", { bg2: v })} />
        <Slider label="Gradient angle" value={c.cards.angle} min={0} max={360} unit="°"
          onChange={(v) => set("cards", { angle: v })} />
        <ColorField label="Border" value={c.cards.borderColor} onChange={(v) => set("cards", { borderColor: v })} />
        <Slider label="Border width" value={c.cards.borderWidth} min={0} max={5} unit="px"
          onChange={(v) => set("cards", { borderWidth: v })} />
        <Slider label="Corner radius" value={c.cards.radius} min={0} max={32} unit="px"
          onChange={(v) => set("cards", { radius: v })} />
        <ColorField label="Shadow color" value={c.cards.shadowColor} onChange={(v) => set("cards", { shadowColor: v })} />
        <Slider label="Shadow opacity" value={c.cards.shadowOpacity} min={0} max={100} unit="%"
          onChange={(v) => set("cards", { shadowOpacity: v })} />
        <Slider label="Shadow blur" value={c.cards.shadowBlur} min={0} max={60} unit="px"
          onChange={(v) => set("cards", { shadowBlur: v })} />
        <Slider label="Shadow drop" value={c.cards.shadowY} min={-6} max={32} unit="px"
          onChange={(v) => set("cards", { shadowY: v })} />
        <Subhead>Card art</Subhead>
        <Select label="Card art filter" value={c.cards.imageFilter} options={FILTER_OPTIONS}
          onChange={(v) => set("cards", { imageFilter: v })} />
        {c.cards.imageFilter !== "none" && (
          <Toggle label="Color on hover" value={c.cards.imageHoverColor}
            onChange={(v) => set("cards", { imageHoverColor: v })} />
        )}
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          Movement is hover / keyboard-focus only and transform-only:
          neighboring cards never shift, and the resting card is complete,
          so touch visitors (tap follows the card link) lose nothing but
          the motion. Reduced-motion visitors get no movement at all in
          the export (an opened book's description still expands,
          instantly, with no rotation).
        </p>
        <Slider label="Image radius" value={c.cards.imageRadius} min={0} max={32} unit="px"
          onChange={(v) => set("cards", { imageRadius: v })} />
        <Subhead>Name, description & tags</Subhead>
          <Select label="Tag style" value={c.cards.tagStyle}
            options={[["chip", "Chips"], ["patch", "Studded patches (dashed)"], ["tilted", "Tilted left-accent"]]}
            onChange={(v) => set("cards", { tagStyle: v })} />
          <Select label="Card divider" value={c.cards.divider}
            options={[["stars", "Stars"], ["dotted", "Dotted"], ["double", "Double rule"], ["hazard", "Hazard strip"], ["none", "None"]]}
            onChange={(v) => set("cards", { divider: v })} />
        <FontSelect label="Bot name font" value={c.cards.nameFont} onChange={(v) => set("cards", { nameFont: v })} />
        <ColorField label="Bot name" value={c.cards.nameColor} onChange={(v) => set("cards", { nameColor: v })} />
        <Slider label="Bot name size" value={c.cards.nameSize} min={c.cards.style === "book" ? 22 : 14} max={28} unit="px"
          onChange={(v) => set("cards", { nameSize: v })} />
        <Select label="Bot name case" value={c.cards.nameTransform} options={TRANSFORM_OPTIONS}
          onChange={(v) => set("cards", { nameTransform: v })} />
        <FontSelect label="Creator font" value={c.cards.creatorFont} onChange={(v) => set("cards", { creatorFont: v })} />
        <ColorField label="Creator name" value={c.cards.creatorColor} onChange={(v) => set("cards", { creatorColor: v })} />
        <ColorField label="Description" value={c.cards.descColor} onChange={(v) => set("cards", { descColor: v })} />
        <Slider label="Description size" value={c.cards.descSize} min={12} max={c.cards.style === "book" ? 13 : 18} unit="px"
          onChange={(v) => set("cards", { descSize: v })} />
        <ColorField label="Tag background" value={c.cards.tagBg} onChange={(v) => set("cards", { tagBg: v })} />
        <ColorField label="Tag text" value={c.cards.tagText} onChange={(v) => set("cards", { tagText: v })} />
        <ColorField label="Tag border" value={c.cards.tagBorder} onChange={(v) => set("cards", { tagBorder: v })} />
        <Slider label="Tag radius" value={c.cards.tagRadius} min={0} max={999} unit="px"
          onChange={(v) => set("cards", { tagRadius: v })} />
        <ColorField label="Limitless tag" value={c.cards.limitlessBg} onChange={(v) => set("cards", { limitlessBg: v })} />
        <ColorField label="Limitless tag text" value={c.cards.limitlessText} onChange={(v) => set("cards", { limitlessText: v })} />
        <ColorField label="Token count" value={c.cards.tokenColor} onChange={(v) => set("cards", { tokenColor: v })} />
        <ColorField label="Chat ribbon" value={c.cards.ribbonBg} onChange={(v) => set("cards", { ribbonBg: v })} />
        <ColorField label="Chat ribbon text" value={c.cards.ribbonText} onChange={(v) => set("cards", { ribbonText: v })} />
      </Section>

      <GroupHeading>Effects</GroupHeading>
      <Section {...sectionProps("Neon glow")} hint="One tube color for name, headings, and/or cards">
        <ColorField label="Tube color" value={c.neon.color} onChange={(v) => set("neon", { color: v })} />
        <Slider label="Intensity" value={c.neon.intensity} min={0} max={100} unit="%"
          onChange={(v) => set("neon", { intensity: v })} />
        <Toggle label="Username" value={c.neon.username} onChange={(v) => set("neon", { username: v })} />
        <Toggle label="Headings (bot names, tab, bio headings)" value={c.neon.headings} onChange={(v) => set("neon", { headings: v })} />
        <Toggle label="Bot cards (ring glow)" value={c.neon.cards} onChange={(v) => set("neon", { cards: v })} />
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          Layered text-shadows for type, a drop-shadow ring for cards, so card
          surfaces keep their own shadows. A gold-foil username skips the text
          glow — shadow shows through clipped gradient text and muddies it.
          Book-cover cards skip the ring; their gilt frame is the glow.
        </p>
      </Section>

      <Section {...sectionProps("Cursor")} hint="Page and card/link cursors">
        <Select label="Page cursor" value={c.cursor.page}
          options={[["auto", "Auto (browser default)"], ["default", "Arrow"], ["pointer", "Pointer hand"], ["crosshair", "Crosshair"], ["text", "Text I-beam"], ["move", "Move"], ["wait", "Wait"], ["progress", "Progress"], ["help", "Help"], ["not-allowed", "Not allowed"], ["grab", "Grab"], ["grabbing", "Grabbing"], ["zoom-in", "Zoom in"], ["cell", "Cell"], ["copy", "Copy"], ["alias", "Alias"], ["vertical-text", "Vertical text"]]}
          onChange={(v) => set("cursor", { page: v })} />
        <Select label="Card / link cursor" value={c.cursor.interactive}
          options={[["pointer", "Pointer hand"], ["default", "Arrow"], ["crosshair", "Crosshair"], ["text", "Text I-beam"], ["move", "Move"], ["wait", "Wait"], ["progress", "Progress"], ["help", "Help"], ["not-allowed", "Not allowed"], ["grab", "Grab"], ["grabbing", "Grabbing"], ["zoom-in", "Zoom in"], ["cell", "Cell"], ["copy", "Copy"], ["alias", "Alias"], ["vertical-text", "Vertical text"], ["auto", "Auto"]]}
          onChange={(v) => set("cursor", { interactive: v })} />
        <Row label="Custom cursor image URL">
          <input
            type="text"
            aria-label="Custom cursor image URL"
            value={c.cursor.customUrl}
            maxLength={500}
            placeholder="https://…/cursor.png (optional)"
            onChange={(e) => set("cursor", { customUrl: e.target.value })}
            className="w-52 px-2 py-1.5 text-sm"
          />
        </Row>
        {c.cursor.customUrl && (
          <>
            <Slider label="Hotspot X" value={c.cursor.hotspotX} min={0} max={64} unit="px"
              onChange={(v) => set("cursor", { hotspotX: v })} />
            <Slider label="Hotspot Y" value={c.cursor.hotspotY} min={0} max={64} unit="px"
              onChange={(v) => set("cursor", { hotspotY: v })} />
          </>
        )}
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          Built-in keyword cursors always work, and the card/link cursor also
          covers the follow button, tabs, options, and filter button. A custom image is opt-in:
          Janitor may strip url() — it is on its disabled list — and the
          "/" in the URL can cut the stylesheet at the cursor rules, which
          sit at the very end so the rest of the theme still applies. Either
          way visitors get the keyword fallback chosen above, so pick
          fallbacks you are happy with. Small PNGs (32×32 or so) with a transparent
          background work best; the hotspot is the pixel that clicks.
        </p>
      </Section>

      <GroupHeading>Mock content & advanced</GroupHeading>
      <Section {...sectionProps("Preview content")} hint="Only changes the mock, except bio text, which is your real bio">
        <Row label="Username">
          <input type="text" aria-label="Preview username" value={preview.username}
            onChange={(e) => setPreview((p) => ({ ...p, username: e.target.value }))}
            className="w-44 px-2 py-1.5 text-sm" />
        </Row>
        <Row label="Followers">
          <input type="text" aria-label="Preview follower count" value={preview.followers}
            onChange={(e) => setPreview((p) => ({ ...p, followers: e.target.value }))}
            className="w-44 px-2 py-1.5 text-sm" />
        </Row>
        <Row label="Following (Chub mock)">
          <input type="text" aria-label="Preview following count" value={preview.following}
            onChange={(e) => setPreview((p) => ({ ...p, following: e.target.value }))}
            className="w-44 px-2 py-1.5 text-sm" />
        </Row>
        <Row label="Member since">
          <input type="text" aria-label="Preview member since" value={preview.memberSince}
            onChange={(e) => setPreview((p) => ({ ...p, memberSince: e.target.value }))}
            className="w-44 px-2 py-1.5 text-sm" />
        </Row>
        <Row label="Character count">
          <input type="text" aria-label="Preview character count" value={preview.characterCount}
            onChange={(e) => setPreview((p) => ({ ...p, characterCount: e.target.value }))}
            className="w-44 px-2 py-1.5 text-sm" />
        </Row>
        <Row label="Avatar image URL">
          <input type="text" aria-label="Preview avatar image URL" value={preview.avatarUrl}
            onChange={(e) => setPreview((p) => ({ ...p, avatarUrl: e.target.value }))}
            placeholder="Optional"
            className="w-44 px-2 py-1.5 text-sm" />
        </Row>
        <label htmlFor="preview-bio" className="mt-2 block text-sm text-[var(--dim)]">
          Bio text — your real {isChub ? "Chub" : "Janitor"} bio (separate per platform),
          saved in this browser; shown in the preview and included in Export's Copy
          bio + style (same field as in Export)
        </label>
        <textarea id="preview-bio" value={preview.bio} rows={5}
          maxLength={BIO_MAX_LENGTH}
          onChange={(e) => setPreview((p) => ({ ...p, bio: e.target.value }))}
          placeholder={isChub ? "Your Chub bio…" : "Your about-me bio…"}
          className="mt-1 w-full px-3 py-2 text-sm" />
      </Section>

      <Section {...sectionProps("Custom CSS")} hint="Extra rules, checked before export">
        {isChub ? (
          <p className="pb-2 text-xs leading-relaxed text-[var(--dim)]">
            Appended to the Chub export (collapsed to one line) and applied to the mock.
            Chub allows far more CSS than Janitor — <code>url()</code>, variables, <code>gap</code>,{" "}
            <code>*</code>/<code>/</code>/<code>~</code> all work. Blocked: anything that hides,
            moves, or relabels Follow/Block (<code>.ant-btn-variant-outlined</code>), navigation,
            tabs, or the 🔥 NSFW tag, plus script-ish values. Hashed <code>.css-*</code> selectors
            warn. Custom CSS is kept separately per platform, like the rest of the draft.
          </p>
        ) : (
          <p className="pb-2 text-xs leading-relaxed text-[var(--dim)]">
            Appended to the export and applied to the mock. Blocked: anything Janitor
            strips (variables, url(), gap, logical properties, mask-composite, scroll-*,
            @container/@property, nesting, attr()) and anything that hides, moves, or
            relabels options/block/report, header, notifications, tabs, or the mobile
            bottom nav. Follow
            relabels are allowed (generated content + hiding Janitor's word) as long
            as the button stays visible and clickable.
            Hashed <code>.css-*</code> selectors warn — they break when Janitor updates.
            A <code>*</code>, <code>/</code>, <code>~</code>, or <code>+</code> anywhere in your rules is blocked: Janitor
            cuts the About Me stylesheet there and prints the rest as bio text.
            Comments, blank lines, and indentation are removed in the export for the
            same reason.
          </p>
        )}
        <textarea
          aria-label="Custom CSS rules"
          value={c.customCss}
          onChange={(e) => setConfig((cfg) => ({ ...cfg, customCss: e.target.value }))}
          rows={8}
          spellCheck={false}
          placeholder={isChub ? ".ant-tag {\n  letter-spacing: 1px;\n}" : ".pp-cc-star-line {\n  opacity: 0.6;\n}"}
          className="w-full px-3 py-2 font-mono text-xs leading-relaxed"
        />
      </Section>

    </div>
  );
}
