// Profile theme model, CSS generation, and validation for the Janitor
// Profile CSS Editor.
//
// Selectors are JanitorAI's own stable label classes (.pp-* / .profile-*)
// from Puppy's JAI Page Breakdown (rentry.co/jaielements). Hashed .css-*
// class IDs are never generated: they change frequently and break silently.
// Generated CSS avoids everything on Janitor's disabled list (variables,
// url(), gap, logical properties, mask-composite, scroll-*, place-items,
// offset-*, interpolate-size, @container/@property, nesting, attr()) and
// never hides or obstructs safety/navigation UI (options/block/report,
// header, notifications, tabs, mobile bottom nav) — no hide toggles exist
// at all. Backgrounds Janitor's own styles were seen winning over on a
// live profile (bot-card purple gradient layers, profile-box corner
// sheen) carry !important, which Janitor's customization guide recommends
// for overriding site defaults. The follow
// button may be relabeled (widespread on Janitor; its Code Collection
// publishes a snippet), but it always stays visible and clickable, and a
// label impersonating block/report is refused.

export interface ProfileConfig {
  name: string;
  credit: string;
  page: {
    bgType: string; // solid | gradient | pattern
    bg1: string;
    bg2: string;
    bg3: string;
    angle: number;
    pattern: string; // dots | stars | gingham | flour-gingham | stripes
    patternColor: string;
    patternOpacity: number; // 0-100
    scrollbar: boolean; // global ::-webkit-scrollbar (affects whole page)
    scrollbarThumb: string;
    scrollbarTrack: string;
    selection: boolean; // ::selection colors, scoped to profile content
    selectionBg: string;
    selectionText: string;
    textColor: string;
    linkColor: string;
    font: string;
  };
  header: {
    bg1: string;
    bg2: string;
    angle: number;
    textColor: string;
    logoColor: string;
    logoSubColor: string;
    borderColor: string;
    searchBg: string;
    searchText: string;
    createBg: string;
    createText: string;
    chrome: string; // none | window | neon | marquee | tent | frost | wood | frosting
  };
  box: {
    surface: string; // solid | vignette | glass | dossier | scrapbook | pinstripe | victorian | headstone | framed | clipped | arch
    ambient: string; // none | flicker | pulse | blink | cursor (keyframes; REC blink verified live on Janitor)
    bg1: string;
    bg2: string;
    angle: number;
    borderColor: string;
    borderWidth: number;
    radius: number;
    shadowColor: string;
    shadowOpacity: number;
    shadowBlur: number;
    shadowY: number;
    textColor: string; // ink inside the profile box (folder/ticket boxes are light on a dark page)
  };
  avatar: {
    shape: string; // circle | rounded | square
    size: number;
    borderWidth: number;
    borderColor: string;
    borderStyle: string; // solid | double | dashed | dotted
    glowColor: string;
    glowBlur: number;
    imageFilter: string; // none | grayscale | sepia | contrast | moody
  };
  username: {
    font: string;
    size: number;
    weight: number;
    spacing: number; // letter-spacing px * 10
    transform: string; // none | uppercase | lowercase | capitalize
    italic: boolean;
    colorMode: string; // solid | gradient
    color: string;
    grad1: string;
    grad2: string;
    grad3: string;
    useGrad3: boolean;
    gradAngle: number;
    animate: boolean;
    glowColor: string;
    glowBlur: number;
    effect: string; // none | engraved | neon | foil
    hoverEffect: string; // none | chromatic | crooked
    bottomRule: boolean; // heading rule under the username
    ruleColor: string;
    ruleStyle: string; // single | double
  };
  stats: {
    font: string;
    size: number;
    color: string;
    numberColor: string;
    memberColor: string;
  };
  bio: {
    surface: string; // solid | vignette | glass | dossier | scrapbook
    bg: string;
    bgOpacity: number; // 0-100
    borderColor: string;
    borderWidth: number;
    radius: number;
    padding: number;
    textColor: string;
    font: string;
    size: number;
    lineHeight: number; // * 100
    linkColor: string;
    dropCap: boolean;
    dropCapSize: number; // px
    dropCapColor: string;
    dropCapFont: string;
  };
  buttons: {
    followBg1: string;
    followBg2: string;
    angle: number;
    textColor: string;
    borderColor: string;
    borderWidth: number;
    radius: number;
    font: string;
    size: number;
    weight: number;
    spacing: number;
    transform: string;
    hoverLift: boolean;
    gloss: boolean; // glossy inset highlight on the follow button
    followLabel: string; // "" = keep Janitor's "Follow"
    followingLabel: string; // "" = keep Janitor's "Following"
    optionsBg: string;
    optionsText: string;
    optionsBorder: string;
  };
  tabs: {
    bg: string;
    textColor: string;
    selectedBg: string;
    selectedText: string;
    indicatorColor: string;
    radius: number;
    font: string;
    size: number;
    spacing: number; // letter-spacing px * 10
    transform: string;
  };
  controls: {
    inputBg: string;
    inputText: string;
    inputBorder: string;
    filterBg: string;
    filterText: string;
    totalBg: string;
    totalText: string;
    radius: number;
  };
  cards: {
    style: string; // standard | book | polaroid | trading | tarot | playing | ticketstub | postcard | vinyl | cassette | phone | wanted | badge | plaque | stainedglass | potion | scroll | coffin | keyhole | recipe
    surface: string; // standard-card surface: solid | vignette | glass | dossier | scrapbook | pinstripe | victorian | headstone
    tagStyle: string; // chip | patch | tilted
    divider: string; // stars | dotted | double | hazard | none
    tape: boolean; // washi tape strip on card top (not in book style)
    tapeColor: string;
    tapeAngle: number; // degrees
    tapePosition: string; // left | center | right
    tapeStyle: string; // strip | pin
    polaroidTone: string; // cream | aged | black | spirit
    bg1: string;
    bg2: string;
    angle: number;
    borderColor: string;
    borderWidth: number;
    radius: number;
    shadowColor: string;
    shadowOpacity: number;
    shadowBlur: number;
    shadowY: number;
    hoverLift: boolean; // legacy; superseded by hover
    hover: string; // lift | tilt | glow | flip | open | slide | unfold | swing | spin | peel | zoom | shake | float | pulse | shine | curtain | drawer | none
    imageFilter: string; // none | grayscale | sepia | contrast | moody
    imageHoverColor: boolean; // restore color on card hover
    nameFont: string;
    nameColor: string;
    nameSize: number;
    nameTransform: string;
    creatorColor: string;
    creatorFont: string;
    descColor: string;
    descSize: number;
    tagBg: string;
    tagText: string;
    tagBorder: string;
    tagRadius: number;
    limitlessBg: string;
    limitlessText: string;
    tokenColor: string;
    ribbonBg: string;
    ribbonText: string;
    imageRadius: number;
    // Book-cover treatment
    spineColor: string;
    spineWidth: number;
    giltColor: string; // gold-foil frame / rules / spine bands (book style)
    varyCovers: boolean; // cycle leather colors by card position (book style)
    shelf: boolean;
    shelfBg: string;
    shelfEdge: string;
    bookWidth: number; // px max-width of a book card; Janitor's grid columns are fixed, so this caps the book inside its column
    bookFlip: number; // legacy cover-angle field, kept so older saved designs still load; legacy; spread swing angle is fixed (see anatomy note)
    bookOpenMode: string; // spread (cover swings off spine, full-card page beneath) | flip (turn to back cover) | lift (blurb stays clamped)
    bookOpenHeight: number; // px max-height of the opened description page; longer text scrolls inside it
    pageEdges: boolean; // cream page block on fore-edge + bottom edge
    pageColor: string; // page-block cream
    endpaperColor: string; // hinge/endpaper flash shown as the cover opens
    bookmark: boolean; // ribbon bookmark hanging from the top of the cover
    bookmarkColor: string;
    tiltVariance: boolean; // slight lean + height differences, like real books on a shelf
  };
  footer: {
    bg: string;
    textColor: string;
    borderColor: string;
  };
  cursor: {
    page: string; // built-in cursor keyword for the page
    interactive: string; // keyword for cards/links/buttons
    customUrl: string; // optional cursor image URL (Janitor may strip url())
    hotspotX: number;
    hotspotY: number;
  };
  neon: {
    color: string;
    intensity: number; // 0-100
    username: boolean;
    headings: boolean; // bot names, selected tab, bio headings
    cards: boolean; // neon ring glow around bot cards
  };
  atmosphere: {
    effect: string; // none | snow | sparkles | embers | petals | rain | fireflies | dust
    color: string; // primary particle color (foreground layer)
    color2: string; // secondary particle color (depth layer)
    density: string; // sparse | medium | heavy
    speed: string; // slow | normal | fast
    opacity: number; // 10-100 (%)
    drift: string; // straight | gentle | windy
    twinkle: boolean; // gentle opacity pulse on the background layer
    depth: boolean; // second, slower background layer (body:after)
  };
  customCss: string;
}

export interface PreviewContent {
  username: string;
  bio: string;
  followers: string;
  following: string;
  memberSince: string;
  avatarUrl: string;
  characterCount: string;
}

export const DEFAULT_PREVIEW: PreviewContent = {
  username: "YourUsername",
  // Seeded sample, not anyone's real bio: the editor warns until it is
  // replaced, because Copy bio + style would publish it as-is. The bio
  // field is the person's real About Me text — persisted with their
  // draft/designs, shown in the mock, and included in the bio + style
  // export so a style update can replace the whole About Me without
  // eating the words.
  bio: "Replace this sample with your real bio text. It is saved in this browser, shown in the preview, and included when you copy bio + style — so updating the theme never has to eat it.\n\nLinks look like this: [a link in your bio](https://example.com).",
  followers: "1,024",
  following: "128",
  memberSince: "Member since January 2025",
  avatarUrl: "",
  characterCount: "24",
};

// ---------------------------------------------------------------- fonts
// Exactly the families JanitorAI already loads on profile pages (Tigerfonts
// catalog, extracted from Janitor's source and community-tested). Unlisted
// fonts only render on your own screen, so the picker offers nothing else.
// `linefont` is deliberately excluded (illegible; do-not-use).

export interface FontOption {
  label: string;
  value: string;
  group: string;
}

const F = (name: string, generic: string, group: string): FontOption => ({
  label: name,
  value: `'${name}', ${generic}`,
  group,
});

export const FONTS: FontOption[] = [
  // Sans-serif
  F("Inter", "sans-serif", "Sans-serif"),
  F("DM Sans", "sans-serif", "Sans-serif"),
  F("Lato", "sans-serif", "Sans-serif"),
  F("Lexend", "sans-serif", "Sans-serif"),
  F("Montserrat", "sans-serif", "Sans-serif"),
  F("Montserrat Alternates", "sans-serif", "Sans-serif"),
  F("Poppins", "sans-serif", "Sans-serif"),
  F("Raleway", "sans-serif", "Sans-serif"),
  F("Roboto", "sans-serif", "Sans-serif"),
  F("Roboto Condensed", "sans-serif", "Sans-serif"),
  F("Aldrich", "sans-serif", "Sans-serif"),
  F("Alegreya Sans SC", "sans-serif", "Sans-serif"),
  F("Jua", "sans-serif", "Sans-serif"),
  F("Jura", "sans-serif", "Sans-serif"),
  F("Mitr", "sans-serif", "Sans-serif"),
  F("Pangolin", "sans-serif", "Sans-serif"),
  F("Playpen Sans Hebrew", "sans-serif", "Sans-serif"),
  F("Share Tech", "sans-serif", "Sans-serif"),
  F("Noto Sans JP", "sans-serif", "Sans-serif"),
  F("Noto Sans KR", "sans-serif", "Sans-serif"),
  F("Noto Sans SC", "sans-serif", "Sans-serif"),
  // Serif
  F("Fraunces", "serif", "Serif"),
  F("Cinzel", "serif", "Serif"),
  F("Crimson Text", "serif", "Serif"),
  F("Cardo", "serif", "Serif"),
  F("DM Serif Text", "serif", "Serif"),
  F("Abril Fatface", "serif", "Serif"),
  F("Aladin", "serif", "Serif"),
  F("Berkshire Swash", "serif", "Serif"),
  F("Tagesschrift", "serif", "Serif"),
  // Display
  F("Pirata One", "serif", "Display"),
  F("Lobster", "cursive", "Display"),
  F("Monoton", "fantasy", "Display"),
  F("Orbitron", "sans-serif", "Display"),
  F("Black Ops One", "sans-serif", "Display"),
  F("Chango", "sans-serif", "Display"),
  F("Cherry Bomb One", "sans-serif", "Display"),
  F("Fascinate", "sans-serif", "Display"),
  F("Graduate", "sans-serif", "Display"),
  F("Notable", "sans-serif", "Display"),
  F("Rubik Glitch", "sans-serif", "Display"),
  F("Sigmar One", "sans-serif", "Display"),
  // Cursive
  F("Dancing Script", "cursive", "Cursive"),
  F("Pacifico", "cursive", "Cursive"),
  F("Oleo Script", "cursive", "Cursive"),
  F("Petit Formal Script", "cursive", "Cursive"),
  // Decorative
  F("Cinzel Decorative", "serif", "Decorative"),
  F("Grenze Gotisch", "serif", "Decorative"),
  F("Jim Nightshade", "cursive", "Decorative"),
  F("Caveat", "cursive", "Decorative"),
  F("Caveat Brush", "cursive", "Decorative"),
  F("Courgette", "cursive", "Decorative"),
  F("Lacquer", "sans-serif", "Decorative"),
  F("Rock Salt", "cursive", "Decorative"),
  F("Sunshiney", "cursive", "Decorative"),
  // Monospace
  F("Courier Prime", "monospace", "Monospace"),
  F("Cutive Mono", "monospace", "Monospace"),
  F("Special Elite", "monospace", "Monospace"),
  // Pixel
  F("VT323", "monospace", "Pixel"),
  F("Pixelify Sans", "monospace", "Pixel"),
  F("Press Start 2P", "monospace", "Pixel"),
  F("DotGothic16", "monospace", "Pixel"),
  F("Jacquard 12", "monospace", "Pixel"),
  F("Jacquard 24", "monospace", "Pixel"),
  F("Silkscreen", "monospace", "Pixel"),
  // System generics
  { label: "System sans-serif", value: "sans-serif", group: "System" },
  { label: "System serif", value: "serif", group: "System" },
  { label: "System monospace", value: "monospace", group: "System" },
  { label: "System cursive", value: "cursive", group: "System" },
  { label: "System fantasy", value: "fantasy", group: "System" },
];

export function fontValue(name: string): string {
  return FONTS.find((f) => f.label === name)?.value ?? "'Inter', sans-serif";
}

// ---------------------------------------------------------------- defaults
// Starter theme: the Library. Deep reading-room browns and oxblood, brass
// accents, serif display type, bot cards as book covers on shelves.

export const DEFAULT_CONFIG: ProfileConfig = {
  name: "Library",
  credit: "",
  page: {
    bgType: "pattern",
    bg1: "#21150d",
    bg2: "#2c1c11",
    bg3: "#140c07",
    angle: 180,
    pattern: "wood",
    patternColor: "#000000",
    patternOpacity: 42,
    scrollbar: false,
    scrollbarThumb: "#c9a35c",
    scrollbarTrack: "#170e08",
    selection: true,
    selectionBg: "#c9a35c",
    selectionText: "#1d1503",
    textColor: "#e8dcc4",
    linkColor: "#d9a441",
    font: fontValue("Cardo"),
  },
  header: {
    bg1: "#241610",
    bg2: "#170e08",
    angle: 180,
    textColor: "#e8dcc4",
    logoColor: "#e8dcc4",
    logoSubColor: "#b08d57",
    borderColor: "#4a3220",
    searchBg: "#120b07",
    searchText: "#e8dcc4",
    createBg: "#6e1423",
    createText: "#f3e5cf",
    chrome: "wood",
  },
  box: {
    surface: "vignette",
    ambient: "flicker",
    bg1: "#2e1d12",
    bg2: "#20130b",
    angle: 165,
    borderColor: "#6b4a2a",
    borderWidth: 1,
    radius: 10,
    shadowColor: "#000000",
    shadowOpacity: 55,
    shadowBlur: 36,
    shadowY: 14,
    textColor: "#e8dcc4",
  },
  avatar: {
    shape: "rounded",
    size: 126,
    borderWidth: 3,
    borderColor: "#b08d57",
    borderStyle: "double",
    glowColor: "#d9a441",
    glowBlur: 18,
    imageFilter: "none",
  },
  username: {
    font: fontValue("Cinzel Decorative"),
    size: 42,
    weight: 700,
    spacing: 10,
    transform: "none",
    italic: false,
    colorMode: "gradient",
    color: "#e8dcc4",
    grad1: "#f0dcb2",
    grad2: "#c9a35c",
    grad3: "#8a6428",
    useGrad3: true,
    gradAngle: 180,
    animate: false,
    glowColor: "#000000",
    glowBlur: 0,
    effect: "foil",
    hoverEffect: "none",
    bottomRule: true,
    ruleColor: "#4a3c28",
    ruleStyle: "single",
  },
  stats: {
    font: fontValue("Cardo"),
    size: 15,
    color: "#cbb894",
    numberColor: "#e8dcc4",
    memberColor: "#a68a64",
  },
  bio: {
    surface: "vignette",
    bg: "#f0e3c8",
    bgOpacity: 100,
    borderColor: "#8a6428",
    borderWidth: 1,
    radius: 4,
    padding: 22,
    textColor: "#2e2114",
    font: fontValue("Cardo"),
    size: 17,
    lineHeight: 165,
    linkColor: "#6e1423",
    dropCap: true,
    dropCapSize: 52,
    dropCapColor: "#6e1423",
    dropCapFont: fontValue("Cinzel Decorative"),
  },
  buttons: {
    followBg1: "#7d1a2a",
    followBg2: "#4d0d18",
    angle: 180,
    textColor: "#f3e5cf",
    borderColor: "#b08d57",
    borderWidth: 1,
    radius: 6,
    font: fontValue("Cinzel"),
    size: 15,
    weight: 700,
    spacing: 20,
    transform: "uppercase",
    hoverLift: true,
    gloss: false,
    followLabel: "Join the library",
    followingLabel: "Member",
    optionsBg: "#241610",
    optionsText: "#e8dcc4",
    optionsBorder: "#6b4a2a",
  },
  tabs: {
    bg: "#241610",
    textColor: "#cbb894",
    selectedBg: "#6e1423",
    selectedText: "#f3e5cf",
    indicatorColor: "#c9a35c",
    radius: 6,
    font: fontValue("Cinzel"),
    size: 15,
    spacing: 20,
    transform: "uppercase",
  },
  controls: {
    inputBg: "#170e08",
    inputText: "#e8dcc4",
    inputBorder: "#4a3220",
    filterBg: "#241610",
    filterText: "#e8dcc4",
    totalBg: "#6e1423",
    totalText: "#f3e5cf",
    radius: 6,
  },
  cards: {
    style: "book",
    surface: "solid",
    tagStyle: "chip",
    divider: "stars",
    tape: false,
    tapeColor: "#e8a7bf",
    tapeAngle: -4,
    tapePosition: "center",
    tapeStyle: "strip",
    polaroidTone: "cream",
    bg1: "#2b1712",
    bg2: "#170d0a",
    angle: 160,
    borderColor: "#4a2c1c",
    borderWidth: 1,
    radius: 4,
    shadowColor: "#000000",
    shadowOpacity: 60,
    shadowBlur: 18,
    shadowY: 8,
    hoverLift: true,
    hover: "tilt",
    imageFilter: "none",
    imageHoverColor: true,
    nameFont: fontValue("Cinzel"),
    nameColor: "#e8d3a8",
    nameSize: 23,
    nameTransform: "none",
    creatorColor: "#bfa06e",
    creatorFont: fontValue("Cardo"),
    descColor: "#cdb894",
    descSize: 13,
    tagBg: "#1d110b",
    tagText: "#cbb894",
    tagBorder: "#4a3220",
    tagRadius: 3,
    limitlessBg: "#57101d",
    limitlessText: "#f3e5cf",
    tokenColor: "#9a8260",
    ribbonBg: "#57101d",
    ribbonText: "#f3e5cf",
    imageRadius: 3,
    spineColor: "#57101d",
    spineWidth: 28,
    giltColor: "#b08d4f",
    varyCovers: true,
    shelf: true,
    shelfBg: "#120b08",
    shelfEdge: "#3a2417",
    bookWidth: 258,
    bookFlip: 18,
    bookOpenMode: "spread",
    bookOpenHeight: 300,
    pageEdges: true,
    pageColor: "#d9c69c",
    endpaperColor: "#3d0d16",
    bookmark: true,
    bookmarkColor: "#6e1423",
    tiltVariance: true,
  },
  footer: {
    bg: "#170e08",
    textColor: "#a68a64",
    borderColor: "#4a3220",
  },
  cursor: {
    page: "auto",
    interactive: "pointer",
    customUrl: "",
    hotspotX: 0,
    hotspotY: 0,
  },
  neon: {
    color: "#ff2e88",
    intensity: 60,
    username: false,
    headings: false,
    cards: false,
  },
  // Off by default: designs saved before atmosphere existed inherit
  // "none" through the sanitize merge and render exactly as before.
  atmosphere: {
    effect: "none",
    color: "#eef6ff",
    color2: "#b8d4f0",
    density: "medium",
    speed: "normal",
    opacity: 75,
    drift: "gentle",
    twinkle: true,
    depth: true,
  },
  customCss: "",
};

// ---------------------------------------------------------------- helpers

export function hexToRgba(hex: string, opacityPct: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  // Never pass an unvalidated string through into generated CSS (a
  // half-typed hex in a color field, say): opaque black instead.
  if (!m) return "rgba(0, 0, 0, 1)";
  const n = parseInt(m[1] ?? "000000", 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const a = Math.max(0, Math.min(100, opacityPct)) / 100;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/** A follow-button label: single line, capped, "" means Janitor's wording. */
export function cleanFollowLabel(label: string): string {
  // "<" / ">" are stripped so a label can never close the <style> block
  // the export is pasted into About Me as; "*" / "~" / "/" / "+" are
  // stripped because Janitor's Markdown cuts the stylesheet off at
  // those characters and prints the rest as plain text (verified live
  // 2026-12-27 for "*" / "~" / "/"). Quotes, backslash, braces,
  // semicolon, and backtick go too: the label is emitted inside
  // content:"...", and any of those would break out of the string or
  // the rule and corrupt (or inject into) the exported stylesheet.
  return label.replace(/[\u0000-\u001f\u007f<>*~/+"\\{};`]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40).trim();
}

/** Labels that impersonate a safety action are deceptive, not thematic. */
export function isDangerousFollowLabel(label: string): boolean {
  return /\b(block|unblock|report|ban|delete|options)\b/i.test(label);
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Known values for every enum-style config field. sanitizeConfig
// allowlists against these: a saved/imported string outside the list
// falls back to that field's default instead of being interpolated
// into generated CSS. Keep in step with the Select options in App.tsx.
const SURFACE_VALUES = ["solid", "vignette", "glass", "dossier", "scrapbook", "pinstripe", "victorian", "headstone", "framed", "arch", "cathedral", "ruled", "clipped", "window", "jukebox", "label", "folder", "ticket", "tombstone", "stained", "greenhouse", "manor", "poster", "vhs", "noir", "terminal", "chalk", "neon", "frost", "parchment", "messenger", "buddylist", "flower", "brassplate"];
const FILTER_VALUES = ["none", "grayscale", "sepia", "contrast", "moody"];
const TRANSFORM_VALUES = ["none", "uppercase", "lowercase", "capitalize"];
const PATTERN_VALUES = ["dots", "stars", "snow", "gingham", "flour-gingham", "stripes", "tent", "checker", "blinds", "rain", "reeds", "waves", "wood", "damask", "rays", "cork", "panes", "static", "fog", "lightpools", "crt", "halftone", "grid", "vignette", "grille", "hazard", "pinstripe-v", "gears"];

/** Deep-merge untrusted saved/imported data over the defaults, keeping only
 *  values whose type matches the default. Unknown keys are dropped.
 *  Type alone is not enough: every string the CSS generator emits is
 *  value-validated below (hex colors, known enum values, allowlisted
 *  fonts/cursors), so a hand-edited or shared design bundle cannot close
 *  a declaration and inject unscoped rules into the preview or the
 *  exported style block. Invalid values fall back to the field default;
 *  the design itself is never rejected or deleted. */
export function sanitizeConfig(raw: unknown): ProfileConfig {
  const merge = (def: unknown, val: unknown): unknown => {
    if (isRecord(def)) {
      const out: Record<string, unknown> = {};
      for (const [k, dv] of Object.entries(def)) {
        out[k] = merge(dv, isRecord(val) ? val[k] : undefined);
      }
      return out;
    }
    if (typeof def === "string") return typeof val === "string" ? val : def;
    if (typeof def === "number")
      return typeof val === "number" && Number.isFinite(val)
        ? Math.min(2000, Math.max(-720, val))
        : def;
    if (typeof def === "boolean") return typeof val === "boolean" ? val : def;
    return def;
  };
  const cfg = merge(DEFAULT_CONFIG, raw) as ProfileConfig;
  // Colors: every field whose default is a hex color must stay one.
  // (The color pickers only ever produce #rrggbb; anything else in a
  // saved/imported payload is not a color this editor made.)
  const HEX = /^#[0-9a-f]{6}$/i;
  const validateColors = (def: unknown, val: Record<string, unknown>) => {
    if (!isRecord(def)) return;
    for (const [k, dv] of Object.entries(def)) {
      if (isRecord(dv)) {
        if (isRecord(val[k])) validateColors(dv, val[k]);
      } else if (typeof dv === "string" && HEX.test(dv)) {
        if (typeof val[k] !== "string" || !HEX.test(val[k])) val[k] = dv;
      }
    }
  };
  validateColors(DEFAULT_CONFIG, cfg as unknown as Record<string, unknown>);
  // Enum-style fields: known values only, default otherwise.
  const enumFields: Array<[Record<string, unknown>, string, string[]]> = [
    [cfg.page as unknown as Record<string, unknown>, "bgType", ["solid", "gradient", "pattern"]],
    [cfg.page as unknown as Record<string, unknown>, "pattern", PATTERN_VALUES],
    [cfg.header as unknown as Record<string, unknown>, "chrome", ["none", "window", "neon", "marquee", "tent", "frost", "wood", "frosting"]],
    [cfg.box as unknown as Record<string, unknown>, "surface", SURFACE_VALUES],
    [cfg.box as unknown as Record<string, unknown>, "ambient", ["none", "flicker", "pulse", "blink", "cursor"]],
    [cfg.avatar as unknown as Record<string, unknown>, "shape", ["circle", "oval", "rounded", "square", "arch"]],
    [cfg.avatar as unknown as Record<string, unknown>, "borderStyle", ["solid", "double", "dashed", "dotted"]],
    [cfg.avatar as unknown as Record<string, unknown>, "imageFilter", FILTER_VALUES],
    [cfg.username as unknown as Record<string, unknown>, "transform", TRANSFORM_VALUES],
    [cfg.username as unknown as Record<string, unknown>, "colorMode", ["solid", "gradient"]],
    [cfg.username as unknown as Record<string, unknown>, "effect", ["none", "engraved", "neon", "foil"]],
    [cfg.username as unknown as Record<string, unknown>, "hoverEffect", ["none", "chromatic", "crooked"]],
    [cfg.username as unknown as Record<string, unknown>, "ruleStyle", ["single", "double"]],
    [cfg.bio as unknown as Record<string, unknown>, "surface", SURFACE_VALUES],
    [cfg.buttons as unknown as Record<string, unknown>, "transform", TRANSFORM_VALUES],
    [cfg.tabs as unknown as Record<string, unknown>, "transform", TRANSFORM_VALUES],
    [cfg.cards as unknown as Record<string, unknown>, "surface", SURFACE_VALUES],
    [cfg.cards as unknown as Record<string, unknown>, "tagStyle", ["chip", "patch", "tilted"]],
    [cfg.cards as unknown as Record<string, unknown>, "divider", ["stars", "dotted", "double", "hazard", "none"]],
    [cfg.cards as unknown as Record<string, unknown>, "tapePosition", ["left", "center", "right"]],
    [cfg.cards as unknown as Record<string, unknown>, "tapeStyle", ["strip", "duct", "pin"]],
    [cfg.cards as unknown as Record<string, unknown>, "polaroidTone", ["cream", "aged", "black", "spirit"]],
    [cfg.cards as unknown as Record<string, unknown>, "imageFilter", FILTER_VALUES],
    [cfg.cards as unknown as Record<string, unknown>, "nameTransform", TRANSFORM_VALUES],
    [cfg.atmosphere as unknown as Record<string, unknown>, "effect", ["none", "snow", "sparkles", "embers", "petals", "rain", "fireflies", "dust"]],
    [cfg.atmosphere as unknown as Record<string, unknown>, "density", ["sparse", "medium", "heavy"]],
    [cfg.atmosphere as unknown as Record<string, unknown>, "speed", ["slow", "normal", "fast"]],
    [cfg.atmosphere as unknown as Record<string, unknown>, "drift", ["straight", "gentle", "windy"]],
  ];
  const defaults = DEFAULT_CONFIG as unknown as Record<string, Record<string, unknown>>;
  for (const [obj, key, allowed] of enumFields) {
    if (typeof obj[key] !== "string" || !allowed.includes(obj[key])) {
      const section = Object.keys(defaults).find(
        (s) => (cfg as unknown as Record<string, unknown>)[s] === obj,
      );
      obj[key] = section ? defaults[section]?.[key] : allowed[0];
    }
  }
  // Free-text fields: single-purpose caps, no control characters.
  cfg.name = cfg.name.replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 120);
  cfg.credit = cfg.credit.replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 300);
  cfg.customCss = cfg.customCss.slice(0, 50_000);
  // Fonts must be Janitor-loaded families from the picker list.
  const fontFields: Array<[Record<string, unknown>, string]> = [
    [cfg.page as unknown as Record<string, unknown>, "font"],
    [cfg.username as unknown as Record<string, unknown>, "font"],
    [cfg.stats as unknown as Record<string, unknown>, "font"],
    [cfg.bio as unknown as Record<string, unknown>, "font"],
    [cfg.bio as unknown as Record<string, unknown>, "dropCapFont"],
    [cfg.buttons as unknown as Record<string, unknown>, "font"],
    [cfg.tabs as unknown as Record<string, unknown>, "font"],
    [cfg.cards as unknown as Record<string, unknown>, "nameFont"],
    [cfg.cards as unknown as Record<string, unknown>, "creatorFont"],
  ];
  for (const [obj, key] of fontFields) {
    const v = obj[key];
    if (typeof v !== "string" || !FONTS.some((f) => f.value === v)) {
      obj[key] = fontValue("Inter");
    }
  }
  // Designs saved before follow relabel existed have a buttons object with
  // no label fields; they keep Janitor's original wording rather than
  // inheriting the Library default's label.
  if (isRecord(raw) && isRecord(raw.buttons)) {
    if (!("followLabel" in raw.buttons)) cfg.buttons.followLabel = "";
    if (!("followingLabel" in raw.buttons)) cfg.buttons.followingLabel = "";
  }
  // Designs saved before text effects / hover options existed: derive
  // them from the controls they had (gradient name = gold foil, glowing
  // solid name = neon, hover lift toggle = tilt).
  if (isRecord(raw) && isRecord(raw.username) && !("effect" in raw.username)) {
    cfg.username.effect =
      cfg.username.colorMode === "gradient"
        ? "foil"
        : cfg.username.glowBlur > 0
          ? "neon"
          : "none";
  }
  if (isRecord(raw) && isRecord(raw.cards) && !("hover" in raw.cards)) {
    cfg.cards.hover = cfg.cards.hoverLift ? "tilt" : "none";
  }
  // Book covers need a spine wide enough to read as a spine, a title
  // large enough to read as cover type, and a blurb small enough to sit
  // under it. Designs saved with the earlier, thinner treatment are
  // lifted to those floors on load (the sliders enforce the same bounds
  // while book style is selected).
  if (cfg.cards.style === "book") {
    cfg.cards.spineWidth = Math.min(44, Math.max(22, cfg.cards.spineWidth));
    cfg.cards.nameSize = Math.max(22, cfg.cards.nameSize);
    cfg.cards.descSize = Math.min(13, cfg.cards.descSize);
    cfg.cards.bookFlip = Math.min(130, Math.max(0, cfg.cards.bookFlip));
  }
  // Open-to-read behavior (designs saved before it existed inherit the
  // open-spread default through the merge above).
  if (!["spread", "flip", "lift"].includes(cfg.cards.bookOpenMode)) {
    cfg.cards.bookOpenMode = "spread";
  }
  // Card designs and hover movements from the known lists only, so a
  // hand-edited or future design payload degrades to standard/lift
  // instead of emitting an unstyled card.
  const CARD_STYLES = ["standard", "book", "polaroid", "trading", "tarot", "playing", "ticketstub", "postcard", "vinyl", "cassette", "phone", "wanted", "badge", "plaque", "stainedglass", "potion", "scroll", "coffin", "keyhole", "recipe"];
  if (!CARD_STYLES.includes(cfg.cards.style)) cfg.cards.style = "standard";
  const CARD_HOVERS = ["lift", "tilt", "glow", "flip", "open", "slide", "unfold", "swing", "spin", "peel", "zoom", "shake", "float", "pulse", "shine", "curtain", "drawer", "none"];
  if (!CARD_HOVERS.includes(cfg.cards.hover)) cfg.cards.hover = "lift";
  cfg.cards.bookOpenHeight = Math.min(420, Math.max(180, cfg.cards.bookOpenHeight));
  cfg.cards.bookWidth = Math.min(330, Math.max(205, cfg.cards.bookWidth));
  // Cursor keywords from the built-in list only; a custom image
  // URL is kept only as a plain https URL with no characters that
  // could break out of the url("...") it is emitted into.
  const CURSORS = ["auto", "default", "pointer", "crosshair", "text", "move", "wait", "help", "not-allowed", "grab", "grabbing", "zoom-in", "cell", "copy", "alias", "progress", "vertical-text"];
  if (!CURSORS.includes(cfg.cursor.page)) cfg.cursor.page = "auto";
  if (!CURSORS.includes(cfg.cursor.interactive)) cfg.cursor.interactive = "pointer";
  cfg.cursor.customUrl = /^https:\/\/[^\s"'()<>\\*~]+$/.test(cfg.cursor.customUrl.trim())
    ? cfg.cursor.customUrl.trim().slice(0, 500)
    : "";
  cfg.cursor.hotspotX = Math.min(64, Math.max(0, Math.round(cfg.cursor.hotspotX)));
  cfg.cursor.hotspotY = Math.min(64, Math.max(0, Math.round(cfg.cursor.hotspotY)));
  cfg.atmosphere.opacity = Math.min(100, Math.max(10, Math.round(cfg.atmosphere.opacity)));
  // Designs saved before box text color existed: box ink was the
  // page text color, so keep exactly that.
  if (isRecord(raw) && isRecord(raw.box) && !("textColor" in raw.box)) {
    cfg.box.textColor = cfg.page.textColor;
  }
  cfg.buttons.followLabel = cleanFollowLabel(cfg.buttons.followLabel);
  cfg.buttons.followingLabel = cleanFollowLabel(cfg.buttons.followingLabel);
  return cfg;
}

// Configs already through sanitizeConfig, so buildRules/exportCss/
// previewCss/animationCss don't re-sanitize the same object on every
// nested call. Identity-keyed: a mutated copy is a new object and
// sanitizes again.
const SANITIZED = new WeakSet<object>();
function ensureSanitized(c: ProfileConfig): ProfileConfig {
  if (SANITIZED.has(c)) return c;
  const clean = sanitizeConfig(c);
  SANITIZED.add(clean);
  return clean;
}

/** Longest bio the editor keeps. The bio is real About Me text now, not
 *  just mock filler, so it gets far more room than the other preview
 *  fields; the ~70,000-character About Me ceiling (bio + style) is
 *  checked separately at export. */
export const BIO_MAX_LENGTH = 10_000;

/** True while the bio is still a seeded sample (current or the earlier
 *  mock wording), i.e. not yet replaced with the person's real text. */
export function isSeededBio(bio: string): boolean {
  const t = bio.trim();
  return (
    t === DEFAULT_PREVIEW.bio.trim() ||
    // Earlier seeded wordings (pre-Markdown-link example).
    t ===
      "Replace this sample with your real bio text. It is saved in this browser, shown in the preview, and included when you copy bio + style — so updating the theme never has to eat it.\n\nLinks look like this: a link in your bio." ||
    t ===
      "This is your about-me bio. The panel around it is .pp-uc-about-me — restyle the panel here; the words themselves come from your Janitor profile.\n\nLinks look like this: a link in your bio." ||
    t ===
      "This is your about-me bio. The panel around it is .pp-uc-about-me — restyle the panel here; the words themselves come from your Janitor profile.\n\nLinks look like this: [a link in your bio](https://example.com)."
  );
}

export function sanitizePreview(raw: unknown): PreviewContent {
  if (!isRecord(raw)) return { ...DEFAULT_PREVIEW };
  const pick = (k: keyof PreviewContent) =>
    typeof raw[k] === "string"
      ? (raw[k] as string).slice(0, k === "bio" ? BIO_MAX_LENGTH : 2000)
      : DEFAULT_PREVIEW[k];
  // The avatar URL is loaded as an <img> in the preview, so an imported
  // bundle must not turn it into a tracking pixel or worse: plain https
  // image URLs (and inline data images) only.
  const avatarUrl = pick("avatarUrl").trim();
  return {
    username: pick("username"),
    bio: pick("bio"),
    followers: pick("followers"),
    following: pick("following"),
    memberSince: pick("memberSince"),
    avatarUrl:
      /^https:\/\/[^\s"'<>]+$/.test(avatarUrl) ||
      /^data:image\/(png|jpe?g|gif|webp);base64,[a-zA-Z0-9+/=]+$/.test(avatarUrl)
        ? avatarUrl
        : "",
    characterCount: pick("characterCount"),
  };
}

/** Apply a partial preset override onto a fresh copy of the defaults. */
function preset(name: string, over: unknown): ProfileConfig {
  const cfg = sanitizeConfig(over);
  cfg.name = name;
  cfg.credit = "";
  cfg.customCss = "";
  return cfg;
}

export interface Preset {
  name: string;
  // One browsing category per preset (the preset browser's dropdown and
  // grouped list). Categories are for finding a look, not part of the
  // exported theme.
  category: string;
  blurb: string;
  config: ProfileConfig;
}

// Browsing order for the preset list: the signature library first, then
// the big mood families, plain starting points last.
export const PRESET_CATEGORIES = [
  "Library & books",
  "Dark & horror",
  "Paper & craft",
  "Retro & messengers",
  "Neon & night",
  "Nature & seasons",
  "Light & minimal",
] as const;

export const PRESETS: Preset[] = [
  {
    name: "Library",
    category: "Library & books",
    blurb: "Archival dark-romance library: bot cards as aged leather books — banded oxblood spines, cream page blocks, ribbon bookmarks, gilt frames, catalog-label tags, varied dark leathers leaning on wooden shelves; hover pulls a book out and swings its cover right-to-left off the spine, revealing a full-card description page beneath, spine and page block still visible around it. Parchment bio, dust motes drifting in the light. Follow reads “Join the library”.",
    // depth: false on purpose: Library is the heaviest preset, and a
    // second dust layer pushed its export to 68,820 chars — too close
    // to Janitor's ~70k About Me cap once a bio is pasted with it.
    // Single-layer dust keeps real bio headroom; users can re-enable
    // Two-layer depth in Atmosphere if they want it.
    config: preset("Library", { atmosphere: { effect: "dust", color: "#e8dcc4", color2: "#c9a35c", density: "sparse", speed: "slow", opacity: 45, drift: "gentle", twinkle: true, depth: false } }),
  },
  {
    name: "Library Parchment",
    category: "Library & books",
    blurb: "The same books — spines, page blocks, bookmarks, gilt frames — on a wood shelf in a light parchment room: cream page, ink text, crimson and gold foil. Follow reads “Join the library”.",
    config: preset("Library Parchment", {
      page: { bgType: "pattern", bg1: "#f4ecd8", bg2: "#ecdfc2", bg3: "#e2d0a8", pattern: "wood", patternColor: "#a98a56", patternOpacity: 22, textColor: "#2c221e", linkColor: "#7a2021", font: fontValue("Cardo"), selectionBg: "#7a2021", selectionText: "#f4ecd8", scrollbarThumb: "#c59b27", scrollbarTrack: "#ecdfc2" },
      header: { bg1: "#5c3a21", bg2: "#3f2716", textColor: "#f4ecd8", logoColor: "#f4ecd8", logoSubColor: "#d9b45c", borderColor: "#c59b27", searchBg: "#f4ecd8", searchText: "#2c221e", createBg: "#7a2021", createText: "#f4ecd8", chrome: "wood" },
      box: { ambient: "none", bg1: "#faf3df", bg2: "#f1e5c8", borderColor: "#c59b27", radius: 10, shadowOpacity: 35 },
      avatar: { shape: "rounded", borderColor: "#7a2021", borderStyle: "double", glowColor: "#c59b27", glowBlur: 14 },
      username: { font: fontValue("Cinzel Decorative"), size: 40, grad1: "#7a2021", grad2: "#9a3b2e", grad3: "#c59b27" },
      stats: { color: "#5c4632", numberColor: "#2c221e", memberColor: "#7a6248" },
      bio: { bg: "#fffaf0", textColor: "#2c221e", borderColor: "#c59b27", linkColor: "#7a2021" },
      buttons: { followBg1: "#7a2021", followBg2: "#521416", textColor: "#f4ecd8", borderColor: "#c59b27", followLabel: "Join the library", followingLabel: "Member", optionsBg: "#f4ecd8", optionsText: "#2c221e", optionsBorder: "#c59b27" },
      tabs: { bg: "#e9dcbc", textColor: "#5c4632", selectedBg: "#7a2021", selectedText: "#f4ecd8", indicatorColor: "#c59b27" },
      controls: { inputBg: "#fffaf0", inputText: "#2c221e", inputBorder: "#c9a86a", filterBg: "#e9dcbc", filterText: "#2c221e", totalBg: "#244736", totalText: "#f4ecd8" },
      cards: { style: "book", bg1: "#5e1a1e", bg2: "#3d1013", borderColor: "#2c0b0e", nameColor: "#f4ecd8", creatorColor: "#d9b45c", descColor: "#e8dcc4", tagBg: "#2c221e", tagText: "#e8dcc4", tagBorder: "#c59b27", limitlessBg: "#7a2021", ribbonBg: "#244736", ribbonText: "#f4ecd8", tokenColor: "#cbb894", spineColor: "#7a2021", giltColor: "#c59b27", varyCovers: true, shelf: true, shelfBg: "#6e4525", shelfEdge: "#4a2c15" },
      footer: { bg: "#5c3a21", textColor: "#e8dcc4", borderColor: "#c59b27" },
    }),
  },
  {
    name: "Vintermyr Winter",
    category: "Nature & seasons",
    blurb: "A snow-dark manor in winter: falling snow over slate, frost-capped glass profile panel with a snow line along its top, ice-blue neon name, parchment letter bio with a ruled label frame, frosted round-window bot cards. Follow reads “Enter Vintermyr”.",
    config: preset("Vintermyr Winter", {
      page: { bgType: "pattern", bg1: "#0d1622", bg2: "#162636", bg3: "#081019", pattern: "snow", patternColor: "#d7e9f7", patternOpacity: 90, textColor: "#dce8f2", linkColor: "#9fc6e8", font: fontValue("Cardo"), selectionBg: "#9fc6e8", selectionText: "#0d141c", scrollbarThumb: "#5f84a8", scrollbarTrack: "#0a121a" },
      header: { bg1: "#101c2a", bg2: "#0a141f", textColor: "#dce8f2", logoColor: "#eef5fb", logoSubColor: "#7d99b5", borderColor: "#9fc6e8", searchBg: "#081019", searchText: "#dce8f2", createBg: "#274b66", createText: "#eef5fb", chrome: "frost" },
      box: { surface: "frost", ambient: "none", bg1: "#182a3d", bg2: "#0e1a29", borderColor: "#9fc6e8", radius: 16, shadowOpacity: 60 },
      avatar: { shape: "arch", size: 128, borderColor: "#cfe3f5", borderStyle: "double", borderWidth: 3, glowColor: "#9fc6e8", glowBlur: 24 },
      username: { font: fontValue("Cinzel"), size: 44, grad1: "#ffffff", grad2: "#a9cbe8", grad3: "#5f84a8", animate: true, bottomRule: true, ruleColor: "#35506b" },
      stats: { color: "#9db4c8", numberColor: "#eef5fb", memberColor: "#7d99b5" },
      bio: { surface: "label", dropCap: true, dropCapColor: "#274b66", dropCapFont: fontValue("Cinzel"), bg: "#ece1c9", textColor: "#26303a", borderColor: "#7d99b5", linkColor: "#274b66" },
      buttons: { followBg1: "#31597a", followBg2: "#1c354c", textColor: "#eef5fb", borderColor: "#9fc6e8", followLabel: "Enter Vintermyr", followingLabel: "In residence", optionsBg: "#101a24", optionsText: "#dce8f2", optionsBorder: "#35506b" },
      tabs: { bg: "#101a24", textColor: "#9db4c8", selectedBg: "#274b66", selectedText: "#eef5fb", indicatorColor: "#9fc6e8", spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#090f16", inputText: "#dce8f2", inputBorder: "#2a3d4f", filterBg: "#101a24", filterText: "#dce8f2", totalBg: "#274b66", totalText: "#eef5fb" },
      cards: { style: "standard", surface: "frost", bg1: "#1a2c40", bg2: "#0f1d2d", borderColor: "#9fc6e8", radius: 16, nameFont: fontValue("Cinzel"), nameColor: "#eef5fb", nameSize: 22, creatorColor: "#9db4c8", descColor: "#c3d5e6", tagBg: "#0a141f", tagText: "#b9cddd", tagBorder: "#35506b", tagRadius: 999, limitlessBg: "#7d1a2a", ribbonBg: "#274b66", ribbonText: "#eef5fb", tokenColor: "#7d99b5", shelf: false, hover: "shine" },
      atmosphere: { effect: "snow", color: "#eef6ff", color2: "#b8d4f0", density: "medium", speed: "normal", opacity: 80, drift: "gentle", twinkle: false, depth: true },
      neon: { color: "#9fc6e8", intensity: 38, username: false, headings: true, cards: false },
      footer: { bg: "#0a121a", textColor: "#7d99b5", borderColor: "#2a3d4f" },
    }),
  },
  {
    name: "Janitor Dark",
    category: "Light & minimal",
    blurb: "Close to Janitor's own dark purple, as a neutral starting point to nudge from. Follow keeps Janitor's wording.",
    config: preset("Janitor Dark", {
      page: { bgType: "solid", bg1: "#17141f", bg2: "#17141f", bg3: "#17141f", textColor: "#ece9f5", linkColor: "#a78bfa", font: fontValue("Inter"), selectionBg: "#6d28d9", selectionText: "#ffffff", scrollbarThumb: "#6d28d9", scrollbarTrack: "#14111d" },
      header: { bg1: "#1e1a2b", bg2: "#1e1a2b", textColor: "#ece9f5", logoColor: "#ffffff", logoSubColor: "#a78bfa", borderColor: "#322b47", searchBg: "#14111d", searchText: "#ece9f5", createBg: "#6d28d9", createText: "#ffffff" },
      box: { ambient: "none", surface: "solid", bg1: "#211c30", bg2: "#1b1728", borderColor: "#3a3157", radius: 16 },
      avatar: { shape: "circle", borderColor: "#6d28d9", borderStyle: "solid", glowColor: "#6d28d9", glowBlur: 0 },
      username: { font: fontValue("Inter"), colorMode: "solid", color: "#ffffff", size: 30, bottomRule: false },
      stats: { font: fontValue("Inter"), color: "#b6aed1", numberColor: "#ffffff", memberColor: "#8f86ad" },
      bio: { dropCap: false, surface: "solid", bg: "#1b1728", bgOpacity: 100, textColor: "#e3def2", borderColor: "#322b47", font: fontValue("Inter"), size: 16, linkColor: "#a78bfa", radius: 12 },
      buttons: { followBg1: "#7c3aed", followBg2: "#5b21b6", textColor: "#ffffff", borderColor: "#7c3aed", font: fontValue("Inter"), transform: "none", spacing: 0, followLabel: "", followingLabel: "", optionsBg: "#211c30", optionsText: "#ece9f5", optionsBorder: "#3a3157", radius: 999 },
      tabs: { bg: "#1e1a2b", textColor: "#b6aed1", selectedBg: "#6d28d9", selectedText: "#ffffff", indicatorColor: "#a78bfa", font: fontValue("Inter"), radius: 999, spacing: 0, transform: "none" },
      controls: { inputBg: "#14111d", inputText: "#ece9f5", inputBorder: "#322b47", filterBg: "#211c30", filterText: "#ece9f5", totalBg: "#6d28d9", totalText: "#ffffff", radius: 10 },
      cards: { style: "standard", bg1: "#26203a", bg2: "#1d1830", borderColor: "#3a3157", radius: 14, nameFont: fontValue("Inter"), nameColor: "#ffffff", creatorColor: "#a78bfa", descColor: "#c9c2e0", tagBg: "#17141f", tagText: "#b6aed1", tagBorder: "#322b47", tagRadius: 999, limitlessBg: "#b91c1c", limitlessText: "#ffffff", ribbonBg: "#6d28d9", ribbonText: "#ffffff", tokenColor: "#8f86ad", shelf: false, imageRadius: 10, hover: "shine" },
      footer: { bg: "#14111d", textColor: "#8f86ad", borderColor: "#322b47" },
    }),
  },
  {
    name: "Retro Desktop",
    category: "Retro & messengers",
    blurb: "A Y2K desktop, expanded: teal CRT-scanline wallpaper, navy title-bar header, bevelled grey windows with PROFILE and README.TXT title bars and window glyphs, folder/file bot cards with title bars, file-path creators and disk token lines, taskbar footer with a Start button, blinking block cursor after your name. Follow reads “Add to desktop”; block/report stay plainly visible.",
    config: preset("Retro Desktop", {
      page: { bgType: "pattern", bg1: "#0a7a7a", bg2: "#075f5f", bg3: "#044242", pattern: "crt", patternColor: "#000000", patternOpacity: 50, textColor: "#ffffff", linkColor: "#ffff99", font: fontValue("VT323"), selectionBg: "#000080", selectionText: "#ffffff", scrollbarThumb: "#c0c0c0", scrollbarTrack: "#075757" },
      header: { bg1: "#000080", bg2: "#1084d0", angle: 90, textColor: "#ffffff", logoColor: "#ffffff", logoSubColor: "#c0c0c0", borderColor: "#c0c0c0", searchBg: "#ffffff", searchText: "#000000", createBg: "#c0c0c0", createText: "#000000", chrome: "window" },
      box: { ambient: "cursor", surface: "window", bg1: "#c6c3bd", bg2: "#b8b4ac", borderColor: "#000080", borderWidth: 2, radius: 0, shadowOpacity: 45, shadowBlur: 0, shadowY: 6, textColor: "#111111" },
      avatar: { shape: "square", size: 108, borderColor: "#000080", borderStyle: "solid", borderWidth: 2, glowBlur: 0 },
      username: { font: fontValue("VT323"), colorMode: "solid", color: "#000080", size: 46, bottomRule: false },
      stats: { font: fontValue("VT323"), size: 19, color: "#222222", numberColor: "#000080", memberColor: "#444444" },
      bio: { dropCap: false, surface: "window", bg: "#ffffff", textColor: "#111111", borderColor: "#000080", radius: 0, font: fontValue("VT323"), size: 20, linkColor: "#0000cc" },
      buttons: { followBg1: "#d8d4cc", followBg2: "#c0c0c0", textColor: "#000000", borderColor: "#ffffff", borderWidth: 2, radius: 0, font: fontValue("VT323"), size: 20, transform: "uppercase", followLabel: "Add to desktop", followingLabel: "On desktop", optionsBg: "#c0c0c0", optionsText: "#000000", optionsBorder: "#ffffff" },
      tabs: { bg: "#c0c0c0", textColor: "#000000", selectedBg: "#000080", selectedText: "#ffffff", indicatorColor: "#000080", radius: 0, font: fontValue("VT323"), size: 20, spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#ffffff", inputText: "#000000", inputBorder: "#808080", filterBg: "#c0c0c0", filterText: "#000000", totalBg: "#000080", totalText: "#ffffff", radius: 0 },
      cards: { style: "standard", surface: "window", bg1: "#c6c3bd", bg2: "#b0aca4", borderColor: "#000080", borderWidth: 2, radius: 0, shadowBlur: 0, shadowY: 5, nameFont: fontValue("VT323"), nameColor: "#ffffff", nameSize: 22, creatorColor: "#333333", creatorFont: fontValue("VT323"), descColor: "#1c1c1c", descSize: 16, tagBg: "#e8e4dc", tagText: "#000000", tagBorder: "#808080", tagRadius: 0, limitlessBg: "#800000", limitlessText: "#ffffff", ribbonBg: "#000080", ribbonText: "#ffffff", tokenColor: "#444444", shelf: false, imageRadius: 0, hover: "slide" },
      cursor: { page: "default", interactive: "pointer", customUrl: "", hotspotX: 0, hotspotY: 0 },
      footer: { bg: "#c0c0c0", textColor: "#111111", borderColor: "#dfdfdf" },
    }),
  },
  {
    name: "Pastel Scrapbook",
    category: "Paper & craft",
    blurb: "Cutecore scrapbook page: pink gingham, cream paper panels with washi-tape corners and stitched frames, taped and slightly rotated bot cards with white photo mats, big script name, petals drifting down. Follow reads “Be my friend”.",
    config: preset("Pastel Scrapbook", {
      page: { bgType: "pattern", bg1: "#f9e9f0", bg2: "#f4dbe7", bg3: "#eecfde", pattern: "gingham", patternColor: "#e56b9f", patternOpacity: 42, textColor: "#4a2440", linkColor: "#b03060", font: fontValue("Pangolin"), selectionBg: "#e56b9f", selectionText: "#ffffff", scrollbarThumb: "#e8a7bf", scrollbarTrack: "#f7e8ee" },
      header: { bg1: "#fff5f8", bg2: "#ffe3ee", textColor: "#4a2440", logoColor: "#b03060", logoSubColor: "#c97b9d", borderColor: "#e8a7bf", searchBg: "#ffffff", searchText: "#4a2440", createBg: "#e56b9f", createText: "#ffffff" },
      box: { ambient: "none", surface: "scrapbook", bg1: "#f4efe6", bg2: "#f4efe6", borderColor: "#2c2623", borderWidth: 2, radius: 18, shadowColor: "#2c2623", shadowOpacity: 100, shadowBlur: 0, shadowY: 6 },
      avatar: { shape: "circle", size: 124, borderColor: "#e56b9f", borderStyle: "dashed", borderWidth: 3, glowColor: "#f2b8cf", glowBlur: 16 },
      username: { font: fontValue("Pacifico"), colorMode: "solid", color: "#b03060", size: 46, weight: 400, bottomRule: false },
      stats: { font: fontValue("Pangolin"), color: "#7a4a66", numberColor: "#b03060", memberColor: "#8a5570" },
      bio: { dropCap: false, surface: "scrapbook", bg: "#f4efe6", textColor: "#2c2623", borderColor: "#2c2623", borderWidth: 2, radius: 14, font: fontValue("Pangolin"), size: 16, linkColor: "#b03060" },
      buttons: { followBg1: "#e56b9f", followBg2: "#c23a74", textColor: "#ffffff", borderColor: "#ffffff", borderWidth: 2, radius: 999, font: fontValue("Pangolin"), transform: "none", spacing: 0, followLabel: "Be my friend", followingLabel: "Friends", optionsBg: "#fff5f8", optionsText: "#b03060", optionsBorder: "#e8a7bf" },
      tabs: { bg: "#ffe3ee", textColor: "#7a4a66", selectedBg: "#c23a74", selectedText: "#ffffff", indicatorColor: "#b03060", radius: 999, font: fontValue("Pangolin"), spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#4a2440", inputBorder: "#e8a7bf", filterBg: "#ffe3ee", filterText: "#7a4a66", totalBg: "#e56b9f", totalText: "#ffffff", radius: 999 },
      cards: { hover: "peel", style: "standard", surface: "scrapbook", tape: true, tapeColor: "#f2a7c3", tapeAngle: -5, tapePosition: "center", bg1: "#fbf6ea", bg2: "#fbf6ea", borderColor: "#2c2623", borderWidth: 2, radius: 14, shadowColor: "#2c2623", shadowOpacity: 100, shadowBlur: 0, shadowY: 6, nameFont: fontValue("Pangolin"), nameColor: "#b03060", nameSize: 22, creatorColor: "#b03060", descColor: "#6b4259", tagBg: "#ffe3ee", tagText: "#7a4a66", tagBorder: "#e56b9f", tagRadius: 999, limitlessBg: "#b03060", limitlessText: "#ffffff", ribbonBg: "#c23a74", ribbonText: "#ffffff", tokenColor: "#8a5570", shelf: false, imageRadius: 10 },
      atmosphere: { effect: "petals", color: "#f2b8cf", color2: "#e56b9f", density: "sparse", speed: "slow", opacity: 55, drift: "gentle", twinkle: false, depth: true },
      footer: { bg: "#fff5f8", textColor: "#8a5570", borderColor: "#e8a7bf" },
    }),
  },
  {
    name: "Case File",
    category: "Paper & craft",
    blurb: "A manila case folder on a dark desk: tabbed folder profile panel and bio in typewriter ink, red margin rules, bot cards as WANTED posters — torn parchment, double-ruled frames, REWARD token lines — that rattle on hover. Follow reads “Open file”.",
    config: preset("Case File", {
      page: { bgType: "pattern", bg1: "#171310", bg2: "#211a13", bg3: "#0f0c09", pattern: "wood", patternColor: "#000000", patternOpacity: 40, textColor: "#e8dcc4", linkColor: "#e05252", font: fontValue("Special Elite"), selectionBg: "#8c2323", selectionText: "#f2e3d5", scrollbarThumb: "#a98a56", scrollbarTrack: "#0f0c09" },
      header: { bg1: "#1e1811", bg2: "#14100b", textColor: "#e8dcc4", logoColor: "#e8dcc4", logoSubColor: "#e05252", borderColor: "#6b5636", searchBg: "#0f0c09", searchText: "#e8dcc4", createBg: "#8c2323", createText: "#f2e3d5", chrome: "wood" },
      box: { ambient: "none", surface: "folder", bg1: "#dcc49c", bg2: "#cdb184", borderColor: "#8a6d42", radius: 4, shadowOpacity: 65, textColor: "#33291c" },
      avatar: { shape: "square", size: 116, borderColor: "#fdfaf0", borderStyle: "solid", borderWidth: 5, glowBlur: 0, imageFilter: "sepia" },
      username: { font: fontValue("Special Elite"), colorMode: "solid", color: "#33291c", size: 38, transform: "uppercase", spacing: 20, effect: "engraved", bottomRule: true, ruleColor: "#8c2323" },
      stats: { font: fontValue("Courier Prime"), color: "#5e4a2a", numberColor: "#33291c", memberColor: "#5e4a2a" },
      bio: { dropCap: false, surface: "folder", bg: "#e9dcbc", textColor: "#33291c", borderColor: "#8a6d42", radius: 3, font: fontValue("Courier Prime"), size: 16, linkColor: "#8c2323" },
      buttons: { followBg1: "#8c2323", followBg2: "#5e1414", textColor: "#f2e3d5", borderColor: "#33291c", radius: 2, font: fontValue("Courier Prime"), transform: "uppercase", followLabel: "Open file", followingLabel: "File open", optionsBg: "#e9dcbc", optionsText: "#33291c", optionsBorder: "#8a6d42" },
      tabs: { bg: "#2a2118", textColor: "#c4b294", selectedBg: "#8c2323", selectedText: "#f2e3d5", indicatorColor: "#e05252", radius: 2, font: fontValue("Courier Prime"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0f0c09", inputText: "#e8dcc4", inputBorder: "#6b5636", filterBg: "#2a2118", filterText: "#e8dcc4", totalBg: "#8c2323", totalText: "#f2e3d5", radius: 2 },
      cards: { style: "wanted", surface: "folder", imageFilter: "sepia", bg1: "#e2cda4", bg2: "#d3ba8a", borderColor: "#8a6d42", radius: 3, nameFont: fontValue("Special Elite"), nameColor: "#f2e3d5", nameSize: 19, nameTransform: "uppercase", creatorColor: "#5e4a2a", creatorFont: fontValue("Courier Prime"), descColor: "#40331f", tagBg: "#e9dcbc", tagText: "#8c2323", tagBorder: "#8c2323", tagRadius: 2, limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#5e4a2a", ribbonText: "#f2e3d5", tokenColor: "#6e5636", shelf: false, imageRadius: 2, hover: "shake", divider: "hazard" },
      cursor: { page: "default", interactive: "pointer", customUrl: "", hotspotX: 0, hotspotY: 0 },
      footer: { bg: "#14100b", textColor: "#9a8663", borderColor: "#6b5636" },
    }),
  },
  {
    name: "Rocker",
    category: "Neon & night",
    blurb: "A gig poster wall: red sunburst rays, black poster panels with red bands and halftone dots, huge blackletter name in red neon, bot cards as show posters with red title bands and stitched patch tags, embers rising. Follow reads “Join the band”.",
    config: preset("Rocker", {
      page: { bgType: "pattern", bg1: "#141010", bg2: "#1e1214", bg3: "#0a0707", pattern: "rays", patternColor: "#8c2323", patternOpacity: 26, textColor: "#e6dfd5", linkColor: "#e05252", font: fontValue("DM Sans"), selectionBg: "#8c2323", selectionText: "#ffdf91", scrollbarThumb: "#c1272d", scrollbarTrack: "#0c0a0a" },
      header: { bg1: "#100d0d", bg2: "#0c0a0a", textColor: "#e6dfd5", logoColor: "#ffdf91", logoSubColor: "#e05252", borderColor: "#c1272d", searchBg: "#0c0a0a", searchText: "#e6dfd5", createBg: "#8c2323", createText: "#ffdf91", chrome: "neon" },
      box: { ambient: "pulse", surface: "poster", bg1: "#171212", bg2: "#100c0c", borderColor: "#c1272d", radius: 3, shadowColor: "#000000", shadowOpacity: 70 },
      avatar: { shape: "square", size: 124, borderColor: "#c1272d", borderStyle: "solid", borderWidth: 3, glowColor: "#c1272d", glowBlur: 20 },
      username: { font: fontValue("Pirata One"), size: 52, colorMode: "solid", color: "#ffdf91", transform: "uppercase", spacing: 20, effect: "neon", glowColor: "#c1272d", glowBlur: 18, bottomRule: true, ruleColor: "#8c2323", ruleStyle: "double" },
      stats: { font: fontValue("DM Sans"), color: "#c4b8a8", numberColor: "#ffdf91", memberColor: "#9a8a76" },
      bio: { dropCap: false, surface: "poster", bg: "#1a1414", textColor: "#e6dfd5", borderColor: "#8c2323", radius: 3, font: fontValue("DM Sans"), size: 16, linkColor: "#ffdf91" },
      buttons: { followBg1: "#a12727", followBg2: "#6e1414", textColor: "#ffdf91", borderColor: "#ffdf91", font: fontValue("Graduate"), transform: "uppercase", spacing: 20, followLabel: "Join the band", followingLabel: "In the band", optionsBg: "#141212", optionsText: "#e6dfd5", optionsBorder: "#8c2323", radius: 4 },
      tabs: { bg: "#100d0d", textColor: "#c4b8a8", selectedBg: "#8c2323", selectedText: "#ffdf91", indicatorColor: "#ffdf91", radius: 4, font: fontValue("Graduate"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0c0a0a", inputText: "#e6dfd5", inputBorder: "#8c2323", filterBg: "#141212", filterText: "#e6dfd5", totalBg: "#8c2323", totalText: "#ffdf91", radius: 4 },
      cards: { style: "standard", surface: "poster", tagStyle: "patch", hover: "glow", imageFilter: "contrast", bg1: "#171212", bg2: "#100c0c", borderColor: "#c1272d", borderWidth: 2, radius: 3, nameFont: fontValue("Pirata One"), nameColor: "#ffdf91", nameSize: 24, creatorColor: "#e05252", creatorFont: fontValue("DM Sans"), descColor: "#d8cfc4", tagBg: "#1f1a1a", tagText: "#e6dfd5", tagBorder: "#c1272d", limitlessBg: "#8c2323", limitlessText: "#ffdf91", ribbonBg: "#8c2323", ribbonText: "#ffdf91", tokenColor: "#9a8a76", shelf: false, imageRadius: 2 },
      atmosphere: { effect: "embers", color: "#ffb84d", color2: "#c1272d", density: "sparse", speed: "normal", opacity: 60, drift: "gentle", twinkle: true, depth: true },
      neon: { color: "#c1272d", intensity: 55, username: true, headings: true, cards: true },
      cursor: { page: "default", interactive: "crosshair", customUrl: "", hotspotX: 0, hotspotY: 0 },
      footer: { bg: "#0c0a0a", textColor: "#9a8a76", borderColor: "#8c2323" },
    }),
  },
  {
    name: "Haunted Victorian",
    category: "Dark & horror",
    blurb: "A haunted manor wall: damask wallpaper, heavy brass double frames with corner rosettes, oval portrait avatar, blood-red blackletter name by candlelight, arched portrait bot cards, dust motes in the candlelight. Follow reads “Enter the manor”.",
    config: preset("Haunted Victorian", {
      page: { bgType: "pattern", bg1: "#1c1218", bg2: "#281a22", bg3: "#110a0f", pattern: "damask", patternColor: "#7a6347", patternOpacity: 34, textColor: "#e8dcc8", linkColor: "#d96a6a", font: fontValue("Cardo"), selectionBg: "#6e1423", selectionText: "#f3e5cf", scrollbarThumb: "#7a6347", scrollbarTrack: "#120c10" },
      header: { bg1: "#21161d", bg2: "#150e13", textColor: "#e8dcc8", logoColor: "#e8dcc8", logoSubColor: "#b08d57", borderColor: "#7a6347", searchBg: "#120c10", searchText: "#e8dcc8", createBg: "#6e1423", createText: "#f3e5cf", chrome: "wood" },
      box: { ambient: "flicker", surface: "manor", bg1: "#241820", bg2: "#170f15", borderColor: "#a8845a", borderWidth: 4, radius: 6, shadowOpacity: 65 },
      avatar: { shape: "oval", size: 128, borderColor: "#b08d57", borderStyle: "double", borderWidth: 4, glowColor: "#6e1423", glowBlur: 20 },
      username: { font: fontValue("Grenze Gotisch"), size: 50, colorMode: "solid", color: "#d96a6a", italic: true, spacing: 10, effect: "neon", hoverEffect: "chromatic", glowColor: "#6e1423", glowBlur: 12, bottomRule: true, ruleColor: "#7a6347", ruleStyle: "double" },
      stats: { font: fontValue("Cardo"), color: "#cbb894", numberColor: "#e8dcc8", memberColor: "#a68a64" },
      bio: { dropCap: true, dropCapColor: "#c94f4f", dropCapFont: fontValue("Grenze Gotisch"), surface: "manor", bg: "#261a21", textColor: "#e8dcc8", borderColor: "#a8845a", borderWidth: 4, radius: 6, font: fontValue("Cardo"), size: 17, linkColor: "#d96a6a" },
      buttons: { followBg1: "#7d1a2a", followBg2: "#4d0d18", textColor: "#f3e5cf", borderColor: "#7a6347", font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, followLabel: "Enter the manor", followingLabel: "In residence", optionsBg: "#1e151b", optionsText: "#e8dcc8", optionsBorder: "#7a6347", radius: 4 },
      tabs: { bg: "#1e151b", textColor: "#cbb894", selectedBg: "#6e1423", selectedText: "#f3e5cf", indicatorColor: "#b08d57", radius: 4, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#120c10", inputText: "#e8dcc8", inputBorder: "#7a6347", filterBg: "#1e151b", filterText: "#e8dcc8", totalBg: "#6e1423", totalText: "#f3e5cf", radius: 4 },
      cards: { hover: "curtain", style: "standard", surface: "manor", imageFilter: "grayscale", bg1: "#251a21", bg2: "#170f15", borderColor: "#a8845a", borderWidth: 3, radius: 6, nameFont: fontValue("Grenze Gotisch"), nameColor: "#e07a7a", nameSize: 24, creatorColor: "#c9a86a", creatorFont: fontValue("Cardo"), descColor: "#d8c8a8", tagBg: "#120c10", tagText: "#cbb894", tagBorder: "#7a6347", limitlessBg: "#6e1423", limitlessText: "#f3e5cf", ribbonBg: "#6e1423", ribbonText: "#f3e5cf", tokenColor: "#a68a64", shelf: false, imageRadius: 4 },
      atmosphere: { effect: "dust", color: "#d8c8a8", color2: "#b08d57", density: "sparse", speed: "slow", opacity: 40, drift: "gentle", twinkle: true, depth: true },
      footer: { bg: "#120c10", textColor: "#a68a64", borderColor: "#7a6347" },
    }),
  },
  {
    name: "Graveyard",
    category: "Dark & horror",
    blurb: "A moonlit graveyard in fog: headstone profile panel and coffin-shaped bot cards with a cross over each portrait, swinging gently from the top on hover, fireflies over the fog. Follow reads “Rest a while”.",
    config: preset("Graveyard", {
      page: { bgType: "pattern", bg1: "#12181a", bg2: "#1c2620", bg3: "#0b1011", pattern: "fog", patternColor: "#aebba9", patternOpacity: 30, textColor: "#dfe6da", linkColor: "#a8c8a0", font: fontValue("Cardo"), selectionBg: "#2e4a3a", selectionText: "#e8eee4", scrollbarThumb: "#9fb4a8", scrollbarTrack: "#0e1314" },
      header: { bg1: "#171e20", bg2: "#101617", textColor: "#dfe6da", logoColor: "#e8eee4", logoSubColor: "#8fa393", borderColor: "#3d4a42", searchBg: "#0e1314", searchText: "#dfe6da", createBg: "#2e4a3a", createText: "#e8eee4" },
      box: { ambient: "flicker", surface: "tombstone", bg1: "#28322f", bg2: "#171e1c", borderColor: "#b7c8bc", radius: 28, shadowOpacity: 60 },
      avatar: { shape: "arch", size: 124, borderColor: "#b7c8bc", borderStyle: "solid", borderWidth: 2, glowColor: "#9fb4a8", glowBlur: 18 },
      username: { font: fontValue("Cinzel"), size: 40, colorMode: "solid", color: "#eef3ea", transform: "uppercase", spacing: 30, effect: "engraved", hoverEffect: "chromatic", glowColor: "#000000", glowBlur: 2, bottomRule: true, ruleColor: "#4a5a50", ruleStyle: "single" },
      stats: { font: fontValue("Cardo"), color: "#aebba9", numberColor: "#e8eee4", memberColor: "#8fa393" },
      bio: { dropCap: false, surface: "tombstone", bg: "#222c28", textColor: "#e2eadc", borderColor: "#b7c8bc", radius: 28, font: fontValue("Cardo"), size: 16, linkColor: "#a8c8a0" },
      buttons: { followBg1: "#2e4a3a", followBg2: "#1c2f24", textColor: "#e8eee4", borderColor: "#9fb4a8", font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, followLabel: "Rest a while", followingLabel: "At rest", optionsBg: "#171e20", optionsText: "#dfe6da", optionsBorder: "#3d4a42", radius: 999 },
      tabs: { bg: "#171e20", textColor: "#aebba9", selectedBg: "#2e4a3a", selectedText: "#e8eee4", indicatorColor: "#9fb4a8", radius: 999, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0e1314", inputText: "#dfe6da", inputBorder: "#3d4a42", filterBg: "#171e20", filterText: "#dfe6da", totalBg: "#2e4a3a", totalText: "#e8eee4", radius: 999 },
      cards: { style: "coffin", surface: "tombstone", imageFilter: "moody", bg1: "#2e3a38", bg2: "#1a2220", borderColor: "#b7c8bc", borderWidth: 2, radius: 28, nameFont: fontValue("Cinzel"), nameColor: "#eef3ea", nameSize: 21, creatorColor: "#a8bba9", creatorFont: fontValue("Cardo"), descColor: "#ccd8c6", tagBg: "#141a1c", tagText: "#c4cfc0", tagBorder: "#4a5a50", limitlessBg: "#5e1a1e", limitlessText: "#f3e5cf", ribbonBg: "#2e4a3a", ribbonText: "#e8eee4", tokenColor: "#a8bba9", shelf: false, imageRadius: 10, hover: "swing" },
      atmosphere: { effect: "fireflies", color: "#cfe8a8", color2: "#8fae6a", density: "sparse", speed: "slow", opacity: 70, drift: "gentle", twinkle: true, depth: true },
      footer: { bg: "#101617", textColor: "#8fa393", borderColor: "#3d4a42" },
    }),
  },
  {
    name: "Dive Bar Jukebox",
    category: "Neon & night",
    blurb: "A dive-bar jukebox: checkerboard dance floor, arched profile panel and bot cards ringed in pink and teal neon tubes with chrome bands, script name in amber neon, glossy coin-slot follow button, embers rising. Follow reads “Drop a coin”.",
    config: preset("Dive Bar Jukebox", {
      page: { bgType: "pattern", bg1: "#1a0a12", bg2: "#2a101c", bg3: "#0d0509", pattern: "checker", patternColor: "#ff5da2", patternOpacity: 16, textColor: "#f2e3d5", linkColor: "#ffb84d", font: fontValue("DM Sans"), selectionBg: "#ff5da2", selectionText: "#160a10", scrollbarThumb: "#ffb84d", scrollbarTrack: "#0d060a" },
      header: { bg1: "#220f19", bg2: "#14080f", textColor: "#f2e3d5", logoColor: "#ffb84d", logoSubColor: "#ff5da2", borderColor: "#ff5da2", searchBg: "#0d060a", searchText: "#f2e3d5", createBg: "#0f5e63", createText: "#d9f6f2", chrome: "neon" },
      box: { ambient: "pulse", surface: "jukebox", bg1: "#2a1220", bg2: "#180a12", borderColor: "#ff5da2", radius: 16, shadowOpacity: 65 },
      avatar: { shape: "circle", size: 126, borderColor: "#ffb84d", borderStyle: "double", borderWidth: 4, glowColor: "#ff5da2", glowBlur: 26 },
      username: { font: fontValue("Lobster"), size: 52, colorMode: "solid", color: "#ffb84d", effect: "neon", glowColor: "#ff2e88", glowBlur: 20, bottomRule: true, ruleColor: "#0f5e63", ruleStyle: "double" },
      stats: { font: fontValue("DM Sans"), color: "#d8b8c4", numberColor: "#ffb84d", memberColor: "#a87f92" },
      bio: { dropCap: false, surface: "framed", bg: "#220f19", textColor: "#f2e3d5", borderColor: "#ff8fb8", radius: 12, font: fontValue("DM Sans"), size: 16, linkColor: "#ffb84d" },
      buttons: { followBg1: "#ff5da2", followBg2: "#b81e63", textColor: "#ffffff", borderColor: "#ffd7e8", radius: 999, font: fontValue("Graduate"), transform: "uppercase", spacing: 20, gloss: true, followLabel: "Drop a coin", followingLabel: "Now playing", optionsBg: "#1e0f16", optionsText: "#f2e3d5", optionsBorder: "#8c2b4a" },
      tabs: { bg: "#1e0f16", textColor: "#d8b8c4", selectedBg: "#0f5e63", selectedText: "#d9f6f2", indicatorColor: "#ffb84d", radius: 999, font: fontValue("Graduate"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0d060a", inputText: "#f2e3d5", inputBorder: "#8c2b4a", filterBg: "#1e0f16", filterText: "#f2e3d5", totalBg: "#b81e63", totalText: "#ffffff", radius: 999 },
      cards: { style: "standard", surface: "jukebox", hover: "pulse", bg1: "#2a1220", bg2: "#180a12", borderColor: "#ff5da2", radius: 14, nameFont: fontValue("Lobster"), nameColor: "#ffb84d", nameSize: 26, creatorColor: "#ff8fb8", creatorFont: fontValue("DM Sans"), descColor: "#ecd8cc", tagBg: "#0d060a", tagText: "#d9f6f2", tagBorder: "#0f5e63", tagRadius: 999, limitlessBg: "#b81e63", limitlessText: "#ffffff", ribbonBg: "#0f5e63", ribbonText: "#d9f6f2", tokenColor: "#c49aae", shelf: false, imageRadius: 10 },
      atmosphere: { effect: "embers", color: "#ffb84d", color2: "#ff5a2a", density: "sparse", speed: "slow", opacity: 55, drift: "gentle", twinkle: true, depth: true },
      neon: { color: "#ff2e88", intensity: 68, username: true, headings: true, cards: true },
      footer: { bg: "#12080e", textColor: "#a87f92", borderColor: "#8c2b4a" },
    }),
  },
  {
    name: "Apothecary",
    category: "Dark & horror",
    blurb: "An apothecary shelf: dark wood, parchment bottle-label bio and bot cards as corked potion bottles with bubbling liquid, bobbing on hover, sage capsule tags, amber foil name. Follow reads “Take a remedy”.",
    config: preset("Apothecary", {
      page: { bgType: "pattern", bg1: "#261b11", bg2: "#332416", bg3: "#170e07", pattern: "wood", patternColor: "#000000", patternOpacity: 38, textColor: "#ece0c8", linkColor: "#d9a441", font: fontValue("Cardo"), selectionBg: "#5a6b48", selectionText: "#f0ecd8", scrollbarThumb: "#d9a441", scrollbarTrack: "#180f08" },
      header: { bg1: "#332416", bg2: "#1e1409", textColor: "#ece0c8", logoColor: "#ece0c8", logoSubColor: "#a9b18a", borderColor: "#8a6d42", searchBg: "#180f08", searchText: "#ece0c8", createBg: "#5a6b48", createText: "#f0ecd8", chrome: "wood" },
      box: { ambient: "none", surface: "vignette", bg1: "#31241a", bg2: "#241a12", borderColor: "#6b5636", radius: 10, shadowOpacity: 55 },
      avatar: { shape: "arch", size: 124, borderColor: "#a9b18a", borderStyle: "solid", borderWidth: 2, glowColor: "#d9a441", glowBlur: 16 },
      username: { font: fontValue("Cinzel"), size: 40, colorMode: "gradient", effect: "foil", grad1: "#f0dcb2", grad2: "#d9a441", grad3: "#8a6428", bottomRule: true, ruleColor: "#6b5636", ruleStyle: "single" },
      stats: { font: fontValue("Cardo"), color: "#c4b294", numberColor: "#ece0c8", memberColor: "#b09a72" },
      bio: { dropCap: true, dropCapColor: "#5a6b48", dropCapFont: fontValue("Cinzel Decorative"), surface: "label", bg: "#f2e7cb", textColor: "#2e2114", borderColor: "#8a6d42", radius: 6, font: fontValue("Cardo"), size: 17, linkColor: "#7a4a12" },
      buttons: { followBg1: "#6b7d52", followBg2: "#455233", textColor: "#f0ecd8", borderColor: "#d9a441", radius: 999, font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, followLabel: "Take a remedy", followingLabel: "Prescribed", optionsBg: "#2e2115", optionsText: "#ece0c8", optionsBorder: "#6b5636" },
      tabs: { bg: "#2e2115", textColor: "#c4b294", selectedBg: "#5a6b48", selectedText: "#f0ecd8", indicatorColor: "#d9a441", radius: 999, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#180f08", inputText: "#ece0c8", inputBorder: "#6b5636", filterBg: "#2e2115", filterText: "#ece0c8", totalBg: "#8a6428", totalText: "#f7ecd2", radius: 999 },
      cards: { style: "potion", surface: "label", divider: "dotted", bg1: "#f2e7cb", bg2: "#e7d7b4", borderColor: "#8a6d42", radius: 8, nameFont: fontValue("Cinzel"), nameColor: "#2e2114", nameSize: 21, creatorColor: "#5a6b48", creatorFont: fontValue("Cardo"), descColor: "#4a3826", tagBg: "#e7d7b4", tagText: "#455233", tagBorder: "#5a6b48", tagRadius: 999, limitlessBg: "#7a2021", limitlessText: "#f3e5cf", ribbonBg: "#8a6428", ribbonText: "#f7ecd2", tokenColor: "#6e5636", shelf: false, imageRadius: 8, hover: "float" },
      footer: { bg: "#1e1409", textColor: "#9a8663", borderColor: "#6b5636" },
    }),
  },
  {
    name: "Found Footage",
    category: "Retro & messengers",
    blurb: "A VHS tape: static speckle, heavy scanlines and a tracking-noise band on every panel and card, red/blue chromatic fringing, blinking REC by your name, play-glyph bot titles and SP token lines. Follow reads “Press play”.",
    config: preset("Found Footage", {
      page: { bgType: "pattern", bg1: "#14161a", bg2: "#1c1f24", bg3: "#0b0d10", pattern: "static", patternColor: "#8fa3c4", patternOpacity: 34, textColor: "#d8e6d0", linkColor: "#ff6b6b", font: fontValue("Courier Prime"), selectionBg: "#8c2323", selectionText: "#f2e3d5", scrollbarThumb: "#e05252", scrollbarTrack: "#0c0e11" },
      header: { bg1: "#171a1f", bg2: "#101216", textColor: "#d8e6d0", logoColor: "#d8e6d0", logoSubColor: "#e05252", borderColor: "#3d4654", searchBg: "#0c0e11", searchText: "#d8e6d0", createBg: "#8c2323", createText: "#f2e3d5" },
      box: { ambient: "blink", surface: "vhs", bg1: "#191c21", bg2: "#111318", borderColor: "#5a6a82", radius: 2, shadowOpacity: 65 },
      avatar: { shape: "square", borderColor: "#4a5568", borderStyle: "solid", glowColor: "#3355ff", glowBlur: 10, imageFilter: "moody" },
      username: { font: fontValue("Special Elite"), size: 38, colorMode: "solid", color: "#e4f0da", transform: "uppercase", spacing: 20, effect: "neon", hoverEffect: "chromatic", glowColor: "#3355ff", glowBlur: 8, bottomRule: true, ruleColor: "#8c2323", ruleStyle: "single" },
      stats: { font: fontValue("Courier Prime"), color: "#a9b8a4", numberColor: "#d8e6d0", memberColor: "#7d8a78" },
      bio: { dropCap: false, surface: "vhs", bg: "#14161a", textColor: "#cfe0c4", borderColor: "#5a6a82", radius: 2, font: fontValue("Courier Prime"), size: 16, linkColor: "#ff6b6b" },
      buttons: { followBg1: "#2a2f38", followBg2: "#171a1f", textColor: "#d8e6d0", borderColor: "#e05252", radius: 0, font: fontValue("Courier Prime"), transform: "uppercase", spacing: 20, followLabel: "Press play", followingLabel: "Recording", optionsBg: "#171a1f", optionsText: "#d8e6d0", optionsBorder: "#4a5568" },
      tabs: { bg: "#171a1f", textColor: "#a9b8a4", selectedBg: "#8c2323", selectedText: "#f2e3d5", indicatorColor: "#e05252", radius: 0, font: fontValue("Courier Prime"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0c0e11", inputText: "#d8e6d0", inputBorder: "#3d4654", filterBg: "#171a1f", filterText: "#d8e6d0", totalBg: "#8c2323", totalText: "#f2e3d5", radius: 0 },
      cards: { style: "standard", surface: "vhs", divider: "hazard", imageFilter: "moody", bg1: "#1a1d23", bg2: "#111318", borderColor: "#5a6a82", radius: 2, nameFont: fontValue("Special Elite"), nameColor: "#e4f0da", nameSize: 21, nameTransform: "uppercase", creatorColor: "#8fa3c4", creatorFont: fontValue("Courier Prime"), descColor: "#bccbb2", tagBg: "#0c0e11", tagText: "#a9b8a4", tagBorder: "#3d4654", tagRadius: 0, limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#8c2323", ribbonText: "#f2e3d5", tokenColor: "#93a58c", shelf: false, imageRadius: 0, hover: "shake" },
      cursor: { page: "default", interactive: "crosshair", customUrl: "", hotspotX: 0, hotspotY: 0 },
      footer: { bg: "#101216", textColor: "#7d8a78", borderColor: "#3d4654" },
    }),
  },
  {
    name: "Rainy Noir",
    category: "Neon & night",
    blurb: "Rainy noir: fine rain over asphalt slate, wet-sheen panels with one soft amber streetlight pool in the corner — no blind stripes — grayscale widescreen card art that colors on hover, italic serif name in streetlight glow. Follow reads “Walk with me”.",
    config: preset("Rainy Noir", {
      page: { bgType: "pattern", bg1: "#181d24", bg2: "#232c38", bg3: "#10141a", pattern: "rain", patternColor: "#aeb9c6", patternOpacity: 20, textColor: "#e2e6ea", linkColor: "#f0b35c", font: fontValue("DM Serif Text"), selectionBg: "#f0b35c", selectionText: "#1a1e24", scrollbarThumb: "#8fa0b3", scrollbarTrack: "#12161c" },
      header: { bg1: "#1e242e", bg2: "#141a21", textColor: "#e2e6ea", logoColor: "#f0d9ae", logoSubColor: "#8fa0b3", borderColor: "#3d4a5c", searchBg: "#12161c", searchText: "#e2e6ea", createBg: "#8a6428", createText: "#f7ecd2" },
      box: { ambient: "none", surface: "noir", bg1: "#26303e", bg2: "#171e27", borderColor: "#8fa0b3", radius: 8, shadowOpacity: 60 },
      avatar: { shape: "rounded", borderColor: "#f0b35c", borderStyle: "solid", glowColor: "#f0b35c", glowBlur: 18, imageFilter: "grayscale" },
      username: { font: fontValue("DM Serif Text"), size: 46, colorMode: "solid", color: "#f0d9ae", italic: true, effect: "neon", glowColor: "#f0b35c", glowBlur: 14, bottomRule: true, ruleColor: "#3d4a5c", ruleStyle: "single" },
      stats: { font: fontValue("DM Sans"), color: "#aeb9c6", numberColor: "#e2e6ea", memberColor: "#9db0c4" },
      bio: { dropCap: true, dropCapColor: "#f0b35c", dropCapFont: fontValue("DM Serif Text"), surface: "noir", bg: "#232b36", textColor: "#e8ecf0", borderColor: "#8fa0b3", radius: 8, font: fontValue("DM Serif Text"), size: 17, linkColor: "#f0b35c" },
      buttons: { followBg1: "#3d4a5c", followBg2: "#232b36", textColor: "#f0d9ae", borderColor: "#f0b35c", radius: 4, font: fontValue("DM Sans"), transform: "uppercase", spacing: 20, followLabel: "Walk with me", followingLabel: "In step", optionsBg: "#1e242e", optionsText: "#e2e6ea", optionsBorder: "#3d4a5c" },
      tabs: { bg: "#1e242e", textColor: "#aeb9c6", selectedBg: "#3d4a5c", selectedText: "#f0d9ae", indicatorColor: "#f0b35c", radius: 4, font: fontValue("DM Sans"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#12161c", inputText: "#e2e6ea", inputBorder: "#3d4a5c", filterBg: "#1e242e", filterText: "#e2e6ea", totalBg: "#8a6428", totalText: "#f7ecd2", radius: 4 },
      cards: { style: "standard", surface: "noir", tagStyle: "tilted", imageFilter: "grayscale", imageHoverColor: true, bg1: "#26303e", bg2: "#171e27", borderColor: "#5a6a7e", radius: 6, nameFont: fontValue("DM Serif Text"), nameColor: "#f0d9ae", nameSize: 23, creatorColor: "#9db0c4", creatorFont: fontValue("DM Sans"), descColor: "#ccd6e2", tagBg: "#141a21", tagText: "#d8e0ea", tagBorder: "#f0b35c", limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#8a6428", ribbonText: "#f7ecd2", tokenColor: "#93a5ba", shelf: false, imageRadius: 4, hover: "slide" },
      atmosphere: { effect: "rain", color: "#aeb9c6", color2: "#7d99b5", density: "sparse", speed: "fast", opacity: 55, drift: "straight", twinkle: false, depth: true },
      neon: { color: "#f0b35c", intensity: 34, username: true, headings: false, cards: false },
      cursor: { page: "default", interactive: "crosshair", customUrl: "", hotspotX: 0, hotspotY: 0 },
      footer: { bg: "#141a21", textColor: "#8494a8", borderColor: "#3d4a5c" },
    }),
  },
  {
    name: "Haunted Circus",
    category: "Dark & horror",
    blurb: "A haunted big top: crimson tent-canvas stripes, marquee bulbs along the header, cream ticket-stub profile panel and bio, bot cards as perforated ticket stubs with barcodes and ADMIT ONE token lines, corner peeling on hover. Follow reads “Step right up”.",
    config: preset("Haunted Circus", {
      page: { bgType: "pattern", bg1: "#2c1428", bg2: "#3a1a30", bg3: "#1c0d1a", pattern: "tent", patternColor: "#8c1f2e", patternOpacity: 62, textColor: "#f2e3cf", linkColor: "#ffb84d", font: fontValue("Cardo"), selectionBg: "#8c1f2e", selectionText: "#f7ecd2", scrollbarThumb: "#c9a35c", scrollbarTrack: "#180b16" },
      header: { bg1: "#2c1428", bg2: "#1c0d1a", textColor: "#f2e3cf", logoColor: "#f7ecd2", logoSubColor: "#c9a35c", borderColor: "#c9a35c", searchBg: "#180b16", searchText: "#f2e3cf", createBg: "#8c1f2e", createText: "#f7ecd2", chrome: "marquee" },
      box: { ambient: "flicker", surface: "ticket", bg1: "#f4e8cc", bg2: "#ecd9ae", borderColor: "#8c1f2e", radius: 6, shadowOpacity: 65, textColor: "#33202a" },
      avatar: { shape: "circle", size: 124, borderColor: "#8c1f2e", borderStyle: "double", borderWidth: 4, glowColor: "#c9a35c", glowBlur: 18 },
      username: { font: fontValue("Cinzel Decorative"), size: 42, colorMode: "solid", color: "#8c1f2e", effect: "none", bottomRule: true, ruleColor: "#c9a35c", ruleStyle: "double" },
      stats: { font: fontValue("Cardo"), color: "#6e4a3a", numberColor: "#8c1f2e", memberColor: "#7a5a48" },
      bio: { dropCap: true, dropCapColor: "#8c1f2e", dropCapFont: fontValue("Cinzel Decorative"), surface: "ticket", bg: "#f7ecd2", textColor: "#33202a", borderColor: "#8c1f2e", radius: 6, font: fontValue("Cardo"), size: 17, linkColor: "#8c1f2e" },
      buttons: { followBg1: "#a1273a", followBg2: "#64121f", textColor: "#f7ecd2", borderColor: "#c9a35c", radius: 4, font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, gloss: true, followLabel: "Step right up", followingLabel: "In the ring", optionsBg: "#f4e8cc", optionsText: "#8c1f2e", optionsBorder: "#8c1f2e" },
      tabs: { bg: "#2c1428", textColor: "#e0cdb8", selectedBg: "#8c1f2e", selectedText: "#f7ecd2", indicatorColor: "#c9a35c", radius: 4, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#180b16", inputText: "#f2e3cf", inputBorder: "#7a2b3a", filterBg: "#2c1428", filterText: "#f2e3cf", totalBg: "#8c1f2e", totalText: "#f7ecd2", radius: 4 },
      cards: { style: "ticketstub", surface: "ticket", tagStyle: "patch", hover: "peel", bg1: "#f4e8cc", bg2: "#ecd9ae", borderColor: "#8c1f2e", radius: 4, nameFont: fontValue("Cinzel"), nameColor: "#8c1f2e", nameSize: 21, creatorColor: "#7a5a2a", creatorFont: fontValue("Cardo"), descColor: "#4a3226", tagBg: "#f7ecd2", tagText: "#8c1f2e", tagBorder: "#c9a35c", limitlessBg: "#8c1f2e", limitlessText: "#f7ecd2", ribbonBg: "#8c1f2e", ribbonText: "#f7ecd2", tokenColor: "#7a5a48", shelf: false, imageRadius: 4 },
      footer: { bg: "#1c0d1a", textColor: "#c9a86a", borderColor: "#7a2b3a" },
    }),
  },
  {
    name: "Greenhouse Horror",
    category: "Dark & horror",
    blurb: "A haunted greenhouse: glass-pane grid over forest green, arched mullioned profile panel and bio, bot cards as arched doors with brass keyholes that swing open on hover, dried-rose accents, fireflies among the panes. Follow reads “Enter the greenhouse”.",
    config: preset("Greenhouse Horror", {
      page: { bgType: "pattern", bg1: "#14241a", bg2: "#1e3324", bg3: "#0c1710", pattern: "panes", patternColor: "#3d5a44", patternOpacity: 70, textColor: "#e8e4d4", linkColor: "#d9a0a8", font: fontValue("Cardo"), selectionBg: "#5a6b48", selectionText: "#f0ecd8", scrollbarThumb: "#a9b18a", scrollbarTrack: "#0d1711" },
      header: { bg1: "#18281e", bg2: "#101c14", textColor: "#e8e4d4", logoColor: "#e8e4d4", logoSubColor: "#a9b18a", borderColor: "#3d5a44", searchBg: "#0d1711", searchText: "#e8e4d4", createBg: "#5a6b48", createText: "#f0ecd8" },
      box: { ambient: "none", surface: "greenhouse", bg1: "#203828", bg2: "#14241a", borderColor: "#b8c49a", radius: 12, shadowOpacity: 60 },
      avatar: { shape: "arch", size: 128, borderColor: "#d9a0a8", borderStyle: "solid", borderWidth: 2, glowColor: "#a9b18a", glowBlur: 18, imageFilter: "sepia" },
      username: { font: fontValue("Cinzel"), size: 40, colorMode: "solid", color: "#f0ecd8", effect: "engraved", bottomRule: true, ruleColor: "#5a7a5e", ruleStyle: "single" },
      stats: { font: fontValue("Cardo"), color: "#b8c0a4", numberColor: "#e8e4d4", memberColor: "#8fa07e" },
      bio: { dropCap: true, dropCapColor: "#d9a0a8", dropCapFont: fontValue("Cinzel"), surface: "greenhouse", bg: "#243c2c", textColor: "#ece8d8", borderColor: "#b8c49a", radius: 12, font: fontValue("Cardo"), size: 17, linkColor: "#d9a0a8" },
      buttons: { followBg1: "#5a6b48", followBg2: "#35452a", textColor: "#f0ecd8", borderColor: "#d9a0a8", radius: 999, font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, followLabel: "Enter the greenhouse", followingLabel: "Rooted", optionsBg: "#18281e", optionsText: "#e8e4d4", optionsBorder: "#3d5a44" },
      tabs: { bg: "#18281e", textColor: "#b8c0a4", selectedBg: "#5a6b48", selectedText: "#f0ecd8", indicatorColor: "#d9a0a8", radius: 999, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0d1711", inputText: "#e8e4d4", inputBorder: "#3d5a44", filterBg: "#18281e", filterText: "#e8e4d4", totalBg: "#a85662", totalText: "#f7ecec", radius: 999 },
      cards: { style: "keyhole", surface: "greenhouse", imageFilter: "sepia", bg1: "#243c2c", bg2: "#16241b", borderColor: "#b8c49a", radius: 12, nameFont: fontValue("Cinzel"), nameColor: "#f0ecd8", nameSize: 21, creatorColor: "#d9a0a8", creatorFont: fontValue("Cardo"), descColor: "#d4dcc2", tagBg: "#0d1711", tagText: "#d8e0c0", tagBorder: "#5a7a5e", tagRadius: 999, limitlessBg: "#7a2021", limitlessText: "#f3e5cf", ribbonBg: "#5a6b48", ribbonText: "#f0ecd8", tokenColor: "#a9b18a", shelf: false, imageRadius: 10, hover: "open" },
      atmosphere: { effect: "fireflies", color: "#d8e8a0", color2: "#a9b18a", density: "sparse", speed: "slow", opacity: 65, drift: "gentle", twinkle: true, depth: true },
      footer: { bg: "#101c14", textColor: "#8fa07e", borderColor: "#3d5a44" },
    }),
  },
  {
    name: "Ashen Cathedral",
    category: "Dark & horror",
    blurb: "An ashen cathedral: stained-glass light pools on obsidian, tall arched panels, bot cards as stained-glass windows with lead came and colored panes, drapes parting on hover, engraved spaced name. Follow reads “Take a pew”.",
    config: preset("Ashen Cathedral", {
      page: { bgType: "pattern", bg1: "#121114", bg2: "#1c1a20", bg3: "#0a090b", pattern: "lightpools", patternColor: "#000000", patternOpacity: 50, textColor: "#e6e0d4", linkColor: "#d9b45c", font: fontValue("Cardo"), selectionBg: "#6e1423", selectionText: "#f3e5cf", scrollbarThumb: "#c9a35c", scrollbarTrack: "#0b0a0c" },
      header: { bg1: "#17151a", bg2: "#100e12", textColor: "#e6e0d4", logoColor: "#e6e0d4", logoSubColor: "#9a94a4", borderColor: "#6e5a7a", searchBg: "#0b0a0c", searchText: "#e6e0d4", createBg: "#6e1423", createText: "#f3e5cf", chrome: "wood" },
      box: { ambient: "flicker", surface: "stained", bg1: "#201d26", bg2: "#121114", borderColor: "#a49ab2", radius: 12, shadowOpacity: 65 },
      avatar: { shape: "arch", size: 128, borderColor: "#c9a35c", borderStyle: "double", borderWidth: 4, glowColor: "#6e1423", glowBlur: 20 },
      username: { font: fontValue("Cinzel"), size: 42, colorMode: "solid", color: "#f0eadc", transform: "uppercase", spacing: 30, effect: "engraved", bottomRule: true, ruleColor: "#8e2030", ruleStyle: "double" },
      stats: { font: fontValue("Cardo"), color: "#b4aebc", numberColor: "#e6e0d4", memberColor: "#8a8496" },
      bio: { dropCap: true, dropCapColor: "#c94f4f", dropCapFont: fontValue("Cinzel Decorative"), surface: "stained", bg: "#1c1a20", textColor: "#ece6da", borderColor: "#a49ab2", radius: 12, font: fontValue("Cardo"), size: 17, linkColor: "#d9b45c" },
      buttons: { followBg1: "#7d1a2a", followBg2: "#4d0d18", textColor: "#f3e5cf", borderColor: "#c9a35c", radius: 4, font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, followLabel: "Take a pew", followingLabel: "In the congregation", optionsBg: "#17151a", optionsText: "#e6e0d4", optionsBorder: "#4a4454" },
      tabs: { bg: "#17151a", textColor: "#b4aebc", selectedBg: "#6e1423", selectedText: "#f3e5cf", indicatorColor: "#c9a35c", radius: 4, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0b0a0c", inputText: "#e6e0d4", inputBorder: "#4a4454", filterBg: "#17151a", filterText: "#e6e0d4", totalBg: "#6e1423", totalText: "#f3e5cf", radius: 4 },
      cards: { style: "stainedglass", surface: "stained", divider: "double", bg1: "#24202c", bg2: "#141216", borderColor: "#a49ab2", radius: 12, nameFont: fontValue("Cinzel"), nameColor: "#f0eadc", nameSize: 20, nameTransform: "uppercase", creatorColor: "#d9b45c", creatorFont: fontValue("Cardo"), descColor: "#d4cce0", tagBg: "#0b0a0c", tagText: "#c4bcd2", tagBorder: "#5a5468", tagRadius: 2, limitlessBg: "#6e1423", limitlessText: "#f3e5cf", ribbonBg: "#6e1423", ribbonText: "#f3e5cf", tokenColor: "#a49ab2", shelf: false, imageRadius: 8, hover: "curtain" },
      footer: { bg: "#100e12", textColor: "#8a8496", borderColor: "#4a4454" },
    }),
  },
  {
    name: "Polaroid Album",
    category: "Paper & craft",
    blurb: "A polaroid album on cork: cream instant photos with thick chins, washi tape and varied tilts, ruled index-card bio, big handwritten name. Follow reads “Stick with me”.",
    config: preset("Polaroid Album", {
      page: { bgType: "pattern", bg1: "#e8d9bc", bg2: "#dcc49c", bg3: "#c9ab7c", pattern: "cork", patternColor: "#a98a56", patternOpacity: 42, textColor: "#2c2623", linkColor: "#b03060", font: fontValue("Caveat"), selectionBg: "#e8a7bf", selectionText: "#2c2623", scrollbarThumb: "#c9b48a", scrollbarTrack: "#e8ddc8" },
      header: { bg1: "#f4efe6", bg2: "#e8ddc8", textColor: "#2c2623", logoColor: "#b03060", logoSubColor: "#8a5570", borderColor: "#c9b48a", searchBg: "#ffffff", searchText: "#2c2623", createBg: "#e56b9f", createText: "#ffffff" },
      box: { ambient: "none", surface: "scrapbook", bg1: "#f7f3ea", bg2: "#f7f3ea", borderColor: "#2c2623", borderWidth: 2, radius: 6, shadowColor: "#2c2623", shadowOpacity: 100, shadowBlur: 0, shadowY: 6 },
      avatar: { shape: "rounded", borderColor: "#ffffff", borderStyle: "solid", borderWidth: 4, glowColor: "#e8a7bf", glowBlur: 12, imageFilter: "sepia" },
      username: { font: fontValue("Caveat"), size: 50, colorMode: "solid", color: "#b03060", effect: "none", bottomRule: false },
      stats: { font: fontValue("Caveat"), size: 19, color: "#6b4259", numberColor: "#b03060", memberColor: "#8a5570" },
      bio: { dropCap: false, surface: "ruled", bg: "#fdfaf0", textColor: "#2c2623", borderColor: "#a9c4de", borderWidth: 1, radius: 4, font: fontValue("Caveat"), size: 20, lineHeight: 140, linkColor: "#b03060" },
      buttons: { followBg1: "#e56b9f", followBg2: "#c23a74", textColor: "#ffffff", borderColor: "#ffffff", borderWidth: 2, radius: 4, font: fontValue("Caveat"), size: 20, transform: "none", spacing: 0, followLabel: "Stick with me", followingLabel: "Stuck", optionsBg: "#f4efe6", optionsText: "#b03060", optionsBorder: "#c9b48a" },
      tabs: { bg: "#f4efe6", textColor: "#6b4259", selectedBg: "#c23a74", selectedText: "#ffffff", indicatorColor: "#b03060", radius: 4, font: fontValue("Caveat"), size: 19, spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#2c2623", inputBorder: "#c9b48a", filterBg: "#f4efe6", filterText: "#6b4259", totalBg: "#c23a74", totalText: "#ffffff", radius: 4 },
      cards: { style: "polaroid", bg1: "#f7f3ea", bg2: "#f3ecdd", tape: true, tapeColor: "#e8a7bf", tapeAngle: -4, tapePosition: "center", hover: "tilt", imageHoverColor: true, nameFont: fontValue("Caveat"), nameColor: "#2c2623", nameSize: 24, creatorColor: "#7a4a66", creatorFont: fontValue("Caveat"), descColor: "#4a4038", descSize: 13, tagBg: "#f4efe6", tagText: "#6b4259", tagBorder: "#c9b48a", tagRadius: 2, limitlessBg: "#c23a74", limitlessText: "#ffffff", ribbonBg: "#c23a74", ribbonText: "#ffffff", tokenColor: "#8a7a68", shelf: false, imageRadius: 2 },
      footer: { bg: "#f4efe6", textColor: "#8a5570", borderColor: "#c9b48a" },
    }),
  },
  {
    name: "Evidence Polaroid",
    category: "Paper & craft",
    blurb: "An evidence board: aged instant photos pinned with red pushpins on dark cork, manila folder bio, typewriter captions. Follow reads “Pin it”.",
    config: preset("Evidence Polaroid", {
      page: { bgType: "pattern", bg1: "#1a140e", bg2: "#261c12", bg3: "#100c08", pattern: "cork", patternColor: "#8a6d42", patternOpacity: 52, textColor: "#e8dcc4", linkColor: "#e05252", font: fontValue("Courier Prime"), selectionBg: "#8c2323", selectionText: "#f2e3d5", scrollbarThumb: "#e6d7b4", scrollbarTrack: "#0f0c09" },
      header: { bg1: "#1e1811", bg2: "#14100b", textColor: "#e8dcc4", logoColor: "#e8dcc4", logoSubColor: "#e05252", borderColor: "#6b5636", searchBg: "#0f0c09", searchText: "#e8dcc4", createBg: "#8c2323", createText: "#f2e3d5" },
      box: { ambient: "none", surface: "framed", bg1: "#211a13", bg2: "#17130f", borderColor: "#6b5636", radius: 4, shadowOpacity: 65 },
      avatar: { shape: "square", borderColor: "#e6d7b4", borderStyle: "solid", borderWidth: 4, glowColor: "#8c2323", glowBlur: 12, imageFilter: "sepia" },
      username: { font: fontValue("Special Elite"), size: 38, colorMode: "solid", color: "#f0e4c8", transform: "uppercase", spacing: 20, effect: "engraved", bottomRule: true, ruleColor: "#8c2323", ruleStyle: "single" },
      stats: { font: fontValue("Courier Prime"), color: "#c4b294", numberColor: "#e8dcc4", memberColor: "#9a8663" },
      bio: { dropCap: false, surface: "folder", bg: "#e9dcbc", textColor: "#33291c", borderColor: "#8a6d42", radius: 3, font: fontValue("Courier Prime"), size: 16, lineHeight: 150, linkColor: "#8c2323" },
      buttons: { followBg1: "#8c2323", followBg2: "#5e1414", textColor: "#f2e3d5", borderColor: "#e6d7b4", radius: 2, font: fontValue("Courier Prime"), transform: "uppercase", spacing: 20, followLabel: "Pin it", followingLabel: "Pinned", optionsBg: "#1e1811", optionsText: "#e8dcc4", optionsBorder: "#6b5636" },
      tabs: { bg: "#1e1811", textColor: "#c4b294", selectedBg: "#8c2323", selectedText: "#f2e3d5", indicatorColor: "#e05252", radius: 2, font: fontValue("Courier Prime"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0f0c09", inputText: "#e8dcc4", inputBorder: "#6b5636", filterBg: "#1e1811", filterText: "#e8dcc4", totalBg: "#8c2323", totalText: "#f2e3d5", radius: 2 },
      cards: { style: "polaroid", polaroidTone: "aged", bg1: "#e6d7b4", bg2: "#dcc9a0", tape: true, tapeStyle: "pin", tapeColor: "#c1272d", tapePosition: "center", hover: "tilt", imageFilter: "sepia", nameFont: fontValue("Special Elite"), nameColor: "#33291c", nameSize: 20, creatorColor: "#6e5636", creatorFont: fontValue("Courier Prime"), descColor: "#33291c", descSize: 13, tagBg: "#e9dcbc", tagText: "#5e4a2a", tagBorder: "#b8a276", tagRadius: 2, limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#8c2323", ribbonText: "#f2e3d5", tokenColor: "#6e5636", shelf: false, imageRadius: 2 },
      footer: { bg: "#14100b", textColor: "#9a8663", borderColor: "#6b5636" },
    }),
  },
  {
    name: "Zine Polaroid",
    category: "Paper & craft",
    blurb: "A photocopied zine: halftone-dot black page, matte black instant photos under silver duct tape, white scrapbook bio, marker-scrawl name. Follow reads “Tape it up”.",
    config: preset("Zine Polaroid", {
      page: { bgType: "pattern", bg1: "#101010", bg2: "#1a1a1a", bg3: "#070707", pattern: "halftone", patternColor: "#4a464c", patternOpacity: 62, textColor: "#f2ede6", linkColor: "#ffdf91", font: fontValue("Special Elite"), selectionBg: "#f2ede6", selectionText: "#101010", scrollbarThumb: "#c0c0c8", scrollbarTrack: "#080808" },
      header: { bg1: "#141414", bg2: "#0c0c0c", textColor: "#f2ede6", logoColor: "#ffffff", logoSubColor: "#c0c0c8", borderColor: "#3a363a", searchBg: "#080808", searchText: "#f2ede6", createBg: "#f2ede6", createText: "#101010" },
      box: { ambient: "none", surface: "poster", bg1: "#161416", bg2: "#121012", borderColor: "#f2ede6", borderWidth: 2, radius: 2, shadowColor: "#000000", shadowOpacity: 100, shadowBlur: 0, shadowY: 6 },
      avatar: { shape: "square", borderColor: "#f2ede6", borderStyle: "solid", borderWidth: 3, glowBlur: 0, imageFilter: "contrast" },
      username: { font: fontValue("Rock Salt"), size: 34, colorMode: "solid", color: "#ffffff", effect: "none", bottomRule: false },
      stats: { font: fontValue("Special Elite"), color: "#c9c2b8", numberColor: "#ffffff", memberColor: "#9a948c" },
      bio: { dropCap: false, surface: "scrapbook", bg: "#f2ede6", textColor: "#161416", borderColor: "#161416", borderWidth: 2, radius: 2, font: fontValue("Special Elite"), size: 16, linkColor: "#8c2323" },
      buttons: { followBg1: "#f2ede6", followBg2: "#d8d2c8", textColor: "#101010", borderColor: "#101010", borderWidth: 2, radius: 0, font: fontValue("Special Elite"), transform: "uppercase", spacing: 10, followLabel: "Tape it up", followingLabel: "Taped", optionsBg: "#141414", optionsText: "#f2ede6", optionsBorder: "#3a363a" },
      tabs: { bg: "#141414", textColor: "#c9c2b8", selectedBg: "#f2ede6", selectedText: "#101010", indicatorColor: "#ffffff", radius: 0, font: fontValue("Special Elite"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#080808", inputText: "#f2ede6", inputBorder: "#3a363a", filterBg: "#141414", filterText: "#f2ede6", totalBg: "#f2ede6", totalText: "#101010", radius: 0 },
      cards: { style: "polaroid", polaroidTone: "black", bg1: "#161416", bg2: "#121012", tape: true, tapeStyle: "duct", tapeColor: "#c0c0c8", tapeAngle: -2, tapePosition: "center", hover: "tilt", imageFilter: "contrast", nameFont: fontValue("Rock Salt"), nameColor: "#f2ede6", nameSize: 19, creatorColor: "#b8b0a8", creatorFont: fontValue("Special Elite"), descColor: "#f2ede6", descSize: 13, tagBg: "#101010", tagText: "#f2ede6", tagBorder: "#c0c0c8", tagRadius: 0, limitlessBg: "#8c2323", limitlessText: "#ffffff", ribbonBg: "#f2ede6", ribbonText: "#101010", tokenColor: "#b8b0a8", shelf: false, imageRadius: 0 },
      footer: { bg: "#0c0c0c", textColor: "#9a948c", borderColor: "#3a363a" },
    }),
  },
  {
    name: "Seance Polaroid",
    category: "Dark & horror",
    blurb: "A seance: fog over slate, manor-framed profile panel, oval portrait, grayscale spirit photos with curled corners, parchment label bio, pale sparkles drifting. Follow reads “Call them back”.",
    config: preset("Seance Polaroid", {
      page: { bgType: "pattern", bg1: "#14181a", bg2: "#1e262a", bg3: "#0c0f11", pattern: "fog", patternColor: "#8fa393", patternOpacity: 30, textColor: "#dfe6da", linkColor: "#a8c8a0", font: fontValue("Cardo"), selectionBg: "#2e4a3a", selectionText: "#e8eee4", scrollbarThumb: "#9aa39c", scrollbarTrack: "#0d1012" },
      header: { bg1: "#171d20", bg2: "#101416", textColor: "#dfe6da", logoColor: "#e8eee4", logoSubColor: "#8fa393", borderColor: "#3d4a42", searchBg: "#0d1012", searchText: "#dfe6da", createBg: "#2e4a3a", createText: "#e8eee4" },
      box: { ambient: "flicker", surface: "manor", bg1: "#1c2428", bg2: "#12181a", borderColor: "#93a89c", borderWidth: 4, radius: 8, shadowOpacity: 65 },
      avatar: { shape: "oval", size: 126, borderColor: "#d8dbd4", borderStyle: "solid", borderWidth: 3, glowColor: "#a8c8a0", glowBlur: 18, imageFilter: "grayscale" },
      username: { font: fontValue("Cinzel"), size: 40, colorMode: "solid", color: "#eef3ea", transform: "uppercase", spacing: 30, effect: "engraved", hoverEffect: "chromatic", bottomRule: true, ruleColor: "#4a5a50", ruleStyle: "double" },
      stats: { font: fontValue("Cardo"), color: "#aebba9", numberColor: "#e8eee4", memberColor: "#8fa393" },
      bio: { dropCap: true, dropCapColor: "#55645a", dropCapFont: fontValue("Cinzel"), surface: "label", bg: "#dde0da", textColor: "#232a26", borderColor: "#7a8a80", radius: 6, font: fontValue("Cardo"), size: 17, linkColor: "#2e4a3a" },
      buttons: { followBg1: "#2e4a3a", followBg2: "#1c2f24", textColor: "#e8eee4", borderColor: "#a8c8a0", radius: 999, font: fontValue("Cinzel"), transform: "uppercase", spacing: 20, followLabel: "Call them back", followingLabel: "Present", optionsBg: "#171d20", optionsText: "#dfe6da", optionsBorder: "#3d4a42" },
      tabs: { bg: "#171d20", textColor: "#aebba9", selectedBg: "#2e4a3a", selectedText: "#e8eee4", indicatorColor: "#a8c8a0", radius: 999, font: fontValue("Cinzel"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0d1012", inputText: "#dfe6da", inputBorder: "#3d4a42", filterBg: "#171d20", filterText: "#dfe6da", totalBg: "#2e4a3a", totalText: "#e8eee4", radius: 999 },
      cards: { style: "polaroid", polaroidTone: "spirit", bg1: "#d8dbd4", bg2: "#c9cdc6", tape: false, hover: "tilt", imageFilter: "grayscale", imageHoverColor: true, nameFont: fontValue("Cinzel"), nameColor: "#232a26", nameSize: 20, creatorColor: "#46564a", creatorFont: fontValue("Cardo"), descColor: "#232a26", descSize: 13, tagBg: "#e4e6e2", tagText: "#3d4a42", tagBorder: "#9aa39c", tagRadius: 2, limitlessBg: "#5e1a1e", limitlessText: "#f3e5cf", ribbonBg: "#2e4a3a", ribbonText: "#e8eee4", tokenColor: "#55645a", shelf: false, imageRadius: 2 },
      atmosphere: { effect: "sparkles", color: "#eef3ea", color2: "#a8c8a0", density: "sparse", speed: "slow", opacity: 60, drift: "gentle", twinkle: true, depth: true },
      footer: { bg: "#101416", textColor: "#8fa393", borderColor: "#3d4a42" },
    }),
  },
  // ---- Cross-purposed from the Praesidium (character bio) editor,
  // 2026-12-27: its card-bio themes adapted as profile objects —
  // same palettes and type, rebuilt around the profile box, bio
  // panel, and bot cards instead of bio sections.
  {
    name: "Aged Parchment",
    category: "Paper & craft",
    blurb: "From the bio editor: torn parchment sheets on a dark desk — parchment profile panel and bio, bot cards as rolled scrolls with wooden rollers that unfold on hover, ink-brown Fraunces type, red-brown wax accents. Follow reads “Unroll the scroll”.",
    config: preset("Aged Parchment", {
      page: { bgType: "pattern", bg1: "#2a2118", bg2: "#3a2d1e", bg3: "#1c150e", pattern: "vignette", patternColor: "#000000", patternOpacity: 55, textColor: "#efe0bc", linkColor: "#e8c877", font: fontValue("Crimson Text"), selectionBg: "#8c3d26", selectionText: "#f7ecd2", scrollbarThumb: "#c9a35c", scrollbarTrack: "#1c150e" },
      header: { bg1: "#241a10", bg2: "#170f08", textColor: "#efe0bc", logoColor: "#efe0bc", logoSubColor: "#c9a35c", borderColor: "#8a5a2a", searchBg: "#170f08", searchText: "#efe0bc", createBg: "#8c3d26", createText: "#f7ecd2", chrome: "wood" },
      box: { ambient: "none", surface: "label", bg1: "#e6cf9e", bg2: "#dcc08e", borderColor: "#8a5a2a", radius: 6, shadowOpacity: 60, textColor: "#3a2a18" },
      avatar: { shape: "rounded", borderColor: "#8a5a2a", borderStyle: "double", borderWidth: 3, glowColor: "#c9a35c", glowBlur: 12, imageFilter: "sepia" },
      username: { font: fontValue("Fraunces"), size: 42, colorMode: "solid", color: "#4a3319", effect: "engraved", bottomRule: true, ruleColor: "#8a5a2a", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#5e4630", numberColor: "#3a2a18", memberColor: "#6b4a26" },
      bio: { dropCap: true, dropCapColor: "#8c3d26", dropCapFont: fontValue("Fraunces"), surface: "label", bg: "#ecd9ac", textColor: "#3a2a18", borderColor: "#8a5a2a", radius: 6, font: fontValue("Crimson Text"), size: 17, linkColor: "#7a3d1f" },
      buttons: { followBg1: "#8c3d26", followBg2: "#6e2c1c", textColor: "#f7ecd2", borderColor: "#c9a35c", radius: 4, font: fontValue("Fraunces"), transform: "uppercase", spacing: 10, followLabel: "Unroll the scroll", followingLabel: "Sealed", optionsBg: "#e6cf9e", optionsText: "#4a3319", optionsBorder: "#8a5a2a" },
      tabs: { bg: "#241a10", textColor: "#d8c49a", selectedBg: "#8c3d26", selectedText: "#f7ecd2", indicatorColor: "#c9a35c", radius: 4, font: fontValue("Fraunces"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#170f08", inputText: "#efe0bc", inputBorder: "#8a5a2a", filterBg: "#241a10", filterText: "#efe0bc", totalBg: "#8c3d26", totalText: "#f7ecd2", radius: 4 },
      cards: { style: "scroll", surface: "label", divider: "dotted", bg1: "#e6cf9e", bg2: "#dcc08e", borderColor: "#8a5a2a", radius: 6, nameFont: fontValue("Fraunces"), nameColor: "#4a3319", nameSize: 21, creatorColor: "#7a3d1f", creatorFont: fontValue("Crimson Text"), descColor: "#4a3826", tagBg: "#ecd9ac", tagText: "#5e4630", tagBorder: "#b49b6a", tagRadius: 999, limitlessBg: "#8c3d26", limitlessText: "#f7ecd2", ribbonBg: "#8c3d26", ribbonText: "#f7ecd2", tokenColor: "#6b4a26", shelf: false, imageRadius: 6, hover: "unfold" },
      footer: { bg: "#170f08", textColor: "#c4a97c", borderColor: "#8a5a2a" },
    }),
  },
  {
    name: "Blood & Bone",
    category: "Dark & horror",
    blurb: "From the bio editor: bone-cream clipped panels, bot cards as tarot cards with double gilt frames and moon token lines that flip over on hover, blood-red Fraunces headings, dagger rules and drop caps. Follow reads “Sign in blood”.",
    config: preset("Blood & Bone", {
      page: { bgType: "pattern", bg1: "#1c0f10", bg2: "#2c1517", bg3: "#100708", pattern: "vignette", patternColor: "#000000", patternOpacity: 60, textColor: "#f0e4d8", linkColor: "#e08a7a", font: fontValue("Crimson Text"), selectionBg: "#8c241c", selectionText: "#f0e4d8", scrollbarThumb: "#a33b32", scrollbarTrack: "#100708" },
      header: { bg1: "#1c0f10", bg2: "#120809", textColor: "#f0e4d8", logoColor: "#f0e4d8", logoSubColor: "#e08a7a", borderColor: "#a33b32", searchBg: "#100708", searchText: "#f0e4d8", createBg: "#8c241c", createText: "#f0e4d8", chrome: "none" },
      box: { ambient: "none", surface: "clipped", bg1: "#ece0cc", bg2: "#e2d2b4", borderColor: "#a33b32", radius: 4, shadowOpacity: 65, textColor: "#3a2222" },
      avatar: { shape: "square", borderColor: "#a33b32", borderStyle: "solid", borderWidth: 3, glowColor: "#a33b32", glowBlur: 14, imageFilter: "sepia" },
      username: { font: fontValue("Fraunces"), size: 44, colorMode: "solid", color: "#8c241c", transform: "uppercase", spacing: 20, effect: "engraved", bottomRule: true, ruleColor: "#a33b32", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#6e3a30", numberColor: "#5e1410", memberColor: "#7a4438" },
      bio: { dropCap: true, dropCapColor: "#a33b32", dropCapFont: fontValue("Fraunces"), surface: "clipped", bg: "#f0e6d2", textColor: "#3a2222", borderColor: "#a33b32", radius: 4, font: fontValue("Crimson Text"), size: 17, linkColor: "#8c241c" },
      buttons: { followBg1: "#8c241c", followBg2: "#5e1410", textColor: "#f0e4d8", borderColor: "#ece0cc", radius: 2, font: fontValue("Fraunces"), transform: "uppercase", spacing: 20, followLabel: "Sign in blood", followingLabel: "Bound", optionsBg: "#ece0cc", optionsText: "#8c241c", optionsBorder: "#a33b32" },
      tabs: { bg: "#1c0f10", textColor: "#d8a49a", selectedBg: "#8c241c", selectedText: "#f0e4d8", indicatorColor: "#c9554a", radius: 2, font: fontValue("Fraunces"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#100708", inputText: "#f0e4d8", inputBorder: "#7a2b24", filterBg: "#1c0f10", filterText: "#f0e4d8", totalBg: "#8c241c", totalText: "#f0e4d8", radius: 2 },
      cards: { style: "tarot", surface: "clipped", divider: "double", bg1: "#ece0cc", bg2: "#e0cfae", borderColor: "#a33b32", radius: 4, nameFont: fontValue("Fraunces"), nameColor: "#8c241c", nameSize: 21, nameTransform: "uppercase", creatorColor: "#7a3a30", creatorFont: fontValue("Crimson Text"), descColor: "#3a2222", tagBg: "#f0e6d2", tagText: "#8c241c", tagBorder: "#a33b32", tagRadius: 999, limitlessBg: "#8c241c", limitlessText: "#f0e4d8", ribbonBg: "#8c241c", ribbonText: "#f0e4d8", tokenColor: "#7a4438", shelf: false, imageRadius: 2, hover: "flip" },
      footer: { bg: "#100708", textColor: "#c49084", borderColor: "#7a2b24" },
    }),
  },
  {
    name: "Dark Terminal",
    category: "Retro & messengers",
    blurb: "From the bio editor: a green phosphor CRT — scanlined terminal panels and bot cards, VT323 sign type, blinking block cursor after your name, square chips. Follow reads “Connect”.",
    config: preset("Dark Terminal", {
      page: { bgType: "pattern", bg1: "#0a0f0a", bg2: "#0d140d", bg3: "#070a07", pattern: "crt", patternColor: "#57d977", patternOpacity: 40, textColor: "#dcefe0", linkColor: "#7fe0ff", font: fontValue("Courier Prime"), selectionBg: "#1d4a24", selectionText: "#d8ffde", scrollbarThumb: "#57d977", scrollbarTrack: "#070a07" },
      header: { bg1: "#0d140d", bg2: "#090f09", textColor: "#dcefe0", logoColor: "#d8ffde", logoSubColor: "#57d977", borderColor: "#2e5c34", searchBg: "#070a07", searchText: "#dcefe0", createBg: "#1d4a24", createText: "#d8ffde", chrome: "none" },
      box: { ambient: "cursor", surface: "terminal", bg1: "#0e1a0e", bg2: "#0a120a", borderColor: "#57d977", radius: 3, shadowOpacity: 55, textColor: "#dcefe0" },
      avatar: { shape: "square", borderColor: "#57d977", borderStyle: "solid", borderWidth: 2, glowColor: "#57d977", glowBlur: 16, imageFilter: "moody" },
      username: { font: fontValue("VT323"), size: 52, colorMode: "solid", color: "#d8ffde", transform: "uppercase", spacing: 10, effect: "neon", glowColor: "#2fae4e", glowBlur: 14, bottomRule: true, ruleColor: "#57d977", ruleStyle: "single" },
      stats: { font: fontValue("Courier Prime"), color: "#9fd8ab", numberColor: "#d8ffde", memberColor: "#7fb98a" },
      bio: { dropCap: false, surface: "terminal", bg: "#0b140b", textColor: "#dcefe0", borderColor: "#57d977", radius: 3, font: fontValue("Courier Prime"), size: 16, linkColor: "#7fe0ff" },
      buttons: { followBg1: "#1d4a24", followBg2: "#123018", textColor: "#d8ffde", borderColor: "#57d977", radius: 0, font: fontValue("VT323"), size: 20, transform: "uppercase", spacing: 10, followLabel: "Connect", followingLabel: "Online", optionsBg: "#0e1a0e", optionsText: "#d8ffde", optionsBorder: "#2e5c34" },
      tabs: { bg: "#0d140d", textColor: "#9fd8ab", selectedBg: "#1d4a24", selectedText: "#d8ffde", indicatorColor: "#57d977", radius: 0, font: fontValue("VT323"), size: 20, spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#070a07", inputText: "#d8ffde", inputBorder: "#2e5c34", filterBg: "#0e1a0e", filterText: "#dcefe0", totalBg: "#1d4a24", totalText: "#d8ffde", radius: 0 },
      cards: { style: "standard", surface: "terminal", divider: "none", imageFilter: "moody", bg1: "#0e1a0e", bg2: "#0a120a", borderColor: "#57d977", radius: 3, nameFont: fontValue("VT323"), nameColor: "#b6f2c0", nameSize: 24, creatorColor: "#9fd8ab", creatorFont: fontValue("Courier Prime"), descColor: "#cfe8d4", tagBg: "#070a07", tagText: "#9fd8ab", tagBorder: "#2e5c34", tagRadius: 0, limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#1d4a24", ribbonText: "#d8ffde", tokenColor: "#7fb98a", shelf: false, imageRadius: 2, hover: "drawer" },
      neon: { color: "#57d977", intensity: 45, username: true, headings: true, cards: false },
      cursor: { page: "default", interactive: "crosshair", customUrl: "", hotspotX: 0, hotspotY: 0 },
      footer: { bg: "#070a07", textColor: "#7fb98a", borderColor: "#2e5c34" },
    }),
  },
  {
    name: "Deep Purple & Teal",
    category: "Neon & night",
    blurb: "From the bio editor: an open poster layout over deep purple — huge geometric Poppins name, teal tick rules, framed panels and holographic trading-card bot cards with a rainbow sheen that sweeps on hover. Follow reads “Join the orbit”.",
    config: preset("Deep Purple & Teal", {
      page: { bgType: "pattern", bg1: "#1d1233", bg2: "#2e1c52", bg3: "#120a22", pattern: "stars", patternColor: "#35c4b5", patternOpacity: 30, textColor: "#e6def7", linkColor: "#7fe3d4", font: fontValue("Inter"), selectionBg: "#0f766e", selectionText: "#ffffff", scrollbarThumb: "#35c4b5", scrollbarTrack: "#120a22" },
      header: { bg1: "#241640", bg2: "#170e2e", textColor: "#e6def7", logoColor: "#ffffff", logoSubColor: "#8fe8da", borderColor: "#2f7f7a", searchBg: "#120a22", searchText: "#e6def7", createBg: "#0f766e", createText: "#ffffff", chrome: "neon" },
      box: { ambient: "none", surface: "framed", bg1: "#2a1b47", bg2: "#1d1233", borderColor: "#35c4b5", radius: 14, shadowOpacity: 55, textColor: "#e6def7" },
      avatar: { shape: "circle", borderColor: "#35c4b5", borderStyle: "solid", borderWidth: 3, glowColor: "#35c4b5", glowBlur: 20 },
      username: { font: fontValue("Poppins"), size: 48, colorMode: "solid", color: "#ffffff", effect: "neon", glowColor: "#35c4b5", glowBlur: 12, bottomRule: true, ruleColor: "#35c4b5", ruleStyle: "single" },
      stats: { font: fontValue("Inter"), color: "#cdbcf2", numberColor: "#ffffff", memberColor: "#a793d6" },
      bio: { dropCap: false, surface: "solid", bg: "#241640", textColor: "#e6def7", borderColor: "#2f7f7a", radius: 14, font: fontValue("Inter"), size: 16, linkColor: "#7fe3d4" },
      buttons: { followBg1: "#0f766e", followBg2: "#0b5a54", textColor: "#ffffff", borderColor: "#35c4b5", radius: 999, font: fontValue("Poppins"), transform: "none", spacing: 0, followLabel: "Join the orbit", followingLabel: "In orbit", optionsBg: "#241640", optionsText: "#e6def7", optionsBorder: "#2f7f7a" },
      tabs: { bg: "#241640", textColor: "#cdbcf2", selectedBg: "#0f766e", selectedText: "#ffffff", indicatorColor: "#35c4b5", radius: 999, font: fontValue("Poppins"), spacing: 0, transform: "none" },
      controls: { inputBg: "#120a22", inputText: "#e6def7", inputBorder: "#3d2a63", filterBg: "#241640", filterText: "#e6def7", totalBg: "#0f766e", totalText: "#ffffff", radius: 999 },
      cards: { style: "trading", surface: "framed", divider: "dotted", bg1: "#2a1b47", bg2: "#1d1233", borderColor: "#35c4b5", radius: 14, nameFont: fontValue("Poppins"), nameColor: "#ffffff", nameSize: 22, creatorColor: "#8fe8da", creatorFont: fontValue("Inter"), descColor: "#ddd2f5", tagBg: "#120a22", tagText: "#8fe8da", tagBorder: "#2f7f7a", tagRadius: 999, limitlessBg: "#b81e63", limitlessText: "#ffffff", ribbonBg: "#0f766e", ribbonText: "#ffffff", tokenColor: "#a793d6", shelf: false, imageRadius: 10, hover: "shine" },
      neon: { color: "#35c4b5", intensity: 40, username: false, headings: true, cards: true },
      footer: { bg: "#120a22", textColor: "#a793d6", borderColor: "#3d2a63" },
    }),
  },
  {
    name: "Frosted Ledger",
    category: "Paper & craft",
    blurb: "From the bio editor: ruled ledger pages with a red margin line on a pale sage desk — mono headings, ink text, ledger-page bot cards. Follow reads “Enter in ledger”.",
    config: preset("Frosted Ledger", {
      page: { bgType: "pattern", bg1: "#e9e7da", bg2: "#d8dcc9", bg3: "#c9cfba", pattern: "dots", patternColor: "#ffffff", patternOpacity: 50, textColor: "#26332a", linkColor: "#6b4a1f", font: fontValue("Crimson Text"), selectionBg: "#28513b", selectionText: "#f4f2e6", scrollbarThumb: "#8a9a8c", scrollbarTrack: "#e9e7da" },
      header: { bg1: "#dfe3d2", bg2: "#ccd4ba", textColor: "#26332a", logoColor: "#26332a", logoSubColor: "#43584b", borderColor: "#8a9a8c", searchBg: "#f4f2e6", searchText: "#26332a", createBg: "#28513b", createText: "#f4f2e6", chrome: "none" },
      box: { ambient: "none", surface: "ruled", bg1: "#f4f2e6", bg2: "#ece9d8", borderColor: "#8a9a8c", radius: 4, shadowOpacity: 35, textColor: "#26332a" },
      avatar: { shape: "square", borderColor: "#43584b", borderStyle: "solid", borderWidth: 2, glowBlur: 0, imageFilter: "sepia" },
      username: { font: fontValue("Courier Prime"), size: 38, colorMode: "solid", color: "#26332a", transform: "uppercase", spacing: 10, effect: "engraved", bottomRule: true, ruleColor: "#43584b", ruleStyle: "single" },
      stats: { font: fontValue("Courier Prime"), color: "#3f5246", numberColor: "#16211b", memberColor: "#43584b" },
      bio: { dropCap: false, surface: "ruled", bg: "#f7f5ea", textColor: "#2c3a30", borderColor: "#8a9a8c", radius: 3, font: fontValue("Crimson Text"), size: 17, linkColor: "#6b4a1f" },
      buttons: { followBg1: "#28513b", followBg2: "#1c3a2a", textColor: "#f4f2e6", borderColor: "#8a9a8c", radius: 2, font: fontValue("Courier Prime"), transform: "uppercase", spacing: 10, followLabel: "Enter in ledger", followingLabel: "Recorded", optionsBg: "#f4f2e6", optionsText: "#26332a", optionsBorder: "#8a9a8c" },
      tabs: { bg: "#dfe3d2", textColor: "#3f5246", selectedBg: "#28513b", selectedText: "#f4f2e6", indicatorColor: "#43584b", radius: 2, font: fontValue("Courier Prime"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#f7f5ea", inputText: "#26332a", inputBorder: "#8a9a8c", filterBg: "#e9e7da", filterText: "#26332a", totalBg: "#28513b", totalText: "#f4f2e6", radius: 2 },
      cards: { style: "standard", surface: "ruled", divider: "dotted", bg1: "#f4f2e6", bg2: "#eae7d6", borderColor: "#8a9a8c", radius: 3, nameFont: fontValue("Courier Prime"), nameColor: "#26332a", nameSize: 20, nameTransform: "uppercase", creatorColor: "#43584b", creatorFont: fontValue("Courier Prime"), descColor: "#2c3a30", tagBg: "#e9e7da", tagText: "#28513b", tagBorder: "#8a9a8c", tagRadius: 2, limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#28513b", ribbonText: "#f4f2e6", tokenColor: "#43584b", shelf: false, imageRadius: 2, hover: "drawer" },
      footer: { bg: "#d8dcc9", textColor: "#405347", borderColor: "#8a9a8c" },
    }),
  },
  {
    name: "Gothic Bone & Gold",
    category: "Dark & horror",
    blurb: "Steampunk gothic: a gear-train page of brass rings, spokes, and pipe seams in sepia brown; riveted brass-plate panels with corner rivets, a pressure-gauge ring, and pipe sheen; bone text, gold-foil spaced capitals, drop caps by gaslight, gold sparkles drifting. Bot cards are riveted brass plates with round porthole art that spin like a flywheel on hover. Follow reads “Wind the mainspring”.",
    config: preset("Gothic Bone & Gold", {
      page: { bgType: "pattern", bg1: "#241a10", bg2: "#171008", bg3: "#0d0906", pattern: "gears", patternColor: "#c9a35c", patternOpacity: 52, textColor: "#e8dcc0", linkColor: "#e8c877", font: fontValue("Crimson Text"), selectionBg: "#8a6428", selectionText: "#f6ecd4", scrollbarThumb: "#a8843c", scrollbarTrack: "#0d0906" },
      header: { bg1: "#2e2114", bg2: "#1c130a", textColor: "#e8dcc0", logoColor: "#f2e3bc", logoSubColor: "#c9a35c", borderColor: "#a8843c", searchBg: "#120c06", searchText: "#e8dcc0", createBg: "#8a6428", createText: "#f6ecd4", chrome: "none" },
      box: { ambient: "flicker", surface: "brassplate", bg1: "#332619", bg2: "#211709", borderColor: "#c9a35c", borderWidth: 4, radius: 6, shadowColor: "#000000", shadowOpacity: 65, textColor: "#e8dcc0" },
      avatar: { shape: "circle", size: 128, borderColor: "#c9a35c", borderStyle: "double", borderWidth: 5, glowColor: "#c9a35c", glowBlur: 16, imageFilter: "sepia" },
      username: { font: fontValue("Fraunces"), size: 44, colorMode: "gradient", effect: "foil", grad1: "#f6e3ae", grad2: "#c9a35c", grad3: "#8a6428", transform: "uppercase", spacing: 30, bottomRule: true, ruleColor: "#a8843c", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#cbbfa5", numberColor: "#f2e3bc", memberColor: "#b39b6d" },
      bio: { dropCap: true, dropCapColor: "#c9a35c", dropCapFont: fontValue("Fraunces"), surface: "brassplate", bg: "#2b1f12", textColor: "#e8dcc0", borderColor: "#a8843c", borderWidth: 4, radius: 6, font: fontValue("Crimson Text"), size: 17, linkColor: "#e8c877" },
      buttons: { followBg1: "#a8843c", followBg2: "#6e5218", textColor: "#f6ecd4", borderColor: "#e8c877", radius: 4, font: fontValue("Fraunces"), transform: "uppercase", spacing: 20, gloss: true, followLabel: "Wind the mainspring", followingLabel: "Fully wound", optionsBg: "#211709", optionsText: "#e8dcc0", optionsBorder: "#a8843c" },
      tabs: { bg: "#211709", textColor: "#cbbfa5", selectedBg: "#6e5218", selectedText: "#f6ecd4", indicatorColor: "#c9a35c", radius: 4, font: fontValue("Fraunces"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#120c06", inputText: "#e8dcc0", inputBorder: "#7a6238", filterBg: "#211709", filterText: "#e8dcc0", totalBg: "#8a6428", totalText: "#f6ecd4", radius: 4 },
      cards: { style: "standard", surface: "brassplate", divider: "double", imageFilter: "sepia", imageHoverColor: true, bg1: "#382b1a", bg2: "#241a10", borderColor: "#c9a35c", borderWidth: 3, radius: 8, shadowColor: "#000000", shadowOpacity: 60, nameFont: fontValue("Fraunces"), nameColor: "#f0e2c0", nameSize: 21, creatorColor: "#c9a35c", creatorFont: fontValue("Crimson Text"), descColor: "#dcc9a0", tagBg: "#171008", tagText: "#d8c49a", tagBorder: "#7a6238", tagRadius: 4, limitlessBg: "#6e1423", limitlessText: "#f3e5cf", ribbonBg: "#6e5218", ribbonText: "#f6ecd4", tokenColor: "#b39b6d", shelf: false, imageRadius: 999, hover: "spin" },
      atmosphere: { effect: "sparkles", color: "#ffd76a", color2: "#c9a35c", density: "sparse", speed: "slow", opacity: 55, drift: "gentle", twinkle: true, depth: true },
      footer: { bg: "#120c06", textColor: "#b39b6d", borderColor: "#7a6238" },
    })
  },
  {
    name: "Gustavian Manor",
    category: "Light & minimal",
    blurb: "From the bio editor: pale grey-blue manor walls with diamond lattice, white double-framed panels, bot cards as engraved museum plaques that zoom on hover, centered serif type and brass rules. Follow reads “Pay a call”.",
    config: preset("Gustavian Manor", {
      page: { bgType: "pattern", bg1: "#e3e9ee", bg2: "#d3dde5", bg3: "#bfcdd8", pattern: "damask", patternColor: "#7d929e", patternOpacity: 35, textColor: "#33424f", linkColor: "#6b4a1f", font: fontValue("Crimson Text"), selectionBg: "#35506e", selectionText: "#f6f8fa", scrollbarThumb: "#8fa0ad", scrollbarTrack: "#e3e9ee" },
      header: { bg1: "#eef2f5", bg2: "#dde6ec", textColor: "#2e3d4d", logoColor: "#2e3d4d", logoSubColor: "#54687c", borderColor: "#8fa0ad", searchBg: "#ffffff", searchText: "#2e3d4d", createBg: "#35506e", createText: "#ffffff", chrome: "none" },
      box: { ambient: "none", surface: "framed", bg1: "#f6f8fa", bg2: "#e9eff4", borderColor: "#8fa0ad", radius: 6, shadowOpacity: 30, textColor: "#2e3d4d" },
      avatar: { shape: "arch", size: 124, borderColor: "#8a6f35", borderStyle: "solid", borderWidth: 2, glowColor: "#8fa0ad", glowBlur: 12 },
      username: { font: fontValue("Fraunces"), size: 42, colorMode: "solid", color: "#2e3d4d", effect: "engraved", bottomRule: true, ruleColor: "#8a6f35", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#43536a", numberColor: "#2e3d4d", memberColor: "#54687c" },
      bio: { dropCap: true, dropCapColor: "#8a6f35", dropCapFont: fontValue("Fraunces"), surface: "framed", bg: "#fbfcfd", textColor: "#33424f", borderColor: "#8fa0ad", radius: 6, font: fontValue("Crimson Text"), size: 17, linkColor: "#6b4a1f" },
      buttons: { followBg1: "#35506e", followBg2: "#24384e", textColor: "#f6f8fa", borderColor: "#8a6f35", radius: 4, font: fontValue("Fraunces"), transform: "uppercase", spacing: 10, followLabel: "Pay a call", followingLabel: "Received", optionsBg: "#f6f8fa", optionsText: "#2e3d4d", optionsBorder: "#8fa0ad" },
      tabs: { bg: "#e3e9ee", textColor: "#43536a", selectedBg: "#35506e", selectedText: "#f6f8fa", indicatorColor: "#8a6f35", radius: 4, font: fontValue("Fraunces"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#ffffff", inputText: "#2e3d4d", inputBorder: "#8fa0ad", filterBg: "#e3e9ee", filterText: "#2e3d4d", totalBg: "#35506e", totalText: "#f6f8fa", radius: 4 },
      cards: { style: "plaque", surface: "framed", divider: "dotted", bg1: "#f6f8fa", bg2: "#e9eff4", borderColor: "#8fa0ad", radius: 6, nameFont: fontValue("Fraunces"), nameColor: "#2e3d4d", nameSize: 21, creatorColor: "#6b4a1f", creatorFont: fontValue("Crimson Text"), descColor: "#33424f", tagBg: "#e3e9ee", tagText: "#35506e", tagBorder: "#8fa0ad", tagRadius: 999, limitlessBg: "#7a2f3a", limitlessText: "#f7ecec", ribbonBg: "#35506e", ribbonText: "#f6f8fa", tokenColor: "#54687c", shelf: false, imageRadius: 4, hover: "zoom" },
      footer: { bg: "#d3dde5", textColor: "#43536a", borderColor: "#8fa0ad" },
    }),
  },
  {
    name: "Indigo & Gold Poster",
    category: "Neon & night",
    blurb: "From the bio editor: gold sunburst rays behind foil poster type on indigo — gold-ringed framed panels, bot cards as playing cards with ace corners that flip over on hover. Follow reads “Take your seat”.",
    config: preset("Indigo & Gold Poster", {
      page: { bgType: "pattern", bg1: "#171a3d", bg2: "#262a66", bg3: "#0f1129", pattern: "rays", patternColor: "#dcb877", patternOpacity: 22, textColor: "#ece7d8", linkColor: "#e8cf8f", font: fontValue("Crimson Text"), selectionBg: "#7a5c1e", selectionText: "#f7ecc4", scrollbarThumb: "#c9a35c", scrollbarTrack: "#0f1129" },
      header: { bg1: "#14163a", bg2: "#0f1129", textColor: "#ece7d8", logoColor: "#f7ecc4", logoSubColor: "#d8d2f2", borderColor: "#c9a35c", searchBg: "#0f1129", searchText: "#ece7d8", createBg: "#7a5c1e", createText: "#f7ecc4", chrome: "marquee" },
      box: { ambient: "none", surface: "framed", bg1: "#1e2050", bg2: "#14163a", borderColor: "#c9a35c", radius: 6, shadowOpacity: 55, textColor: "#ece7d8" },
      avatar: { shape: "circle", borderColor: "#c9a35c", borderStyle: "double", borderWidth: 4, glowColor: "#dcb877", glowBlur: 18 },
      username: { font: fontValue("Fraunces"), size: 46, colorMode: "gradient", effect: "foil", transform: "uppercase", spacing: 20, grad1: "#f7ecc4", grad2: "#dcb877", grad3: "#8a6f35", bottomRule: true, ruleColor: "#dcb877", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#d8d2f2", numberColor: "#f7ecc4", memberColor: "#b3aad9" },
      bio: { dropCap: true, dropCapColor: "#dcb877", dropCapFont: fontValue("Fraunces"), surface: "framed", bg: "#1a1c46", textColor: "#ece7d8", borderColor: "#c9a35c", radius: 6, font: fontValue("Crimson Text"), size: 17, linkColor: "#e8cf8f" },
      buttons: { followBg1: "#7a5c1e", followBg2: "#54400f", textColor: "#f7ecc4", borderColor: "#dcb877", radius: 4, font: fontValue("Fraunces"), transform: "uppercase", spacing: 20, followLabel: "Take your seat", followingLabel: "Seated", optionsBg: "#14163a", optionsText: "#ece7d8", optionsBorder: "#c9a35c" },
      tabs: { bg: "#14163a", textColor: "#d8d2f2", selectedBg: "#54400f", selectedText: "#f7ecc4", indicatorColor: "#dcb877", radius: 4, font: fontValue("Fraunces"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#0f1129", inputText: "#ece7d8", inputBorder: "#4a4e8a", filterBg: "#1e2050", filterText: "#ece7d8", totalBg: "#7a5c1e", totalText: "#f7ecc4", radius: 4 },
      cards: { style: "playing", surface: "poster", divider: "double", bg1: "#1e2050", bg2: "#14163a", borderColor: "#c9a35c", borderWidth: 2, radius: 3, nameFont: fontValue("Fraunces"), nameColor: "#f7ecc4", nameSize: 22, creatorColor: "#e8cf8f", creatorFont: fontValue("Crimson Text"), descColor: "#e2dcf0", tagBg: "#0f1129", tagText: "#e8cf8f", tagBorder: "#c9a35c", tagRadius: 999, limitlessBg: "#8c1f2e", limitlessText: "#f7ecec", ribbonBg: "#7a5c1e", ribbonText: "#f7ecc4", tokenColor: "#b3aad9", shelf: false, imageRadius: 2, hover: "flip" },
      neon: { color: "#dcb877", intensity: 30, username: false, headings: true, cards: false },
      footer: { bg: "#0f1129", textColor: "#b3aad9", borderColor: "#4a4e8a" },
    }),
  },
  {
    name: "Municipal Slate",
    category: "Light & minimal",
    blurb: "From the bio editor: chalkboard slate panels with dashed chalk edges and an orange paint line, bot cards as lanyard ID badges with round photos, stencil-caps Jura headings over a blueprint grid. Follow reads “File a request”.",
    config: preset("Municipal Slate", {
      page: { bgType: "pattern", bg1: "#232a31", bg2: "#2a333c", bg3: "#1a2026", pattern: "grid", patternColor: "#8fa0ad", patternOpacity: 25, textColor: "#e8edf0", linkColor: "#ffb26b", font: fontValue("Inter"), selectionBg: "#8f470d", selectionText: "#ffffff", scrollbarThumb: "#ffa04f", scrollbarTrack: "#14181d" },
      header: { bg1: "#1e242b", bg2: "#161c22", textColor: "#e8edf0", logoColor: "#ffffff", logoSubColor: "#ffb26b", borderColor: "#ffa04f", searchBg: "#14181d", searchText: "#e8edf0", createBg: "#b85c14", createText: "#ffffff", chrome: "none" },
      box: { ambient: "none", surface: "chalk", bg1: "#2e383f", bg2: "#252e36", borderColor: "#ffa04f", radius: 2, shadowOpacity: 45, textColor: "#e8edf0" },
      avatar: { shape: "square", borderColor: "#ffa04f", borderStyle: "solid", borderWidth: 2, glowBlur: 0 },
      username: { font: fontValue("Jura"), size: 42, colorMode: "solid", color: "#ffffff", transform: "uppercase", spacing: 20, effect: "engraved", bottomRule: true, ruleColor: "#ffa04f", ruleStyle: "single" },
      stats: { font: fontValue("Inter"), color: "#c3ced6", numberColor: "#ffffff", memberColor: "#9fb0bc" },
      bio: { dropCap: false, surface: "chalk", bg: "#2a333c", textColor: "#e8edf0", borderColor: "#ffa04f", radius: 2, font: fontValue("Inter"), size: 16, linkColor: "#ffb26b" },
      buttons: { followBg1: "#b85c14", followBg2: "#8f470d", textColor: "#ffffff", borderColor: "#ffb26b", radius: 2, font: fontValue("Jura"), transform: "uppercase", spacing: 20, followLabel: "File a request", followingLabel: "On file", optionsBg: "#2e383f", optionsText: "#e8edf0", optionsBorder: "#8fa0ad" },
      tabs: { bg: "#1e242b", textColor: "#c3ced6", selectedBg: "#8f470d", selectedText: "#ffffff", indicatorColor: "#ffa04f", radius: 2, font: fontValue("Jura"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#14181d", inputText: "#e8edf0", inputBorder: "#4a565f", filterBg: "#2e383f", filterText: "#e8edf0", totalBg: "#8f470d", totalText: "#ffffff", radius: 2 },
      cards: { style: "badge", surface: "chalk", divider: "none", bg1: "#2e383f", bg2: "#232a31", borderColor: "#ffa04f", radius: 2, nameFont: fontValue("Jura"), nameColor: "#ffffff", nameSize: 21, creatorColor: "#ffb26b", creatorFont: fontValue("Inter"), descColor: "#dde5ea", tagBg: "#1a2026", tagText: "#ffc38a", tagBorder: "#ffa04f", tagRadius: 2, limitlessBg: "#8c2323", limitlessText: "#f2e3d5", ribbonBg: "#8f470d", ribbonText: "#ffffff", tokenColor: "#9fb0bc", shelf: false, imageRadius: 2, hover: "slide" },
      footer: { bg: "#14181d", textColor: "#9fb0bc", borderColor: "#4a565f" },
    }),
  },
  {
    name: "Plum Neon",
    category: "Neon & night",
    blurb: "From the bio editor: neon tube panels and Monoton sign-letter name glowing pink over plum, star field behind, neon-ringed bot cards. Follow reads “Join the glow”.",
    config: preset("Plum Neon", {
      page: { bgType: "pattern", bg1: "#1c0a1e", bg2: "#2c1030", bg3: "#100514", pattern: "stars", patternColor: "#ffd7f2", patternOpacity: 40, textColor: "#f6e3f1", linkColor: "#8ef2ff", font: fontValue("Lexend"), selectionBg: "#a31368", selectionText: "#ffffff", scrollbarThumb: "#ff4fc3", scrollbarTrack: "#100514" },
      header: { bg1: "#220a26", bg2: "#15061a", textColor: "#f6e3f1", logoColor: "#ffe3f6", logoSubColor: "#f3c6e8", borderColor: "#ff4fc3", searchBg: "#100514", searchText: "#f6e3f1", createBg: "#b81e7d", createText: "#ffffff", chrome: "neon" },
      box: { ambient: "pulse", surface: "neon", bg1: "#240a2a", bg2: "#18061e", borderColor: "#ff4fc3", radius: 18, shadowOpacity: 55, textColor: "#f6e3f1" },
      avatar: { shape: "circle", borderColor: "#ff7ad9", borderStyle: "solid", borderWidth: 3, glowColor: "#ff2fb3", glowBlur: 24 },
      username: { font: fontValue("Monoton"), size: 40, colorMode: "solid", color: "#ffe3f6", effect: "neon", glowColor: "#ff2fb3", glowBlur: 18, bottomRule: true, ruleColor: "#ff7ad9", ruleStyle: "single" },
      stats: { font: fontValue("Lexend"), color: "#f3c6e8", numberColor: "#ffffff", memberColor: "#d89ac8" },
      bio: { dropCap: false, surface: "neon", bg: "#200826", textColor: "#f6e3f1", borderColor: "#ff4fc3", radius: 18, font: fontValue("Lexend"), size: 16, linkColor: "#8ef2ff" },
      buttons: { followBg1: "#d81b8c", followBg2: "#a31368", textColor: "#ffffff", borderColor: "#ffd7f2", radius: 999, font: fontValue("Jura"), transform: "uppercase", spacing: 20, gloss: true, followLabel: "Join the glow", followingLabel: "Glowing", optionsBg: "#220a26", optionsText: "#f6e3f1", optionsBorder: "#ff4fc3" },
      tabs: { bg: "#220a26", textColor: "#f3c6e8", selectedBg: "#a31368", selectedText: "#ffffff", indicatorColor: "#ff7ad9", radius: 999, font: fontValue("Jura"), spacing: 20, transform: "uppercase" },
      controls: { inputBg: "#100514", inputText: "#f6e3f1", inputBorder: "#7a2b63", filterBg: "#240a2a", filterText: "#f6e3f1", totalBg: "#a31368", totalText: "#ffffff", radius: 999 },
      cards: { style: "standard", surface: "neon", divider: "dotted", bg1: "#240a2a", bg2: "#18061e", borderColor: "#ff4fc3", radius: 16, nameFont: fontValue("Monoton"), nameColor: "#ffd7f2", nameSize: 20, creatorColor: "#ff7ad9", creatorFont: fontValue("Lexend"), descColor: "#f0d8ea", tagBg: "#100514", tagText: "#ffd7f2", tagBorder: "#ff4fc3", tagRadius: 999, limitlessBg: "#b81e63", limitlessText: "#ffffff", ribbonBg: "#a31368", ribbonText: "#ffffff", tokenColor: "#d89ac8", shelf: false, imageRadius: 12, hover: "pulse" },
      neon: { color: "#ff2fb3", intensity: 70, username: true, headings: true, cards: true },
      footer: { bg: "#100514", textColor: "#d89ac8", borderColor: "#7a2b63" },
    }),
  },
  {
    name: "Reed & Rot",
    category: "Nature & seasons",
    blurb: "From the bio editor: vertical reed stalks with nodes behind torn moss panels and clipped bot cards, gold Fraunces headings over swamp green. Follow reads “Wade in”.",
    config: preset("Reed & Rot", {
      page: { bgType: "pattern", bg1: "#141c10", bg2: "#26331a", bg3: "#0b0f08", pattern: "reeds", patternColor: "#9ab87a", patternOpacity: 45, textColor: "#dde6c8", linkColor: "#e8c877", font: fontValue("Crimson Text"), selectionBg: "#3d4f24", selectionText: "#eef3dd", scrollbarThumb: "#7a9a5c", scrollbarTrack: "#0b0f08" },
      header: { bg1: "#16200f", bg2: "#0e150a", textColor: "#dde6c8", logoColor: "#e6eccf", logoSubColor: "#b9cc96", borderColor: "#7a9a5c", searchBg: "#0b0f08", searchText: "#dde6c8", createBg: "#455233", createText: "#e6eccf", chrome: "wood" },
      box: { ambient: "none", surface: "clipped", bg1: "#2a3a20", bg2: "#1c2915", borderColor: "#7a9a5c", radius: 4, shadowOpacity: 60, textColor: "#dde6c8" },
      avatar: { shape: "arch", size: 124, borderColor: "#9ab87a", borderStyle: "solid", borderWidth: 2, glowColor: "#7a9a5c", glowBlur: 14, imageFilter: "sepia" },
      username: { font: fontValue("Fraunces"), size: 44, colorMode: "solid", color: "#e8c877", effect: "neon", glowColor: "#556b35", glowBlur: 8, bottomRule: true, ruleColor: "#7a9a5c", ruleStyle: "single" },
      stats: { font: fontValue("Crimson Text"), color: "#c4d4a4", numberColor: "#e6eccf", memberColor: "#a9c48c" },
      bio: { dropCap: true, dropCapColor: "#9ab87a", dropCapFont: fontValue("Fraunces"), surface: "clipped", bg: "#24331b", textColor: "#dde6c8", borderColor: "#7a9a5c", radius: 4, font: fontValue("Crimson Text"), size: 17, linkColor: "#e8c877" },
      buttons: { followBg1: "#556b35", followBg2: "#3d4f24", textColor: "#eef3dd", borderColor: "#9ab87a", radius: 4, font: fontValue("Fraunces"), transform: "uppercase", spacing: 10, followLabel: "Wade in", followingLabel: "Rooted in the reeds", optionsBg: "#16200f", optionsText: "#dde6c8", optionsBorder: "#7a9a5c" },
      tabs: { bg: "#16200f", textColor: "#c4d4a4", selectedBg: "#3d4f24", selectedText: "#eef3dd", indicatorColor: "#e8c877", radius: 4, font: fontValue("Fraunces"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#0b0f08", inputText: "#dde6c8", inputBorder: "#435233", filterBg: "#1c2915", filterText: "#dde6c8", totalBg: "#556b35", totalText: "#eef3dd", radius: 4 },
      cards: { style: "standard", surface: "clipped", divider: "dotted", imageFilter: "sepia", bg1: "#2a3a20", bg2: "#1a2613", borderColor: "#7a9a5c", radius: 4, nameFont: fontValue("Fraunces"), nameColor: "#e8c877", nameSize: 21, creatorColor: "#b9cc96", creatorFont: fontValue("Crimson Text"), descColor: "#dde6c8", tagBg: "#0b0f08", tagText: "#c4d4a4", tagBorder: "#7a9a5c", tagRadius: 999, limitlessBg: "#7a2021", limitlessText: "#f3e5cf", ribbonBg: "#3d4f24", ribbonText: "#eef3dd", tokenColor: "#a9c48c", shelf: false, imageRadius: 2, hover: "open" },
      footer: { bg: "#0b0f08", textColor: "#a9c48c", borderColor: "#435233" },
    }),
  },
  {
    name: "Soft Rose",
    category: "Light & minimal",
    blurb: "From the bio editor: a blush arch with swash headings — arched profile panel, bio, and bot cards in rose and cream, scalloped dotted dividers, drop cap, petals drifting down. Follow reads “Write to me”.",
    config: preset("Soft Rose", {
      page: { bgType: "pattern", bg1: "#f9e8ea", bg2: "#f6dde1", bg3: "#f0ccd3", pattern: "dots", patternColor: "#ffffff", patternOpacity: 60, textColor: "#4f3540", linkColor: "#9c2f52", font: fontValue("Crimson Text"), selectionBg: "#b03a5e", selectionText: "#ffffff", scrollbarThumb: "#d88aa4", scrollbarTrack: "#f6dde1" },
      header: { bg1: "#fff7f8", bg2: "#fde6ec", textColor: "#4f3540", logoColor: "#7a2f4a", logoSubColor: "#b03a5e", borderColor: "#e3b3c2", searchBg: "#ffffff", searchText: "#4f3540", createBg: "#b03a5e", createText: "#ffffff", chrome: "none" },
      box: { ambient: "none", surface: "arch", bg1: "#fff7f8", bg2: "#fdeef1", borderColor: "#d88aa4", radius: 12, shadowOpacity: 35, textColor: "#4f3540" },
      avatar: { shape: "oval", size: 126, borderColor: "#d88aa4", borderStyle: "solid", borderWidth: 3, glowColor: "#e8a7bf", glowBlur: 16 },
      username: { font: fontValue("Berkshire Swash"), size: 46, colorMode: "solid", color: "#7a2f4a", effect: "none", bottomRule: true, ruleColor: "#b03a5e", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#7a4a5c", numberColor: "#7a2f4a", memberColor: "#8a5a6e" },
      bio: { dropCap: true, dropCapColor: "#b03a5e", dropCapFont: fontValue("Berkshire Swash"), surface: "arch", bg: "#fffafb", textColor: "#4f3540", borderColor: "#d88aa4", radius: 12, font: fontValue("Crimson Text"), size: 17, linkColor: "#9c2f52" },
      buttons: { followBg1: "#c2436e", followBg2: "#9c2f52", textColor: "#ffffff", borderColor: "#ffd7e2", radius: 999, font: fontValue("Berkshire Swash"), size: 17, transform: "none", spacing: 0, followLabel: "Write to me", followingLabel: "Corresponding", optionsBg: "#fff7f8", optionsText: "#9c2f52", optionsBorder: "#e3b3c2" },
      tabs: { bg: "#fbe9ee", textColor: "#7a4a5c", selectedBg: "#9c2f52", selectedText: "#ffffff", indicatorColor: "#b03a5e", radius: 999, font: fontValue("Crimson Text"), spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#4f3540", inputBorder: "#e3b3c2", filterBg: "#fbe9ee", filterText: "#7a4a5c", totalBg: "#b03a5e", totalText: "#ffffff", radius: 999 },
      cards: { style: "standard", surface: "arch", divider: "dotted", bg1: "#fff7f8", bg2: "#fde6ec", borderColor: "#d88aa4", radius: 12, nameFont: fontValue("Berkshire Swash"), nameColor: "#7a2f4a", nameSize: 23, creatorColor: "#9c4a68", creatorFont: fontValue("Crimson Text"), descColor: "#5e4250", tagBg: "#fbe9ee", tagText: "#7a2f4a", tagBorder: "#d88aa4", tagRadius: 999, limitlessBg: "#9c2f52", limitlessText: "#ffffff", ribbonBg: "#9c2f52", ribbonText: "#ffffff", tokenColor: "#8a5a6e", shelf: false, imageRadius: 8, hover: "float" },
      atmosphere: { effect: "petals", color: "#f2b8cf", color2: "#d88aa4", density: "sparse", speed: "slow", opacity: 50, drift: "gentle", twinkle: false, depth: true },
      footer: { bg: "#f6dde1", textColor: "#7a4a5c", borderColor: "#e3b3c2" },
    }),
  },
  {
    name: "Swamp Winter",
    category: "Nature & seasons",
    blurb: "From the bio editor: frost creeping over black-green — frosted glass panels and round-window bot cards, falling snow, brass rules. Follow reads “Cross the ice”.",
    config: preset("Swamp Winter", {
      page: { bgType: "pattern", bg1: "#101a15", bg2: "#1e3328", bg3: "#0a0f0d", pattern: "snow", patternColor: "#d8ece2", patternOpacity: 60, textColor: "#dde6da", linkColor: "#dcb877", font: fontValue("Crimson Text"), selectionBg: "#2e4a3a", selectionText: "#e8eee4", scrollbarThumb: "#7fae8c", scrollbarTrack: "#0a0f0d" },
      header: { bg1: "#12201a", bg2: "#0c1611", textColor: "#dde6da", logoColor: "#e8e2cf", logoSubColor: "#b7d3c0", borderColor: "#5e8f7b", searchBg: "#0a0f0d", searchText: "#dde6da", createBg: "#2e4a3a", createText: "#e8eee4", chrome: "frost" },
      box: { ambient: "none", surface: "frost", bg1: "#1a2b21", bg2: "#101a15", borderColor: "#7fae8c", radius: 14, shadowOpacity: 60, textColor: "#dde6da" },
      avatar: { shape: "arch", size: 126, borderColor: "#bcd6e8", borderStyle: "solid", borderWidth: 2, glowColor: "#9fd4b8", glowBlur: 18 },
      username: { font: fontValue("Fraunces"), size: 44, colorMode: "solid", color: "#e8e2cf", effect: "engraved", bottomRule: true, ruleColor: "#c9a35c", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#b7d3c0", numberColor: "#e8e2cf", memberColor: "#93b3a0" },
      bio: { dropCap: true, dropCapColor: "#c9a35c", dropCapFont: fontValue("Fraunces"), surface: "frost", bg: "#16241c", textColor: "#dde6da", borderColor: "#7fae8c", radius: 14, font: fontValue("Crimson Text"), size: 17, linkColor: "#dcb877" },
      buttons: { followBg1: "#2e4a3a", followBg2: "#1c2f24", textColor: "#e8eee4", borderColor: "#c9a35c", radius: 999, font: fontValue("Fraunces"), transform: "uppercase", spacing: 10, followLabel: "Cross the ice", followingLabel: "On the far shore", optionsBg: "#12201a", optionsText: "#dde6da", optionsBorder: "#5e8f7b" },
      tabs: { bg: "#12201a", textColor: "#b7d3c0", selectedBg: "#2e4a3a", selectedText: "#e8eee4", indicatorColor: "#c9a35c", radius: 999, font: fontValue("Fraunces"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#0a0f0d", inputText: "#dde6da", inputBorder: "#2e4a3a", filterBg: "#16241c", filterText: "#dde6da", totalBg: "#2e4a3a", totalText: "#e8eee4", radius: 999 },
      cards: { style: "standard", surface: "frost", divider: "dotted", bg1: "#1a2b21", bg2: "#101a15", borderColor: "#7fae8c", radius: 14, nameFont: fontValue("Fraunces"), nameColor: "#e8e2cf", nameSize: 21, creatorColor: "#b7d3c0", creatorFont: fontValue("Crimson Text"), descColor: "#d4e0d2", tagBg: "#0a0f0d", tagText: "#b7d3c0", tagBorder: "#5e8f7b", tagRadius: 999, limitlessBg: "#6e1423", limitlessText: "#f3e5cf", ribbonBg: "#2e4a3a", ribbonText: "#e8eee4", tokenColor: "#93b3a0", shelf: false, imageRadius: 10, hover: "lift" },
      atmosphere: { effect: "snow", color: "#e6f2e8", color2: "#9fc6ae", density: "sparse", speed: "slow", opacity: 65, drift: "gentle", twinkle: false, depth: true },
      footer: { bg: "#0a0f0d", textColor: "#93b3a0", borderColor: "#2e4a3a" },
    }),
  },
  {
    name: "Black Lake",
    category: "Nature & seasons",
    blurb: "From the bio editor: moonlit wave rows over deep water — glass panels and bot cards the waves show through, pale Fraunces headings, frost-star rules. Follow reads “Step onto the lake”.",
    config: preset("Black Lake", {
      page: { bgType: "pattern", bg1: "#16222e", bg2: "#2a4258", bg3: "#05080b", pattern: "waves", patternColor: "#bcd6e8", patternOpacity: 85, textColor: "#d6e2ec", linkColor: "#bcd6e8", font: fontValue("Lexend"), selectionBg: "#274b66", selectionText: "#e3edf5", scrollbarThumb: "#7fa8c9", scrollbarTrack: "#05080b" },
      header: { bg1: "#101a24", bg2: "#0a121a", textColor: "#d6e2ec", logoColor: "#e3edf5", logoSubColor: "#a9c8de", borderColor: "#7fa8c9", searchBg: "#05080b", searchText: "#d6e2ec", createBg: "#274b66", createText: "#e3edf5", chrome: "none" },
      box: { ambient: "none", surface: "glass", bg1: "#22384c", bg2: "#16222e", borderColor: "#bcd6e8", radius: 10, shadowOpacity: 60, textColor: "#d6e2ec" },
      avatar: { shape: "circle", borderColor: "#bcd6e8", borderStyle: "solid", borderWidth: 2, glowColor: "#bcd6e8", glowBlur: 20, imageFilter: "grayscale" },
      username: { font: fontValue("Fraunces"), size: 44, colorMode: "solid", color: "#e3edf5", effect: "neon", glowColor: "#7fa8c9", glowBlur: 12, bottomRule: true, ruleColor: "#7fa8c9", ruleStyle: "single" },
      stats: { font: fontValue("Lexend"), color: "#bcd6e8", numberColor: "#ffffff", memberColor: "#93b3cc" },
      bio: { dropCap: true, dropCapColor: "#7fa8c9", dropCapFont: fontValue("Fraunces"), surface: "glass", bg: "#1a2c3c", textColor: "#d6e2ec", borderColor: "#bcd6e8", radius: 10, font: fontValue("Lexend"), size: 16, linkColor: "#bcd6e8" },
      buttons: { followBg1: "#31597a", followBg2: "#1c354c", textColor: "#e3edf5", borderColor: "#bcd6e8", radius: 4, font: fontValue("Fraunces"), transform: "uppercase", spacing: 10, followLabel: "Step onto the lake", followingLabel: "Out on the water", optionsBg: "#101a24", optionsText: "#d6e2ec", optionsBorder: "#35506b" },
      tabs: { bg: "#101a24", textColor: "#bcd6e8", selectedBg: "#274b66", selectedText: "#e3edf5", indicatorColor: "#bcd6e8", radius: 4, font: fontValue("Fraunces"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#05080b", inputText: "#d6e2ec", inputBorder: "#35506b", filterBg: "#16222e", filterText: "#d6e2ec", totalBg: "#274b66", totalText: "#e3edf5", radius: 4 },
      cards: { style: "standard", surface: "glass", divider: "double", imageFilter: "moody", bg1: "#1e3247", bg2: "#121f2c", borderColor: "#7fa8c9", radius: 4, nameFont: fontValue("Fraunces"), nameColor: "#e3edf5", nameSize: 21, creatorColor: "#a9c8de", creatorFont: fontValue("Lexend"), descColor: "#d6e2ec", tagBg: "#05080b", tagText: "#bcd6e8", tagBorder: "#35506b", tagRadius: 999, limitlessBg: "#6e1423", limitlessText: "#f3e5cf", ribbonBg: "#274b66", ribbonText: "#e3edf5", tokenColor: "#93b3cc", shelf: false, imageRadius: 2, hover: "float" },
      neon: { color: "#7fa8c9", intensity: 30, username: false, headings: true, cards: false },
      footer: { bg: "#05080b", textColor: "#93b3cc", borderColor: "#35506b" },
    }),
  },
  {
    name: "Cream Letter",
    category: "Paper & craft",
    blurb: "From the bio editor: taped cream letter sheets on a cream desk — script headings, ruled letter bio, bot cards as postcards with stamps and postmarks in sepia ink. Follow reads “Seal the letter”.",
    config: preset("Cream Letter", {
      page: { bgType: "pattern", bg1: "#f6f0df", bg2: "#f1e7cf", bg3: "#e9dcbc", pattern: "dots", patternColor: "#b49b6a", patternOpacity: 30, textColor: "#3a3126", linkColor: "#8a4b1f", font: fontValue("Crimson Text"), selectionBg: "#9c3d2e", selectionText: "#fdf8ec", scrollbarThumb: "#c9b48a", scrollbarTrack: "#f1e7cf" },
      header: { bg1: "#fdf8ec", bg2: "#f4ead2", textColor: "#3a3126", logoColor: "#5a3d1e", logoSubColor: "#9c3d2e", borderColor: "#d8c49a", searchBg: "#ffffff", searchText: "#3a3126", createBg: "#9c3d2e", createText: "#fdf8ec", chrome: "none" },
      box: { ambient: "none", surface: "scrapbook", bg1: "#fdf8ec", bg2: "#f7efdb", borderColor: "#b49b6a", borderWidth: 2, radius: 6, shadowColor: "#8a6a3a", shadowOpacity: 55, shadowBlur: 0, shadowY: 6, textColor: "#3a3126" },
      avatar: { shape: "rounded", borderColor: "#d8c49a", borderStyle: "solid", borderWidth: 3, glowColor: "#e8c877", glowBlur: 10, imageFilter: "sepia" },
      username: { font: fontValue("Dancing Script"), size: 52, colorMode: "solid", color: "#5a3d1e", effect: "none", bottomRule: true, ruleColor: "#9c3d2e", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#6b5636", numberColor: "#5a3d1e", memberColor: "#7a6248" },
      bio: { dropCap: true, dropCapColor: "#9c3d2e", dropCapFont: fontValue("Fraunces"), surface: "ruled", bg: "#fffdf4", textColor: "#3a3126", borderColor: "#a9c4de", radius: 4, font: fontValue("Crimson Text"), size: 17, linkColor: "#8a4b1f" },
      buttons: { followBg1: "#9c3d2e", followBg2: "#7a2c20", textColor: "#fdf8ec", borderColor: "#d8c49a", radius: 4, font: fontValue("Dancing Script"), size: 20, transform: "none", spacing: 0, followLabel: "Seal the letter", followingLabel: "Sent with love", optionsBg: "#fdf8ec", optionsText: "#5a3d1e", optionsBorder: "#d8c49a" },
      tabs: { bg: "#f1e7cf", textColor: "#6b5636", selectedBg: "#9c3d2e", selectedText: "#fdf8ec", indicatorColor: "#9c3d2e", radius: 4, font: fontValue("Crimson Text"), spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#3a3126", inputBorder: "#d8c49a", filterBg: "#f1e7cf", filterText: "#3a3126", totalBg: "#9c3d2e", totalText: "#fdf8ec", radius: 4 },
      cards: { style: "postcard", surface: "scrapbook", tape: false, tapeColor: "#d8b98a", tapeAngle: -4, tapePosition: "center", divider: "dotted", bg1: "#fdf8ec", bg2: "#f7efdb", borderColor: "#b49b6a", borderWidth: 2, radius: 6, shadowColor: "#8a6a3a", shadowOpacity: 100, shadowBlur: 0, shadowY: 6, nameFont: fontValue("Dancing Script"), nameColor: "#5a3d1e", nameSize: 26, creatorColor: "#9c3d2e", creatorFont: fontValue("Crimson Text"), descColor: "#4a3d2c", tagBg: "#f1e7cf", tagText: "#6b5636", tagBorder: "#d8c49a", tagRadius: 999, limitlessBg: "#9c3d2e", limitlessText: "#fdf8ec", ribbonBg: "#9c3d2e", ribbonText: "#fdf8ec", tokenColor: "#7a6248", shelf: false, imageRadius: 4, hover: "slide" },
      footer: { bg: "#f1e7cf", textColor: "#6b5636", borderColor: "#d8c49a" },
    }),
  },
  {
    name: "Vinyl Crate",
    category: "Retro & messengers",
    blurb: "A record crate at night: grooved black panels, amber label accents, bot cards as vinyl sleeves with the record itself for art — hover spins the card like a coin. Follow reads \u201cDrop the needle\u201d.",
    config: preset("Vinyl Crate", {
      page: { bgType: "pattern", bg1: "#141114", bg2: "#0d0b0e", bg3: "#1d181d", pattern: "grille", patternColor: "#3a3038", patternOpacity: 35, textColor: "#ece2d4", linkColor: "#e8a33d", font: fontValue("DM Sans"), selectionBg: "#e8a33d", selectionText: "#1d1503", scrollbarThumb: "#4a3f47", scrollbarTrack: "#141114" },
      header: { bg1: "#1d181d", bg2: "#141114", textColor: "#ece2d4", logoColor: "#f4e8d4", logoSubColor: "#e8a33d", borderColor: "#3a3038", searchBg: "#0d0b0e", searchText: "#ece2d4", createBg: "#e8a33d", createText: "#1d1503", chrome: "none" },
      box: { ambient: "none", surface: "vignette", bg1: "#1d181d", bg2: "#141114", borderColor: "#e8a33d", borderWidth: 1, radius: 10, shadowOpacity: 65, textColor: "#ece2d4" },
      avatar: { shape: "circle", borderColor: "#e8a33d", borderStyle: "solid", borderWidth: 3, glowColor: "#e8a33d", glowBlur: 12 },
      username: { font: fontValue("Fraunces"), size: 46, colorMode: "solid", color: "#f4e8d4", transform: "uppercase", spacing: 20, effect: "engraved", bottomRule: true, ruleColor: "#e8a33d", ruleStyle: "single" },
      stats: { font: fontValue("DM Sans"), color: "#c9b8a3", numberColor: "#f4e8d4", memberColor: "#a08b74" },
      bio: { dropCap: false, surface: "solid", bg: "#171317", textColor: "#ece2d4", borderColor: "#3a3038", radius: 8, font: fontValue("DM Sans"), size: 16, linkColor: "#e8a33d" },
      buttons: { followBg1: "#e8a33d", followBg2: "#c47f22", textColor: "#1d1503", borderColor: "#e8a33d", radius: 999, font: fontValue("DM Sans"), transform: "uppercase", spacing: 10, followLabel: "Drop the needle", followingLabel: "Now playing", optionsBg: "#1d181d", optionsText: "#ece2d4", optionsBorder: "#3a3038" },
      tabs: { bg: "#171317", textColor: "#c9b8a3", selectedBg: "#e8a33d", selectedText: "#1d1503", indicatorColor: "#e8a33d", radius: 999, font: fontValue("DM Sans"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#0d0b0e", inputText: "#ece2d4", inputBorder: "#3a3038", filterBg: "#1d181d", filterText: "#ece2d4", totalBg: "#e8a33d", totalText: "#1d1503", radius: 999 },
      cards: { style: "vinyl", surface: "solid", divider: "dotted", hover: "spin", bg1: "#211a20", bg2: "#141114", borderColor: "#e8a33d", radius: 8, nameFont: fontValue("Fraunces"), nameColor: "#f4e8d4", nameSize: 21, creatorColor: "#e8a33d", creatorFont: fontValue("DM Sans"), descColor: "#d8c9b4", tagBg: "#0d0b0e", tagText: "#e8cfa3", tagBorder: "#4a3a2a", tagRadius: 999, limitlessBg: "#8c2323", limitlessText: "#f7ecd2", ribbonBg: "#e8a33d", ribbonText: "#1d1503", tokenColor: "#a08b74", shelf: false, imageRadius: 999 },
      footer: { bg: "#0d0b0e", textColor: "#a08b74", borderColor: "#3a3038" },
    }),
  },
  {
    name: "Mixtape",
    category: "Retro & messengers",
    blurb: "A hand-labeled cassette deck: teal and coral plastic, bot cards as cassette tapes with label-band names and PLAY token lines — hover pulls the card down like a drawer. Follow reads \u201cPress play\u201d.",
    config: preset("Mixtape", {
      page: { bgType: "gradient", bg1: "#0f2e33", bg2: "#0a1f24", bg3: "#123a40", pattern: "dots", textColor: "#e6f2ee", linkColor: "#ffb59e", font: fontValue("DM Sans"), selectionBg: "#ff8a66", selectionText: "#241009", scrollbarThumb: "#1d4a52", scrollbarTrack: "#0a1f24" },
      header: { bg1: "#123a40", bg2: "#0f2e33", textColor: "#e6f2ee", logoColor: "#ffffff", logoSubColor: "#ffb59e", borderColor: "#1d4a52", searchBg: "#0a1f24", searchText: "#e6f2ee", createBg: "#ff8a66", createText: "#241009", chrome: "none" },
      box: { ambient: "none", surface: "solid", bg1: "#123a40", bg2: "#0f2e33", borderColor: "#2a6a74", borderWidth: 2, radius: 14, shadowOpacity: 60, textColor: "#e6f2ee" },
      avatar: { shape: "rounded", borderColor: "#ffb59e", borderStyle: "solid", borderWidth: 3, glowColor: "#ff8a66", glowBlur: 10 },
      username: { font: fontValue("Poppins"), size: 46, colorMode: "solid", color: "#ffffff", effect: "neon", glowColor: "#ff8a66", glowBlur: 10, bottomRule: true, ruleColor: "#2a6a74", ruleStyle: "single" },
      stats: { font: fontValue("DM Sans"), color: "#a8cfc9", numberColor: "#ffffff", memberColor: "#7fa8a2" },
      bio: { dropCap: false, surface: "label", bg: "#f4ead2", textColor: "#2c2620", borderColor: "#c9b48a", radius: 6, font: fontValue("Caveat"), size: 20, linkColor: "#b04424" },
      buttons: { followBg1: "#ff8a66", followBg2: "#e56a45", textColor: "#241009", borderColor: "#ffb59e", radius: 999, font: fontValue("DM Sans"), transform: "uppercase", spacing: 10, followLabel: "Press play", followingLabel: "Playing", optionsBg: "#123a40", optionsText: "#e6f2ee", optionsBorder: "#2a6a74" },
      tabs: { bg: "#0f2e33", textColor: "#a8cfc9", selectedBg: "#ff8a66", selectedText: "#241009", indicatorColor: "#ff8a66", radius: 999, font: fontValue("DM Sans"), spacing: 10, transform: "uppercase" },
      controls: { inputBg: "#0a1f24", inputText: "#e6f2ee", inputBorder: "#2a6a74", filterBg: "#123a40", filterText: "#e6f2ee", totalBg: "#ff8a66", totalText: "#241009", radius: 999 },
      cards: { style: "cassette", surface: "solid", divider: "dotted", hover: "drawer", bg1: "#173f46", bg2: "#0f2e33", borderColor: "#ffb59e", radius: 12, nameFont: fontValue("Poppins"), nameColor: "#ffffff", nameSize: 20, creatorColor: "#ffb59e", creatorFont: fontValue("DM Sans"), descColor: "#cfe4de", tagBg: "#0a1f24", tagText: "#a8cfc9", tagBorder: "#2a6a74", tagRadius: 999, limitlessBg: "#b81e63", limitlessText: "#ffffff", ribbonBg: "#ff8a66", ribbonText: "#241009", tokenColor: "#7fa8a2", shelf: false, imageRadius: 10 },
      footer: { bg: "#0a1f24", textColor: "#7fa8a2", borderColor: "#2a6a74" },
    }),
  },
  {
    name: "Group Chat",
    category: "Retro & messengers",
    blurb: "A phone in the dark: slate panels, periwinkle accents, bot cards as phone screens with notch and home bar — hover slides the art up like a notification. Follow reads \u201cAdd to chat\u201d.",
    config: preset("Group Chat", {
      page: { bgType: "gradient", bg1: "#171a26", bg2: "#10121c", bg3: "#1d2133", pattern: "dots", textColor: "#e8eaf4", linkColor: "#a5b4fc", font: fontValue("Inter"), selectionBg: "#818cf8", selectionText: "#10121c", scrollbarThumb: "#2e3350", scrollbarTrack: "#10121c" },
      header: { bg1: "#1d2133", bg2: "#171a26", textColor: "#e8eaf4", logoColor: "#ffffff", logoSubColor: "#a5b4fc", borderColor: "#2e3350", searchBg: "#10121c", searchText: "#e8eaf4", createBg: "#818cf8", createText: "#10121c", chrome: "none" },
      box: { ambient: "none", surface: "glass", bg1: "#1d2133", bg2: "#171a26", borderColor: "#3a4066", borderWidth: 1, radius: 18, shadowOpacity: 60, textColor: "#e8eaf4" },
      avatar: { shape: "circle", borderColor: "#a5b4fc", borderStyle: "solid", borderWidth: 3, glowColor: "#818cf8", glowBlur: 12 },
      username: { font: fontValue("Poppins"), size: 44, colorMode: "solid", color: "#ffffff", effect: "none", bottomRule: true, ruleColor: "#3a4066", ruleStyle: "single" },
      stats: { font: fontValue("Inter"), color: "#b9c0dd", numberColor: "#ffffff", memberColor: "#8a92b5" },
      bio: { dropCap: false, surface: "solid", bg: "#1a1e2e", textColor: "#e8eaf4", borderColor: "#2e3350", radius: 14, font: fontValue("Inter"), size: 16, linkColor: "#a5b4fc" },
      buttons: { followBg1: "#818cf8", followBg2: "#6366e8", textColor: "#ffffff", borderColor: "#a5b4fc", radius: 999, font: fontValue("Inter"), transform: "none", spacing: 0, followLabel: "Add to chat", followingLabel: "In the chat", optionsBg: "#1d2133", optionsText: "#e8eaf4", optionsBorder: "#2e3350" },
      tabs: { bg: "#171a26", textColor: "#b9c0dd", selectedBg: "#818cf8", selectedText: "#10121c", indicatorColor: "#818cf8", radius: 999, font: fontValue("Inter"), spacing: 0, transform: "none" },
      controls: { inputBg: "#10121c", inputText: "#e8eaf4", inputBorder: "#2e3350", filterBg: "#1d2133", filterText: "#e8eaf4", totalBg: "#818cf8", totalText: "#10121c", radius: 999 },
      cards: { style: "phone", surface: "solid", divider: "none", hover: "slide", bg1: "#20243a", bg2: "#171a26", borderColor: "#3a4066", radius: 30, nameFont: fontValue("Poppins"), nameColor: "#ffffff", nameSize: 20, creatorColor: "#a5b4fc", creatorFont: fontValue("Inter"), descColor: "#ccd2ea", tagBg: "#10121c", tagText: "#b9c0dd", tagBorder: "#2e3350", tagRadius: 999, limitlessBg: "#b81e63", limitlessText: "#ffffff", ribbonBg: "#818cf8", ribbonText: "#10121c", tokenColor: "#8a92b5", shelf: false, imageRadius: 16 },
      footer: { bg: "#10121c", textColor: "#8a92b5", borderColor: "#2e3350" },
    }),
  },
  {
    name: "Baking Day",
    category: "Paper & craft",
    blurb: "A kitchen table mid-bake: flour-dusted berry gingham, a parchment profile sheet with cookie and cake corners, handwritten headings, a ruled recipe-card bio, and bot cards as recipe index cards — berry header band, punched binder holes, red margin rule, cookie badge, frosting scallops — that peel at the corner on hover. Oven-warm browns and cream with a berry accent. Follow reads \u201cPull up a chair\u201d.",
    config: preset("Baking Day", {
      page: { bgType: "pattern", bg1: "#f7ead2", bg2: "#f3ddba", bg3: "#e8c99a", pattern: "flour-gingham", patternColor: "#b03050", patternOpacity: 34, textColor: "#4a2c1a", linkColor: "#9c2b4a", font: fontValue("Crimson Text"), selectionBg: "#b03050", selectionText: "#fff6e3", scrollbarThumb: "#b03050", scrollbarTrack: "#f3ddba" },
      header: { bg1: "#5a3421", bg2: "#402412", textColor: "#fff6e3", logoColor: "#fff6e3", logoSubColor: "#e8b4a0", borderColor: "#b03050", searchBg: "#fff6e3", searchText: "#4a2c1a", createBg: "#b03050", createText: "#fff6e3", chrome: "frosting" },
      box: { ambient: "none", surface: "parchment", bg1: "#fff6e3", bg2: "#f7e3c2", borderColor: "#b03050", borderWidth: 2, radius: 14, shadowColor: "#5a3421", shadowOpacity: 45, shadowBlur: 24, shadowY: 10, textColor: "#4a2c1a" },
      avatar: { shape: "circle", borderColor: "#b03050", borderStyle: "dashed", borderWidth: 3, glowColor: "#e8a33d", glowBlur: 14 },
      username: { font: fontValue("Caveat"), size: 56, colorMode: "solid", color: "#6e2b1f", effect: "none", bottomRule: true, ruleColor: "#b03050", ruleStyle: "double" },
      stats: { font: fontValue("Crimson Text"), color: "#7a4a2e", numberColor: "#5a2e1a", memberColor: "#8a5a3c" },
      bio: { dropCap: true, dropCapColor: "#b03050", dropCapFont: fontValue("Caveat"), surface: "ruled", bg: "#fffaf0", textColor: "#4a2c1a", borderColor: "#d9a0ae", radius: 6, font: fontValue("Caveat"), size: 21, lineHeight: 150, linkColor: "#9c2b4a" },
      buttons: { followBg1: "#b03050", followBg2: "#8c2340", textColor: "#fff6e3", borderColor: "#e8b4a0", radius: 999, font: fontValue("Caveat"), size: 22, transform: "none", spacing: 0, gloss: true, followLabel: "Pull up a chair", followingLabel: "At the table", optionsBg: "#fff6e3", optionsText: "#5a2e1a", optionsBorder: "#b03050" },
      tabs: { bg: "#f3ddba", textColor: "#7a4a2e", selectedBg: "#b03050", selectedText: "#fff6e3", indicatorColor: "#e8a33d", radius: 999, font: fontValue("Caveat"), size: 21, spacing: 0, transform: "none" },
      controls: { inputBg: "#fffaf0", inputText: "#4a2c1a", inputBorder: "#d9a0ae", filterBg: "#f3ddba", filterText: "#5a2e1a", totalBg: "#b03050", totalText: "#fff6e3", radius: 999 },
      cards: { style: "recipe", surface: "parchment", divider: "dotted", tape: false, hover: "peel", bg1: "#fffaf0", bg2: "#fdf0d8", borderColor: "#b03050", borderWidth: 2, radius: 10, shadowColor: "#5a3421", shadowOpacity: 45, shadowBlur: 18, shadowY: 8, nameFont: fontValue("Caveat"), nameColor: "#6e2b1f", nameSize: 28, creatorColor: "#9c2b4a", creatorFont: fontValue("Crimson Text"), descColor: "#5a3d2a", descSize: 14, tagBg: "#fbe3e8", tagText: "#8c2340", tagBorder: "#e0a3b5", tagRadius: 999, limitlessBg: "#b03050", limitlessText: "#fff6e3", ribbonBg: "#b03050", ribbonText: "#fff6e3", tokenColor: "#8a5a3c", shelf: false, imageRadius: 8 },
      footer: { bg: "#402412", textColor: "#e8cdb0", borderColor: "#b03050" },
    }),
  },
  {
    name: "Y2K Messenger",
    category: "Retro & messengers",
    blurb: "A generic early-2000s messenger homage — no logos, own colors: blue-to-green glossy title bands, a butterfly caption and green online dot, white chat-window bot cards with speech-bubble blurbs that shake like a nudge on hover. Follow reads “Add contact”.",
    config: preset("Y2K Messenger", {
      page: { bgType: "pattern", bg1: "#bfe3f7", bg2: "#d8f0e4", bg3: "#e8f6ee", pattern: "dots", patternColor: "#ffffff", patternOpacity: 55, textColor: "#14324a", linkColor: "#0b5fa5", font: fontValue("DM Sans"), selectionBg: "#1b6ac9", selectionText: "#ffffff", scrollbarThumb: "#1b6ac9", scrollbarTrack: "#dceefb" },
      header: { bg1: "#1b6ac9", bg2: "#2f9e5f", angle: 90, textColor: "#ffffff", logoColor: "#ffffff", logoSubColor: "#d8f0e4", borderColor: "#2f9e5f", searchBg: "#ffffff", searchText: "#14324a", createBg: "#ffffff", createText: "#0b5fa5", chrome: "none" },
      box: { ambient: "none", surface: "messenger", bg1: "#ffffff", bg2: "#eaf4fb", borderColor: "#1b6ac9", borderWidth: 2, radius: 16, shadowColor: "#144678", shadowOpacity: 35, shadowBlur: 24, shadowY: 10, textColor: "#14324a" },
      avatar: { shape: "rounded", size: 118, borderColor: "#2f9e5f", borderStyle: "solid", borderWidth: 3, glowColor: "#7be495", glowBlur: 14 },
      username: { font: fontValue("Poppins"), size: 44, colorMode: "gradient", grad1: "#0b5fa5", grad2: "#1b6ac9", grad3: "#2f9e5f", gradAngle: 90, effect: "foil", bottomRule: true, ruleColor: "#9cc8ea", ruleStyle: "single" },
      stats: { font: fontValue("DM Sans"), color: "#3d5a73", numberColor: "#0b5fa5", memberColor: "#5a7a94" },
      bio: { dropCap: false, surface: "messenger", bg: "#ffffff", textColor: "#1c3448", borderColor: "#1b6ac9", borderWidth: 2, radius: 14, font: fontValue("DM Sans"), size: 16, linkColor: "#0b5fa5" },
      buttons: { followBg1: "#2f9e5f", followBg2: "#1b6ac9", angle: 90, textColor: "#ffffff", borderColor: "#ffffff", borderWidth: 2, radius: 999, font: fontValue("DM Sans"), transform: "none", spacing: 0, gloss: true, followLabel: "Add contact", followingLabel: "On your list", optionsBg: "#ffffff", optionsText: "#0b5fa5", optionsBorder: "#9cc8ea" },
      tabs: { bg: "#dceefb", textColor: "#2c4a63", selectedBg: "#1b6ac9", selectedText: "#ffffff", indicatorColor: "#2f9e5f", radius: 999, font: fontValue("DM Sans"), spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#14324a", inputBorder: "#9cc8ea", filterBg: "#dceefb", filterText: "#2c4a63", totalBg: "#2f9e5f", totalText: "#ffffff", radius: 999 },
      cards: { style: "standard", surface: "messenger", divider: "none", hover: "shake", bg1: "#ffffff", bg2: "#eef6fc", borderColor: "#1b6ac9", borderWidth: 2, radius: 16, shadowColor: "#144678", shadowOpacity: 30, shadowBlur: 18, shadowY: 8, nameFont: fontValue("DM Sans"), nameColor: "#ffffff", nameSize: 20, creatorColor: "#0b5fa5", creatorFont: fontValue("DM Sans"), descColor: "#2c4459", descSize: 14, tagBg: "#e3f0fb", tagText: "#0b4a7a", tagBorder: "#9cc8ea", tagRadius: 999, limitlessBg: "#c2436e", limitlessText: "#ffffff", ribbonBg: "#1b6ac9", ribbonText: "#ffffff", tokenColor: "#5a7a94", shelf: false, imageRadius: 12 },
      footer: { bg: "#dceefb", textColor: "#2c4a63", borderColor: "#9cc8ea" },
    }),
  },
  {
    name: "90s Buddy List",
    category: "Retro & messengers",
    blurb: "A generic buddy-list homage — no logos, own colors: sunny yellow title bands with a running-figure caption, warm paper ruled into contact rows, screen-name lines and away-message bubble blurbs on bot cards that slide in on hover. Follow reads “Add buddy”.",
    config: preset("90s Buddy List", {
      page: { bgType: "pattern", bg1: "#f7e8b0", bg2: "#fdf0c4", bg3: "#fdf6d8", pattern: "dots", patternColor: "#e8c33a", patternOpacity: 38, textColor: "#2c2c54", linkColor: "#1b4a9c", font: fontValue("DM Sans"), selectionBg: "#ffd23a", selectionText: "#2c2c00", scrollbarThumb: "#f0b81e", scrollbarTrack: "#fdf3d0" },
      header: { bg1: "#ffd23a", bg2: "#f5b81e", angle: 90, textColor: "#2c2c54", logoColor: "#1b2a6b", logoSubColor: "#5a4a00", borderColor: "#1b2a6b", searchBg: "#ffffff", searchText: "#2c2c54", createBg: "#1b2a6b", createText: "#ffd23a", chrome: "none" },
      box: { ambient: "none", surface: "buddylist", bg1: "#fffdf2", bg2: "#fdf3d0", borderColor: "#f0b81e", borderWidth: 2, radius: 12, shadowColor: "#5a4600", shadowOpacity: 35, shadowBlur: 20, shadowY: 8, textColor: "#2c2c54" },
      avatar: { shape: "rounded", size: 118, borderColor: "#1b2a6b", borderStyle: "solid", borderWidth: 3, glowColor: "#ffd23a", glowBlur: 14 },
      username: { font: fontValue("Poppins"), size: 44, colorMode: "solid", color: "#1b2a6b", effect: "none", bottomRule: true, ruleColor: "#f0b81e", ruleStyle: "single" },
      stats: { font: fontValue("DM Sans"), color: "#5a5a7a", numberColor: "#1b2a6b", memberColor: "#7a6a3a" },
      bio: { dropCap: false, surface: "buddylist", bg: "#fffdf2", textColor: "#33335c", borderColor: "#f0b81e", borderWidth: 2, radius: 12, font: fontValue("DM Sans"), size: 16, linkColor: "#1b4a9c" },
      buttons: { followBg1: "#ffd23a", followBg2: "#f5a81e", textColor: "#2c2c00", borderColor: "#1b2a6b", borderWidth: 2, radius: 10, font: fontValue("DM Sans"), transform: "none", spacing: 0, gloss: true, followLabel: "Add buddy", followingLabel: "Buddies", optionsBg: "#ffffff", optionsText: "#1b2a6b", optionsBorder: "#e8c33a" },
      tabs: { bg: "#fdf3d0", textColor: "#5a4a00", selectedBg: "#1b2a6b", selectedText: "#ffd23a", indicatorColor: "#f0b81e", radius: 10, font: fontValue("DM Sans"), spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#2c2c54", inputBorder: "#e8c33a", filterBg: "#fdf3d0", filterText: "#5a4a00", totalBg: "#1b2a6b", totalText: "#ffd23a", radius: 10 },
      cards: { style: "standard", surface: "buddylist", divider: "none", hover: "slide", bg1: "#fffdf2", bg2: "#fdf6da", borderColor: "#f0b81e", borderWidth: 2, radius: 12, shadowColor: "#5a4600", shadowOpacity: 30, shadowBlur: 16, shadowY: 7, nameFont: fontValue("DM Sans"), nameColor: "#2c2c00", nameSize: 20, creatorColor: "#1b4a9c", creatorFont: fontValue("DM Sans"), descColor: "#3d3d66", descSize: 14, tagBg: "#fdf3d0", tagText: "#6b5600", tagBorder: "#e8c33a", tagRadius: 999, limitlessBg: "#b81e63", limitlessText: "#ffffff", ribbonBg: "#ffd23a", ribbonText: "#2c2c00", tokenColor: "#7a6a3a", shelf: false, imageRadius: 12 },
      footer: { bg: "#1b2a6b", textColor: "#ffd23a", borderColor: "#f0b81e" },
    }),
  },
  {
    name: "Petal Chat",
    category: "Retro & messengers",
    blurb: "A generic flower-messenger homage — no logos, own colors: green title bands, a generic eight-petal flower blooming on every panel, contact-list rows, PETAL token lines, and bot cards that shake on hover like an incoming message. Follow reads “Send a petal”.",
    config: preset("Petal Chat", {
      page: { bgType: "pattern", bg1: "#cdeed3", bg2: "#e2f4e4", bg3: "#eef9ee", pattern: "dots", patternColor: "#57b368", patternOpacity: 40, textColor: "#14351f", linkColor: "#14703a", font: fontValue("DM Sans"), selectionBg: "#2f9e4f", selectionText: "#ffffff", scrollbarThumb: "#2f9e4f", scrollbarTrack: "#dff3e2" },
      header: { bg1: "#1c7434", bg2: "#57b368", angle: 90, textColor: "#ffffff", logoColor: "#ffffff", logoSubColor: "#dff3e2", borderColor: "#ffd23a", searchBg: "#ffffff", searchText: "#14351f", createBg: "#ffd23a", createText: "#14351f", chrome: "none" },
      box: { ambient: "none", surface: "flower", bg1: "#ffffff", bg2: "#eff8ef", borderColor: "#22803c", borderWidth: 2, radius: 14, shadowColor: "#145a28", shadowOpacity: 35, shadowBlur: 22, shadowY: 9, textColor: "#14351f" },
      avatar: { shape: "circle", size: 118, borderColor: "#22803c", borderStyle: "solid", borderWidth: 3, glowColor: "#a8e063", glowBlur: 14 },
      username: { font: fontValue("Poppins"), size: 44, colorMode: "gradient", grad1: "#14703a", grad2: "#2f9e4f", grad3: "#57b368", gradAngle: 90, effect: "foil", bottomRule: true, ruleColor: "#9ed3a8", ruleStyle: "single" },
      stats: { font: fontValue("DM Sans"), color: "#3d5c46", numberColor: "#14703a", memberColor: "#5a7a62" },
      bio: { dropCap: false, surface: "flower", bg: "#ffffff", textColor: "#1e4028", borderColor: "#22803c", borderWidth: 2, radius: 14, font: fontValue("DM Sans"), size: 16, linkColor: "#14703a" },
      buttons: { followBg1: "#57b368", followBg2: "#1c7434", textColor: "#ffffff", borderColor: "#ffffff", borderWidth: 2, radius: 999, font: fontValue("DM Sans"), transform: "none", spacing: 0, gloss: true, followLabel: "Send a petal", followingLabel: "Petal sent", optionsBg: "#ffffff", optionsText: "#14703a", optionsBorder: "#9ed3a8" },
      tabs: { bg: "#dff3e2", textColor: "#2c4a34", selectedBg: "#1c7434", selectedText: "#ffffff", indicatorColor: "#ffd23a", radius: 999, font: fontValue("DM Sans"), spacing: 0, transform: "none" },
      controls: { inputBg: "#ffffff", inputText: "#14351f", inputBorder: "#9ed3a8", filterBg: "#dff3e2", filterText: "#2c4a34", totalBg: "#1c7434", totalText: "#ffffff", radius: 999 },
      cards: { style: "standard", surface: "flower", divider: "none", hover: "shake", bg1: "#ffffff", bg2: "#f2faf2", borderColor: "#22803c", borderWidth: 2, radius: 14, shadowColor: "#145a28", shadowOpacity: 30, shadowBlur: 18, shadowY: 8, nameFont: fontValue("DM Sans"), nameColor: "#ffffff", nameSize: 20, creatorColor: "#14703a", creatorFont: fontValue("DM Sans"), descColor: "#2c4a34", descSize: 14, tagBg: "#e2f4e4", tagText: "#14703a", tagBorder: "#9ed3a8", tagRadius: 999, limitlessBg: "#c2436e", limitlessText: "#ffffff", ribbonBg: "#1c7434", ribbonText: "#ffffff", tokenColor: "#5a7a62", shelf: false, imageRadius: 12 },
      footer: { bg: "#dff3e2", textColor: "#2c4a34", borderColor: "#9ed3a8" },
    }),
  },
];

// ----------------------------------------------------- preset atmosphere
// Every preset with a falling effect is two-in-one: with its
// atmosphere on it applies exactly as authored; with it off the same
// look applies with the particle overlay removed (effect "none") —
// colors, card design, movement, and follow label untouched. The
// choice is remembered per preset per person in the interface state
// (presetAtmosphere), never in the exported CSS, and applying a
// preset never mutates the PRESETS entries themselves.

export const ATMOSPHERE_LABELS: Record<string, string> = {
  none: "No particles",
  snow: "Snow",
  sparkles: "Sparkles",
  embers: "Embers (rising)",
  petals: "Petals",
  rain: "Rain",
  fireflies: "Fireflies",
  dust: "Dust motes",
};

/**
 * The config a preset applies with the given atmosphere choice. On:
 * a clone of the preset exactly as authored. Off: the same clone with
 * only the atmosphere effect set to "none" (its colors and settings
 * stay, so turning it back on — or picking the effect again in the
 * Atmosphere section — restores the authored look).
 */
export function configWithPresetAtmosphere(
  config: ProfileConfig,
  atmosphereOn: boolean,
): ProfileConfig {
  const cfg = structuredClone(config);
  if (!atmosphereOn) cfg.atmosphere = { ...cfg.atmosphere, effect: "none" };
  return cfg;
}

// -------------------------------------------------------- custom presets
// A person's own presets, built in the wizard and kept apart from
// saved designs: style only, never a bio. The stored config is
// stripped of credit line and custom CSS — those belong to the
// person's current work and are preserved across applying any preset,
// built-in or their own, exactly as built-in applies preserve them.

export interface CustomPreset {
  id: number;
  name: string;
  category: "My presets";
  blurb: string;
  config: ProfileConfig;
  updated_at: string;
}

export const MAX_CUSTOM_PRESETS = 50;

/** A config as stored inside a custom preset: no credit, no custom CSS. */
export function stripForCustomPreset(config: ProfileConfig): ProfileConfig {
  const cfg = structuredClone(config);
  cfg.credit = "";
  cfg.customCss = "";
  return cfg;
}

// ---------------------------------------------------------------- CSS rules

export interface CssRule {
  section: string;
  selector: string;
  decls: Array<[string, string]>;
  media?: "mobile";
}

const grad = (angle: number, a: string, b: string) =>
  `linear-gradient(${angle}deg, ${a}, ${b})`;

function patternBackground(c: ProfileConfig): { image: string; size: string; position?: string } {
  const col = hexToRgba(c.page.patternColor, c.page.patternOpacity);
  switch (c.page.pattern) {
    case "stars":
      return {
        image: `radial-gradient(circle, ${col} 1px, transparent 1.6px), radial-gradient(circle, ${col} 1px, transparent 1.6px)`,
        size: "90px 90px, 140px 140px",
      };
    case "gingham":
      return {
        image: `repeating-linear-gradient(0deg, ${col} 0 14px, transparent 14px 28px), repeating-linear-gradient(90deg, ${col} 0 14px, transparent 14px 28px)`,
        size: "auto",
      };
    case "flour-gingham":
      // Baking gingham: berry checks dusted with flour — soft
      // white blotches and a fine speckle over the check, like a
      // tablecloth mid-bake. Pattern color is the check color.
      return {
        image: `radial-gradient(ellipse 260px 160px at 18% 22%, rgba(255, 255, 255, 0.5), transparent 70%), radial-gradient(ellipse 320px 200px at 82% 78%, rgba(255, 255, 255, 0.42), transparent 70%), radial-gradient(circle, rgba(255, 255, 255, 0.65) 1.6px, transparent 2.3px), repeating-linear-gradient(0deg, ${col} 0 16px, transparent 16px 32px), repeating-linear-gradient(90deg, ${col} 0 16px, transparent 16px 32px)`,
        size: "auto, auto, 34px 34px, auto, auto",
      };
    case "grid":
      return {
        image: `linear-gradient(${col} 1px, transparent 1px), linear-gradient(90deg, ${col} 1px, transparent 1px)`,
        size: "24px 24px",
      };
    case "vignette":
      // Darkened edges; pattern opacity is the vignette strength.
      return {
        image: `radial-gradient(ellipse at center, transparent 52%, rgba(0, 0, 0, ${Math.min(90, c.page.patternOpacity + 30) / 100}) 100%)`,
        size: "auto",
      };
    case "grille":
      // Speaker grille: tight punched dots.
      return {
        image: `radial-gradient(circle, ${col} 1.7px, transparent 1.9px)`,
        size: "10px 10px",
      };
    case "pinstripe-v":
      return {
        image: `repeating-linear-gradient(90deg, ${col} 0 2px, transparent 2px 18px)`,
        size: "auto",
      };
    case "hazard":
      return {
        image: `repeating-linear-gradient(45deg, ${col} 0 12px, transparent 12px 24px)`,
        size: "auto",
      };
    case "tent":
      // Circus tent canvas: wide vertical stripes.
      return {
        image: `repeating-linear-gradient(90deg, ${col} 0 46px, transparent 46px 92px)`,
        size: "auto",
      };
    case "checker":
      // Dance-floor checkerboard.
      return {
        image: `repeating-linear-gradient(0deg, ${col} 0 34px, transparent 34px 68px), repeating-linear-gradient(90deg, ${col} 0 34px, transparent 34px 68px)`,
        size: "auto",
      };
    case "blinds":
      // Venetian-blind light, softened: wide slats with feathered
      // edges instead of hard stripes (the hard version read as
      // hazard striping across the whole page).
      return {
        image: `repeating-linear-gradient(168deg, transparent 0, ${col} 22px, ${col} 40px, transparent 68px, transparent 96px)`,
        size: "auto",
      };
    case "rain":
      // Rain streaks: thin diagonal lines, two depths, wide
      // spacing so the page reads wet rather than striped.
      return {
        image: `repeating-linear-gradient(102deg, ${col} 0 1px, transparent 1px 47px), repeating-linear-gradient(102deg, ${col} 0 1px, transparent 1px 113px)`,
        size: "auto",
      };
    case "reeds":
      // Reed stalks: vertical stems at two pitches with node
      // bands crossing them.
      return {
        image: `repeating-linear-gradient(90deg, ${col} 0 3px, transparent 3px 52px), repeating-linear-gradient(90deg, transparent 0 26px, ${col} 26px 28px, transparent 28px 83px), repeating-linear-gradient(0deg, transparent 0 132px, rgba(0, 0, 0, 0.35) 132px 136px, transparent 136px 268px)`,
        size: "auto",
      };
    case "waves":
      // Lake wave rows: offset scallop arcs.
      return {
        image: `radial-gradient(circle at 50% 0, transparent 15px, ${col} 16px, ${col} 19px, transparent 20px), radial-gradient(circle at 50% 0, transparent 15px, ${col} 16px, ${col} 19px, transparent 20px)`,
        size: "46px 27px, 46px 27px",
        position: "0 0, 23px 14px",
      };
    case "snow":
      // Falling snow: three dot sizes at different pitches.
      return {
        image: `radial-gradient(circle, ${col} 2.9px, transparent 3.6px), radial-gradient(circle, ${col} 1.9px, transparent 2.6px), radial-gradient(circle, ${col} 1.3px, transparent 2px)`,
        size: "170px 170px, 110px 110px, 64px 64px",
      };
    case "wood":
      // Wood planks: long boards with grain streaks.
      return {
        image: `repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.35) 0 2px, transparent 2px 92px), repeating-linear-gradient(90deg, ${col} 0 2px, transparent 2px 13px), repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.18) 0 1px, transparent 1px 29px)`,
        size: "auto",
      };
    case "damask":
      // Wallpaper diamonds.
      return {
        image: `repeating-linear-gradient(45deg, ${col} 0 2px, transparent 2px 34px), repeating-linear-gradient(-45deg, ${col} 0 2px, transparent 2px 34px)`,
        size: "auto",
      };
    case "rays":
      // Gig-poster sunburst from the top center.
      return {
        image: `repeating-conic-gradient(from -90deg at 50% -10%, ${col} 0deg 7deg, transparent 7deg 14deg)`,
        size: "auto",
      };
    case "cork":
      // Cork / pegboard: dense speckle grid.
      return {
        image: `radial-gradient(circle, ${col} 1.6px, transparent 2.2px), radial-gradient(circle, rgba(0, 0, 0, 0.35) 1.2px, transparent 1.8px)`,
        size: "18px 18px, 26px 26px",
      };
    case "panes":
      // Greenhouse glass panes with mullions.
      return {
        image: `linear-gradient(${col} 3px, transparent 3px), linear-gradient(90deg, ${col} 3px, transparent 3px), radial-gradient(ellipse 420px 300px at 18% 0%, rgba(190, 220, 180, 0.14), transparent 70%)`,
        size: "150px 190px, 150px 190px, auto",
      };
    case "static":
      // VHS static speckle.
      return {
        image: `radial-gradient(circle, ${col} 1px, transparent 1.5px), radial-gradient(circle, rgba(255, 255, 255, 0.5) 0.8px, transparent 1.3px)`,
        size: "9px 9px, 13px 13px",
      };
    case "fog":
      // Graveyard fog bands + moon glow.
      return {
        image: `radial-gradient(circle 90px at 82% 6%, rgba(232, 238, 228, 0.5), rgba(232, 238, 228, 0.12) 55%, transparent 72%), repeating-linear-gradient(0deg, transparent 0 120px, ${col} 150px, transparent 210px)`,
        size: "auto",
      };
    case "lightpools":
      // Stained-glass light pools on stone.
      return {
        image: `radial-gradient(ellipse 340px 240px at 14% 8%, rgba(142, 32, 48, 0.4), transparent 70%), radial-gradient(ellipse 300px 220px at 86% 22%, rgba(38, 84, 96, 0.42), transparent 70%), radial-gradient(ellipse 380px 260px at 55% 88%, rgba(201, 163, 92, 0.3), transparent 70%)`,
        size: "auto",
      };
    case "crt":
      // CRT scanlines + aperture grille.
      return {
        image: `repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.22) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255, 0, 80, 0.05) 0 1px, rgba(0, 255, 160, 0.04) 1px 2px, rgba(0, 80, 255, 0.05) 2px 3px)`,
        size: "auto",
      };
    case "halftone":
      return {
        image: `radial-gradient(circle, ${col} 2px, transparent 2.6px)`,
        size: "12px 12px",
      };
    case "stripes":
      return {
        image: `repeating-linear-gradient(45deg, ${col} 0 2px, transparent 2px 14px)`,
        size: "auto",
      };
    case "gears":
      // Steampunk gear train: two meshing gear outlines (double
      // brass rings + hub + cross spokes) on a 190px tile, pipe
      // seams at the tile edges. Pure gradients — teeth would need
      // a mask, and mask-composite is on Janitor's disabled list;
      // the rings/spokes/hub read as gears at pattern opacity.
      return {
        image: `radial-gradient(circle, ${col} 0 8px, transparent 9px), radial-gradient(circle, transparent 50px, ${col} 51px, ${col} 60px, transparent 61px), radial-gradient(circle, transparent 68px, ${col} 69px, ${col} 72px, transparent 73px), radial-gradient(circle at 100% 100%, ${col} 0 6px, transparent 7px), radial-gradient(circle at 100% 100%, transparent 34px, ${col} 35px, ${col} 42px, transparent 43px), repeating-linear-gradient(0deg, transparent 0 92px, ${col} 92px 97px, transparent 97px 190px), repeating-linear-gradient(90deg, transparent 0 92px, ${col} 92px 97px, transparent 97px 190px), repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.4) 0 4px, transparent 4px 190px), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0 4px, transparent 4px 190px)`,
        size: "190px 190px, 190px 190px, 190px 190px, 190px 190px, 190px 190px, auto, auto, auto, auto",
      };
    default: // dots
      return {
        image: `radial-gradient(circle, ${col} 1.5px, transparent 1.7px)`,
        size: "26px 26px",
      };
  }
}

/** Split a selector list on top-level commas only (commas inside
 *  :not(...) / [attr="a,b"] stay put). */
function splitSelectorList(selector: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < selector.length; i++) {
    const ch = selector[i] ?? "";
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(" || ch === "[") {
      depth++;
    } else if (ch === ")" || ch === "]") {
      depth = Math.max(0, depth - 1);
    } else if (ch === "," && depth === 0) {
      parts.push(selector.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(selector.slice(start).trim());
  return parts.filter(Boolean);
}


/** Panel surface treatments for the profile box and bio panel, translated
 *  from reference snippets into literal Janitor-safe values (no variables,
 *  no url(), no gap). "glass" uses backdrop-filter, which is not on
 *  Janitor's known disabled list but is unverified there: if Janitor
 *  strips it, the translucent background still reads as a panel. */
function panelSurfaceDecls(opts: {
  surface: string;
  bg1: string;
  bg2: string;
  angle: number;
  bgOpacity: number; // 0-100, bio panel only (box passes 100)
  borderColor: string;
  borderWidth: number;
  radius: number;
  dropShadow: string; // "none" for the bio panel
  hardShadowColor: string;
  vignetteAlpha: number; // 0-1
  ruleLinePx?: number; // ruled surface: line spacing matched to text
  ruleOffsetPx?: number;
}): Array<[string, string]> {
  const o = opts;
  const border = (style: string, width: number, color: string) =>
    `${width}px ${style} ${color}`;
  // Gradient stops carry the panel opacity too, or an opaque gradient
  // would paint over a translucent background-color (bio panel).
  const g1 = hexToRgba(o.bg1, o.bgOpacity);
  const g2 = hexToRgba(o.bg2, o.bgOpacity);
  switch (o.surface) {
    case "vignette":
      return [
        ["background-image", grad(o.angle, g1, g2)],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", o.borderWidth, o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `inset 0 0 25px rgba(0, 0, 0, ${o.vignetteAlpha})` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "glass":
      return [
        [
          "background-image",
          `linear-gradient(${o.angle}deg, ${hexToRgba(o.bg1, 62)}, ${hexToRgba(o.bg2, 48)})`,
        ],
        ["background-color", hexToRgba(o.bg1, 55)],
        ["backdrop-filter", "blur(10px)"],
        ["-webkit-backdrop-filter", "blur(10px)"],
        ["border", border("solid", Math.max(1, o.borderWidth), hexToRgba(o.borderColor, 55))],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          "inset 0 1px 0 rgba(255, 255, 255, 0.12)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "dossier":
      return [
        [
          "background-image",
          `linear-gradient(90deg, transparent 40px, rgba(176, 58, 46, 0.55) 40px, rgba(176, 58, 46, 0.55) 42px, transparent 42px), repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 4px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("dashed", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          "inset 0 0 25px rgba(0, 0, 0, 0.6)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "scrapbook":
      // Cream paper, ink border, hard offset shadow, washi-tape
      // corners and a stitched inner frame (inset rings).
      return [
        [
          "background-image",
          `linear-gradient(135deg, ${hexToRgba(o.borderColor, 0)} 0, transparent 0), radial-gradient(circle at 0 0, rgba(232, 167, 191, 0.75) 0 34px, transparent 35px), radial-gradient(circle at 100% 0, rgba(169, 196, 222, 0.7) 0 30px, transparent 31px), radial-gradient(circle, rgba(0, 0, 0, 0.05) 1px, transparent 1.6px)`,
        ],
        ["background-size", "auto, auto, auto, 22px 22px"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        ["box-shadow", `inset 0 0 0 6px ${hexToRgba(o.bg1, o.bgOpacity)}, inset 0 0 0 8px ${hexToRgba(o.borderColor, 45)}, 7px 7px 0 ${o.hardShadowColor}`],
      ];
    case "pinstripe":
      return [
        [
          "background-image",
          `repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0, rgba(255, 255, 255, 0.09) 2px, transparent 2px, transparent 14px), repeating-linear-gradient(90deg, ${hexToRgba(o.borderColor, 22)} 0, ${hexToRgba(o.borderColor, 22)} 1px, transparent 1px, transparent 28px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `inset 0 0 25px rgba(0, 0, 0, 0.55), 0 0 18px ${hexToRgba(o.borderColor, 40)}` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "victorian":
      // Double frame plus a box-shadow ring: the ring does the work of
      // outline + outline-offset, which Janitor may strip (offset-*).
      return [
        ["background-image", grad(o.angle, g1, g2)],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("double", Math.max(3, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `0 0 0 1px ${hexToRgba(o.borderColor, 65)}, inset 0 0 25px rgba(0, 0, 0, 0.55)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "headstone": {
      const arch = Math.max(28, o.radius);
      return [
        ["background-image", grad(o.angle, g1, g2)],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-top", `2px solid ${o.borderColor}`],
        ["border-radius", `${arch}px ${arch}px 8px 8px`],
        [
          "box-shadow",
          "inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 25px rgba(0, 0, 0, 0.45)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    }
    case "ruled": {
      // Ruled index card: horizontal rules spaced to the text
      // line-height, plus the red margin line.
      const line = Math.max(18, Math.round(o.ruleLinePx ?? 28));
      return [
        [
          "background-image",
          `linear-gradient(90deg, transparent 44px, rgba(200, 80, 80, 0.45) 44px, rgba(200, 80, 80, 0.45) 45px, transparent 45px), linear-gradient(transparent ${line - 1}px, ${hexToRgba(o.borderColor, 45)} ${line - 1}px, ${hexToRgba(o.borderColor, 45)} ${line}px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", `100% 100%, 100% ${line}px, 100% 100%`],
        ["background-position", `left top, left ${Math.round(o.ruleOffsetPx ?? 18)}px, left top`],
        ["background-repeat", "no-repeat, repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        ...(o.dropShadow !== "none"
          ? [["box-shadow", o.dropShadow] as [string, string]]
          : []),
      ];
    }
    case "cathedral":
      // Arched top with a stained-glass strip along the edge:
      // ruby / gold / teal / violet panes separated by dark lead
      // came, with a thin gold rule under the strip.
      return [
        [
          "background-image",
          `repeating-linear-gradient(90deg, rgba(12, 10, 12, 0.92) 0 2px, rgba(142, 32, 48, 0.88) 2px 26px, rgba(12, 10, 12, 0.92) 26px 28px, rgba(201, 163, 92, 0.88) 28px 52px, rgba(12, 10, 12, 0.92) 52px 54px, rgba(38, 84, 96, 0.88) 54px 78px, rgba(12, 10, 12, 0.92) 78px 80px, rgba(94, 58, 110, 0.88) 80px 104px), linear-gradient(${hexToRgba(o.borderColor, 70)}, ${hexToRgba(o.borderColor, 70)}), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 26px, 100% 2px, 100% 100%"],
        ["background-position", "left top, left 30px, left top"],
        ["background-repeat", "no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "110px 110px 6px 6px"],
        [
          "box-shadow",
          "inset 0 0 25px rgba(0, 0, 0, 0.5)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "arch":
      // Elliptical arch top, frosted like greenhouse glass:
      // translucent panes over a backdrop blur (same Janitor
      // caveat as the glass surface; translucent fallback).
      return [
        [
          "background-image",
          `repeating-linear-gradient(90deg, ${hexToRgba(o.borderColor, 26)} 0 2px, transparent 2px 33.4%), repeating-linear-gradient(0deg, ${hexToRgba(o.borderColor, 18)} 0 2px, transparent 2px 180px), linear-gradient(${o.angle}deg, ${hexToRgba(o.bg1, 82)}, ${hexToRgba(o.bg2, 68)})`,
        ],
        ["background-color", hexToRgba(o.bg1, 72)],
        ["backdrop-filter", "blur(6px)"],
        ["-webkit-backdrop-filter", "blur(6px)"],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "105px 105px 6px 6px"],
        [
          "box-shadow",
          "inset 0 0 25px rgba(0, 0, 0, 0.35)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "framed":
      // Border plus double inset hairlines: the double-outline look
      // faked with box-shadow rings (outline-offset is Janitor-risky).
      return [
        ["background-image", grad(o.angle, g1, g2)],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `inset 0 0 0 1px ${hexToRgba(o.borderColor, 80)}, inset 0 0 0 5px rgba(0, 0, 0, 0.18), inset 0 0 0 6px ${hexToRgba(o.borderColor, 55)}, 0 0 0 1px ${hexToRgba(o.borderColor, 45)}` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "clipped":
      // Cut corners. clip-path clips the element's own border and
      // box-shadow too, so depth comes from a drop-shadow filter,
      // which follows the clipped silhouette.
      return [
        ["background-image", grad(o.angle, g1, g2)],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "0"],
        [
          "clip-path",
          "polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)",
        ],
        ["box-shadow", "none"],
        ["filter", "drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45))"],
      ];
    case "window":
      // Retro desktop window: title-bar band across the top (accent
      // color), bevelled grey frame (light top-left, dark
      // bottom-right inset rings), faint CRT scanlines over the
      // face. Content padding is raised by callers so text clears
      // the title bar; card name plates carry the window glyphs.
      return [
        [
          "background-image",
          `linear-gradient(90deg, ${o.borderColor}, ${hexToRgba(o.borderColor, 72)}), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.07) 0 1px, transparent 1px 3px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 30px, 100% 100%, 100% 100%"],
        ["background-position", "left top, left top, left top"],
        ["background-repeat", "no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", "2px solid #dfdfdf"],
        ["border-radius", "0"],
        [
          "box-shadow",
          "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040, inset 2px 2px 0 #f4f4f4, inset -2px -2px 0 #808080" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 4px 4px 0 rgba(0, 0, 0, 0.35)"),
        ],
      ];
    case "jukebox":
      // Jukebox arch: tall rounded top, twin neon tube rings
      // (accent + teal), chrome band under the arch, warm glow
      // pooling from the top. Border color is the main neon tube.
      return [
        [
          "background-image",
          `radial-gradient(ellipse 90% 34% at 50% 0%, ${hexToRgba(o.borderColor, 38)}, transparent 70%), linear-gradient(180deg, rgba(220, 225, 235, 0.5), rgba(120, 128, 145, 0.25) 8px, transparent 14px), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0 2px, transparent 2px 10px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", 2, o.borderColor)],
        ["border-radius", "140px 140px 14px 14px"],
        [
          "box-shadow",
          `0 0 0 3px rgba(15, 94, 99, 0.9), 0 0 22px ${hexToRgba(o.borderColor, 75)}, 0 0 44px ${hexToRgba(o.borderColor, 38)}, inset 0 0 0 2px ${hexToRgba(o.borderColor, 65)}, inset 0 0 34px rgba(0, 0, 0, 0.55)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "label":
      // Apothecary bottle label: parchment face, double-ruled
      // frame, sage/amber rule bands top and bottom, aged spots.
      return [
        [
          "background-image",
          `linear-gradient(${o.borderColor}, ${o.borderColor}), linear-gradient(${o.borderColor}, ${o.borderColor}), radial-gradient(ellipse 120px 60px at 18% 88%, rgba(122, 90, 40, 0.18), transparent 70%), radial-gradient(ellipse 90px 50px at 86% 12%, rgba(122, 90, 40, 0.14), transparent 70%), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "calc(100% - 28px) 3px, calc(100% - 28px) 3px, 100% 100%, 100% 100%, 100% 100%"],
        ["background-position", "center 14px, center calc(100% - 14px), left top, left top, left top"],
        ["background-repeat", "no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "6px"],
        [
          "box-shadow",
          `inset 0 0 0 5px ${hexToRgba(o.bg1, o.bgOpacity)}, inset 0 0 0 6px ${hexToRgba(o.borderColor, 70)}, inset 0 0 26px rgba(122, 90, 40, 0.28)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 0 6px 14px rgba(0, 0, 0, 0.4)"),
        ],
      ];
    case "folder":
      // Manila case folder: tab shoulder at the top-left, paper
      // face with faint ruled lines and a red margin rule, worn
      // bottom edge. Accent is the tab/ink color.
      return [
        [
          "background-image",
          `linear-gradient(180deg, ${hexToRgba(o.borderColor, 92)}, ${hexToRgba(o.borderColor, 92)}), linear-gradient(90deg, transparent 42px, rgba(176, 58, 46, 0.5) 42px, rgba(176, 58, 46, 0.5) 44px, transparent 44px), repeating-linear-gradient(0deg, transparent 0 27px, rgba(90, 70, 40, 0.16) 27px 28px), linear-gradient(180deg, transparent 86%, rgba(90, 70, 40, 0.28))`,
        ],
        ["background-size", "46% 26px, 100% 100%, 100% 100%, 100% 100%"],
        ["background-position", "left top, left top, left 34px, left top"],
        ["background-repeat", "no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "3px 10px 4px 4px"],
        [
          "box-shadow",
          "inset 0 1px 0 rgba(255, 252, 240, 0.65), inset 0 -3px 6px rgba(90, 70, 40, 0.35)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 5px 7px 0 rgba(0, 0, 0, 0.35)"),
        ],
      ];
    case "ticket":
      // Circus ticket stub: cream stock, crimson end band,
      // perforation line with punched holes down the right side,
      // clipped corners. Accent is the crimson.
      return [
        [
          "background-image",
          `radial-gradient(circle, rgba(24, 11, 22, 0.9) 3.5px, transparent 4.5px), linear-gradient(90deg, ${o.borderColor} 0 12px, transparent 12px), repeating-linear-gradient(0deg, ${hexToRgba(o.borderColor, 65)} 0 7px, transparent 7px 14px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "14px 22px, 100% 100%, 2px 100%, 100% 100%"],
        ["background-position", "right 30px top, left top, right 36px top, left top"],
        ["background-repeat", "repeat-y, no-repeat, no-repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "4px"],
        [
          "clip-path",
          "polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)",
        ],
        ["box-shadow", "none"],
        ["filter", "drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45))"],
      ];
    case "tombstone":
      // Headstone: deep arch, weathered stone streaks and speckle,
      // moss creeping up from a plinth band at the foot.
      return [
        [
          "background-image",
          `linear-gradient(0deg, rgba(46, 74, 58, 0.85) 0 16px, rgba(46, 74, 58, 0.35) 16px 34px, transparent 58px), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.045) 0 3px, transparent 3px 17px), radial-gradient(circle, rgba(0, 0, 0, 0.3) 1.2px, transparent 1.8px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 100%, 100% 100%, 14px 14px, 100% 100%"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-top", `3px solid ${o.borderColor}`],
        ["border-radius", "170px 170px 6px 6px"],
        [
          "box-shadow",
          "inset 0 2px 0 rgba(255, 255, 255, 0.22), inset 0 0 30px rgba(0, 0, 0, 0.55), 0 10px 0 rgba(0, 0, 0, 0.4)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "stained":
      // Stained-glass window: tall arch, deep pane strip along
      // the top with lead came, colored light pooling inside.
      return [
        [
          "background-image",
          `repeating-linear-gradient(90deg, rgba(10, 8, 10, 0.95) 0 3px, rgba(142, 32, 48, 0.92) 3px 34px, rgba(10, 8, 10, 0.95) 34px 37px, rgba(201, 163, 92, 0.92) 37px 68px, rgba(10, 8, 10, 0.95) 68px 71px, rgba(38, 84, 96, 0.92) 71px 102px, rgba(10, 8, 10, 0.95) 102px 105px, rgba(94, 58, 110, 0.92) 105px 136px), radial-gradient(ellipse 70% 40% at 30% 18%, rgba(142, 32, 48, 0.28), transparent 70%), radial-gradient(ellipse 60% 36% at 78% 30%, rgba(38, 84, 96, 0.3), transparent 70%), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 34px, 100% 100%, 100% 100%, 100% 100%"],
        ["background-position", "left top, left top, left top, left top"],
        ["background-repeat", "no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "135px 135px 8px 8px"],
        [
          "box-shadow",
          `inset 0 0 0 2px rgba(10, 8, 10, 0.8), inset 0 0 34px rgba(0, 0, 0, 0.6)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "greenhouse":
      // Greenhouse glass: arched pane grid with mullions, frosted
      // translucency, leaf-shadow pools in the corners.
      return [
        [
          "background-image",
          `repeating-linear-gradient(90deg, ${hexToRgba(o.borderColor, 40)} 0 3px, transparent 3px 33.4%), repeating-linear-gradient(0deg, ${hexToRgba(o.borderColor, 30)} 0 3px, transparent 3px 190px), radial-gradient(ellipse 180px 140px at 0 100%, rgba(46, 90, 52, 0.5), transparent 70%), radial-gradient(ellipse 160px 130px at 100% 0, rgba(46, 90, 52, 0.42), transparent 70%), linear-gradient(${o.angle}deg, ${hexToRgba(o.bg1, 86)}, ${hexToRgba(o.bg2, 72)})`,
        ],
        ["background-color", hexToRgba(o.bg1, 78)],
        ["backdrop-filter", "blur(5px)"],
        ["-webkit-backdrop-filter", "blur(5px)"],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", "115px 115px 8px 8px"],
        [
          "box-shadow",
          "inset 0 0 30px rgba(0, 0, 0, 0.4)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "manor":
      // Haunted manor wall: damask wallpaper, heavy brass double
      // frame with corner rosettes, candlelit vignette.
      return [
        [
          "background-image",
          `radial-gradient(circle at 14px 14px, ${hexToRgba(o.borderColor, 85)} 0 5px, transparent 6px), radial-gradient(circle at calc(100% - 14px) 14px, ${hexToRgba(o.borderColor, 85)} 0 5px, transparent 6px), radial-gradient(circle at 14px calc(100% - 14px), ${hexToRgba(o.borderColor, 85)} 0 5px, transparent 6px), radial-gradient(circle at calc(100% - 14px) calc(100% - 14px), ${hexToRgba(o.borderColor, 85)} 0 5px, transparent 6px), repeating-linear-gradient(45deg, rgba(255, 240, 210, 0.05) 0 2px, transparent 2px 30px), repeating-linear-gradient(-45deg, rgba(255, 240, 210, 0.05) 0 2px, transparent 2px 30px), radial-gradient(ellipse 80% 46% at 50% 0%, rgba(255, 190, 110, 0.13), transparent 65%), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("double", Math.max(4, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `0 0 0 2px ${hexToRgba(o.borderColor, 55)}, inset 0 0 0 2px ${hexToRgba(o.borderColor, 40)}, inset 0 0 44px rgba(0, 0, 0, 0.72)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "poster":
      // Gig poster: black stock, accent band across the top,
      // halftone dots, hard offset shadow. Accent is the band.
      return [
        [
          "background-image",
          `linear-gradient(${o.borderColor}, ${o.borderColor}), radial-gradient(circle, rgba(255, 255, 255, 0.13) 1.8px, transparent 2.4px), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0 2px, transparent 2px 16px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 16px, 13px 13px, 100% 100%, 100% 100%"],
        ["background-position", "left top, left 20px, left top, left top"],
        ["background-repeat", "no-repeat, repeat, no-repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", "3px"],
        [
          "box-shadow",
          `7px 7px 0 ${hexToRgba(o.borderColor, 85)}` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "vhs":
      // VHS tape: heavy scanlines, a tracking-noise band low on
      // the frame, red/blue chromatic edge fringing.
      return [
        [
          "background-image",
          `linear-gradient(0deg, transparent 16%, rgba(255, 255, 255, 0.14) 19%, rgba(255, 255, 255, 0.03) 23%, transparent 27%), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.42) 0 2px, transparent 2px 5px), repeating-linear-gradient(90deg, rgba(255, 0, 60, 0.05) 0 2px, rgba(0, 180, 255, 0.05) 2px 4px, transparent 4px 6px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "2px"],
        [
          "box-shadow",
          "inset 3px 0 0 rgba(255, 0, 60, 0.35), inset -3px 0 0 rgba(0, 180, 255, 0.35), inset 0 0 34px rgba(0, 0, 0, 0.72)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "noir":
      // Rainy noir, de-striped: wet slate with one soft amber
      // streetlight pool in the top corner, a faint cool sheen
      // along the foot like light on wet pavement, and a deep
      // vignette. No slats — the blind striping read as hazard
      // stripes across every panel.
      return [
        [
          "background-image",
          `radial-gradient(ellipse 380px 240px at 88% -6%, rgba(240, 179, 92, 0.26), rgba(240, 179, 92, 0.08) 46%, transparent 72%), radial-gradient(ellipse 70% 34% at 50% 112%, rgba(160, 190, 220, 0.16), transparent 70%), linear-gradient(180deg, rgba(255, 255, 255, 0.05), transparent 18%), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-top", `2px solid ${hexToRgba(o.borderColor, 80)}`],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          "inset 0 0 44px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(240, 217, 174, 0.14)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "frost":
      // Frosted winter glass: snow cap with drip teeth along the
      // top, icy tint, pale rim light. Accent is the ice color.
      return [
        [
          "background-image",
          `radial-gradient(circle at 17px 0, rgba(240, 248, 255, 0.8) 0 8px, transparent 9px), linear-gradient(180deg, rgba(240, 248, 255, 0.78), rgba(240, 248, 255, 0.18) 16px, transparent 30px), radial-gradient(ellipse 90% 40% at 50% 0%, ${hexToRgba(o.borderColor, 34)}, transparent 70%), linear-gradient(${o.angle}deg, ${hexToRgba(o.bg1, 84)}, ${hexToRgba(o.bg2, 70)})`,
        ],
        ["background-size", "34px 14px, 100% 100%, 100% 100%, 100% 100%"],
        ["background-repeat", "repeat-x, no-repeat, no-repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, 76)],
        ["backdrop-filter", "blur(7px)"],
        ["-webkit-backdrop-filter", "blur(7px)"],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", `${Math.max(12, o.radius)}px`],
        [
          "box-shadow",
          `inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 0 30px ${hexToRgba(o.borderColor, 30)}` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "terminal":
      // CRT terminal: phosphor scanlines, a soft glow pooling
      // from the top of the tube, square corners. Accent is the
      // phosphor color.
      return [
        [
          "background-image",
          `radial-gradient(ellipse 90% 42% at 50% 0%, ${hexToRgba(o.borderColor, 20)}, transparent 70%), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.38) 0 2px, transparent 2px 5px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(1, o.borderWidth), o.borderColor)],
        ["border-radius", "3px"],
        [
          "box-shadow",
          `inset 0 0 34px ${hexToRgba(o.borderColor, 22)}, 0 0 18px ${hexToRgba(o.borderColor, 32)}` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "chalk":
      // Municipal chalkboard: slate face, dashed chalk edge,
      // one painted accent line along the top. Accent is the
      // paint color; the chalk edge stays pale.
      return [
        [
          "background-image",
          `linear-gradient(${o.borderColor}, ${o.borderColor}), radial-gradient(circle, rgba(255, 255, 255, 0.07) 1px, transparent 1.6px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 4px, 17px 17px, 100% 100%"],
        ["background-position", "left top, left top, left top"],
        ["background-repeat", "no-repeat, repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", "2px dashed rgba(232, 237, 240, 0.55)"],
        ["border-radius", "2px"],
        [
          "box-shadow",
          "inset 0 0 30px rgba(0, 0, 0, 0.45)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "neon":
      // Neon sign panel: dark face ringed by a glowing tube
      // (accent color), warm light pooling inside the ring.
      return [
        [
          "background-image",
          `radial-gradient(ellipse 88% 40% at 50% 0%, ${hexToRgba(o.borderColor, 24)}, transparent 72%), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", 2, o.borderColor)],
        ["border-radius", "18px"],
        [
          "box-shadow",
          `0 0 0 2px ${hexToRgba(o.borderColor, 32)}, 0 0 24px ${hexToRgba(o.borderColor, 68)}, inset 0 0 0 2px ${hexToRgba(o.borderColor, 42)}, inset 0 0 36px rgba(0, 0, 0, 0.55)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    case "brassplate": {
      // Riveted brass plate (steampunk): brushed sepia metal, a
      // rivet in each corner, a pressure-gauge ring bleeding off
      // the top-right corner, pipe sheen down the left edge,
      // double brass border with an inset engraved ring.
      const rivet =
        "radial-gradient(circle, #f0d488 0 2.5px, #8a6428 3.5px, rgba(0, 0, 0, 0.55) 4.5px, transparent 5.5px)";
      return [
        [
          "background-image",
          `${rivet}, ${rivet}, ${rivet}, ${rivet}, radial-gradient(circle at 100% 0, transparent 30px, rgba(232, 200, 119, 0.55) 31px, rgba(232, 200, 119, 0.55) 35px, transparent 36px), radial-gradient(circle at 100% 0, transparent 44px, rgba(232, 200, 119, 0.35) 45px, rgba(232, 200, 119, 0.35) 47px, transparent 48px), linear-gradient(90deg, rgba(0, 0, 0, 0.45), rgba(255, 220, 150, 0.16) 45%, rgba(0, 0, 0, 0.45)), repeating-linear-gradient(90deg, rgba(255, 230, 170, 0.025) 0 2px, transparent 2px 7px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "30px 30px, 30px 30px, 30px 30px, 30px 30px, auto, auto, 20px 100%, auto, auto"],
        ["background-position", "left top, right top, left bottom, right bottom, right top, right top, left top, left top, left top"],
        ["background-repeat", "no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("double", Math.max(3, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `inset 0 0 0 5px ${hexToRgba(o.bg1, o.bgOpacity)}, inset 0 0 0 6px ${hexToRgba(o.borderColor, 55)}, inset 0 0 36px rgba(0, 0, 0, 0.55)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ""),
        ],
      ];
    }
    case "parchment":
      // Baking parchment: warm cream sheet dusted with flour
      // (soft white blotches + speckle), a toasted spot or two,
      // stitched inner frame rings, oven-warm vignette. Accent
      // is the stitch/border color.
      return [
        [
          "background-image",
          `radial-gradient(ellipse 200px 100px at 12% 8%, rgba(255, 255, 255, 0.75), transparent 70%), radial-gradient(ellipse 240px 120px at 88% 92%, rgba(255, 255, 255, 0.6), transparent 70%), radial-gradient(ellipse 150px 84px at 84% 12%, rgba(160, 100, 50, 0.16), transparent 70%), radial-gradient(circle, rgba(255, 255, 255, 0.55) 1.4px, transparent 2px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "auto, auto, auto, 24px 24px, auto"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", `${o.radius}px`],
        [
          "box-shadow",
          `inset 0 0 0 6px ${hexToRgba(o.bg1, o.bgOpacity)}, inset 0 0 0 8px ${hexToRgba(o.borderColor, 45)}, inset 0 0 34px rgba(140, 85, 40, 0.28)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 0 6px 14px rgba(90, 52, 33, 0.3)"),
        ],
      ];
    case "messenger":
      // Early-2000s messenger window, genericized: glossy
      // blue-to-green title band (accent is the blue), pale
      // chat face with faint speech bubbles rising in the
      // corner, soft rounded corners. No logos or brand marks.
      return [
        [
          "background-image",
          `linear-gradient(90deg, ${o.borderColor}, rgba(58, 166, 85, 0.92)), radial-gradient(circle at 88% 82%, ${hexToRgba(o.borderColor, 16)} 0 26px, transparent 27px), radial-gradient(circle at 76% 92%, rgba(58, 166, 85, 0.16) 0 18px, transparent 19px), linear-gradient(180deg, rgba(255, 255, 255, 0.55), transparent 22%), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 30px, 100% 100%, 100% 100%, 100% 100%, 100% 100%"],
        ["background-position", "left top, left top, left top, left 30px, left top"],
        ["background-repeat", "no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", `${Math.max(12, o.radius)}px`],
        [
          "box-shadow",
          `inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 0 0 1px rgba(255, 255, 255, 0.5)` +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 0 8px 20px rgba(20, 70, 120, 0.3)"),
        ],
      ];
    case "buddylist":
      // Buddy-list window, genericized: sunny yellow title
      // band (accent is the yellow), warm paper face ruled
      // into contact rows, hard little window shadow.
      return [
        [
          "background-image",
          `linear-gradient(90deg, ${o.borderColor}, ${hexToRgba(o.borderColor, 72)}), repeating-linear-gradient(0deg, transparent 0 33px, rgba(90, 70, 20, 0.18) 33px 34px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 30px, 100% 100%, 100% 100%"],
        ["background-position", "left top, left 30px, left top"],
        ["background-repeat", "no-repeat, repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", `${Math.max(8, o.radius)}px`],
        [
          "box-shadow",
          "inset 0 1px 0 rgba(255, 255, 255, 0.8)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 5px 6px 0 rgba(90, 70, 20, 0.3)"),
        ],
      ];
    case "flower":
      // Flower-messenger window, genericized: green title
      // band (accent is the green), pale contact-list face,
      // a generic eight-petal flower blooming in the foot corner.
      return [
        [
          "background-image",
          `linear-gradient(90deg, ${o.borderColor}, ${hexToRgba(o.borderColor, 68)}), radial-gradient(circle at calc(100% - 34px) calc(100% - 62px), rgba(255, 214, 64, 0.95) 0 6px, transparent 7px), radial-gradient(circle at calc(100% - 34px) calc(100% - 80px), ${hexToRgba(o.borderColor, 55)} 0 8px, transparent 9px), radial-gradient(circle at calc(100% - 34px) calc(100% - 44px), ${hexToRgba(o.borderColor, 55)} 0 8px, transparent 9px), radial-gradient(circle at calc(100% - 52px) calc(100% - 62px), ${hexToRgba(o.borderColor, 55)} 0 8px, transparent 9px), radial-gradient(circle at calc(100% - 16px) calc(100% - 62px), ${hexToRgba(o.borderColor, 55)} 0 8px, transparent 9px), radial-gradient(circle at calc(100% - 47px) calc(100% - 75px), ${hexToRgba(o.borderColor, 40)} 0 7px, transparent 8px), radial-gradient(circle at calc(100% - 21px) calc(100% - 75px), ${hexToRgba(o.borderColor, 40)} 0 7px, transparent 8px), radial-gradient(circle at calc(100% - 47px) calc(100% - 49px), ${hexToRgba(o.borderColor, 40)} 0 7px, transparent 8px), radial-gradient(circle at calc(100% - 21px) calc(100% - 49px), ${hexToRgba(o.borderColor, 40)} 0 7px, transparent 8px), repeating-linear-gradient(0deg, transparent 0 33px, ${hexToRgba(o.borderColor, 16)} 33px 34px), ${grad(o.angle, g1, g2)}`,
        ],
        ["background-size", "100% 30px, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%"],
        ["background-position", "left top, left top, left top, left top, left top, left top, left top, left top, left top, left top, left 30px, left top"],
        ["background-repeat", "no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, repeat, no-repeat"],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", Math.max(2, o.borderWidth), o.borderColor)],
        ["border-radius", `${Math.max(10, o.radius)}px`],
        [
          "box-shadow",
          "inset 0 1px 0 rgba(255, 255, 255, 0.85)" +
            (o.dropShadow !== "none" ? `, ${o.dropShadow}` : ", 0 8px 20px rgba(20, 90, 40, 0.3)"),
        ],
      ];
    default: // solid
      return [
        ["background-image", grad(o.angle, g1, g2)],
        ["background-color", hexToRgba(o.bg1, o.bgOpacity)],
        ["border", border("solid", o.borderWidth, o.borderColor)],
        ["border-radius", `${o.radius}px`],
        ...(o.dropShadow !== "none"
          ? [["box-shadow", o.dropShadow] as [string, string]]
          : []),
      ];
  }
}

/** Split a box-shadow value on top-level commas (commas inside
 *  rgba()/calc() stay put). */
function splitShadowList(value: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i] ?? "";
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth === 0) {
      parts.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(value.slice(start).trim());
  return parts.filter(Boolean);
}

/** The signature part of a card's resting box-shadow: every layer
 *  except the plain drop shadow (panel surfaces append the drop
 *  last). Hover keeps these — VHS chromatic edge fringing, inset
 *  vignettes, frame rings, hard offsets, neon tube rings — and
 *  swaps only the drop for a deeper lift shadow. Replacing the
 *  whole shadow on hover made the signature layers vanish. */
function preservedShadowComponents(restShadow: string, dropShadow: string): string[] {
  if (!restShadow || restShadow === "none") return [];
  const parts = splitShadowList(restShadow);
  if (parts.length && parts[parts.length - 1] === dropShadow) parts.pop();
  return parts;
}

/** Fold repeat rules for the same selector (same media context)
 *  into the first rule, later declarations winning per property.
 *  Chrome/neon/polaroid overlays and the star-line order rule used
 *  to repeat selectors (.pp-top-bar-outer, .pp-cc-star-line, ...)
 *  further down the sheet; the export now carries each selector
 *  once. Cursor rules are exempt: they are emitted last on
 *  purpose so the chosen cursor beats the pointer declarations in
 *  the follow/tab/button base rules. A plain-px max-height in
 *  front of a min() max-height is a deliberate fallback pair and
 *  both halves survive the fold. */
function mergeDuplicateRules(rules: CssRule[]): CssRule[] {
  const out: CssRule[] = [];
  const firstByKey = new Map<string, CssRule>();
  for (const rule of rules) {
    if (rule.section === "Cursor") {
      out.push(rule);
      continue;
    }
    const key = `${rule.media ?? ""}|${rule.selector}`;
    const first = firstByKey.get(key);
    if (!first) {
      const copy: CssRule = { ...rule, decls: [...rule.decls] };
      firstByKey.set(key, copy);
      out.push(copy);
      continue;
    }
    for (const [prop, value] of rule.decls) {
      const fallbackPair =
        prop === "max-height" &&
        first.decls.some(
          ([p, v]) => p === prop && v !== value && (v.includes("min(") || value.includes("min(")),
        );
      if (!fallbackPair) {
        first.decls = first.decls.filter(([p]) => p !== prop);
      }
      first.decls.push([prop, value]);
    }
  }
  return out;
}

/** Moody thumbnail filters; hover restores full color. */
function imageFilterValue(name: string): string {
  switch (name) {
    case "grayscale": return "grayscale(1)";
    case "sepia": return "sepia(0.65) contrast(1.05)";
    case "contrast": return "contrast(1.25) saturate(1.15)";
    case "moody": return "grayscale(0.85) contrast(1.2) brightness(0.92)";
    default: return "none";
  }
}

/** Ambient particle overlay (atmosphere): pure-CSS falling/drifting
 *  particles over the whole profile page. Foreground layer on
 *  body:before, optional slower depth layer on body:after, both
 *  fixed, inset 0, pointer-events none — they can never block
 *  follow, options/block/report, or navigation. No images, no
 *  url(), and no "*", "/", or "~" characters, so the export stays
 *  Janitor-safe. Each layer is 2-3 gradient tiles at staggered
 *  sizes; the keyframes move background-position by exact tile
 *  multiples (one tile height vertically, whole tile widths for
 *  drift), so the loop is seamless. */
interface AtmosphereLayer {
  image: string;
  size: string;
  from: string;
  to: string;
  duration: number; // seconds
}

function atmosphereLayer(c: ProfileConfig, background: boolean): AtmosphereLayer {
  const a = c.atmosphere;
  const color = background ? a.color2 : a.color;
  // Tile heights by density; widths are half the height so a gentle
  // drift of one tile width per cycle stays a shallow diagonal.
  const heights =
    a.density === "sparse" ? [260, 240, 220] : a.density === "heavy" ? [130, 115, 100] : [180, 165, 150];
  const tiles = (background ? heights.slice(0, 2) : heights).map((h) => ({
    w: Math.round(h / 2),
    h,
  }));
  const soft = (alpha: number) => (alpha >= 100 ? color : hexToRgba(color, alpha));
  const px = (n: number) => Math.round(n * 100) / 100;
  const dot = (r: number, halo: number, x: number, y: number, alpha = 100) =>
    halo <= 2.2
      ? `radial-gradient(circle at ${x}% ${y}%, ${soft(alpha)} 0 ${px(r)}px, transparent ${px(r + halo)}px)`
      : `radial-gradient(circle at ${x}% ${y}%, ${soft(alpha)} 0 ${px(r)}px, ${soft(Math.round(alpha * 0.45))} ${px(r + halo * 0.5)}px, transparent ${px(r + halo)}px)`;
  const spots: Array<[number, number]> = background
    ? [[68, 24], [24, 62]]
    : [[22, 30], [72, 58], [44, 82]];
  let layers: string[];
  switch (a.effect) {
    case "sparkles":
      layers = spots.map(([x, y], i) => dot(background ? 0.9 : 1.3 - i * 0.2, 3.4, x, y));
      break;
    case "embers":
      layers = spots.map(([x, y], i) => dot(background ? 1.2 : 2 - i * 0.35, 5, x, y));
      break;
    case "petals":
      layers = spots.map(([x, y], i) => {
        const rx = background ? 5 : 7.5 - i * 1.2;
        const ry = Math.round(rx * 0.55 * 10) / 10;
        return `radial-gradient(ellipse ${rx}px ${ry}px at ${x}% ${y}%, ${soft(92)} 0 62%, transparent 72%)`;
      });
      break;
    case "rain": {
      const gaps = background ? [71, 113] : [43, 67, 97];
      layers = gaps.map(
        (gap) =>
          `repeating-linear-gradient(102deg, transparent 0 ${gap - 1}px, ${soft(background ? 55 : 80)} ${gap - 1}px ${gap}px, transparent ${gap}px ${gap + 23}px)`,
      );
      break;
    }
    case "fireflies":
      layers = spots.map(([x, y], i) => dot(background ? 1.4 : 2.1 - i * 0.3, 11, x, y));
      break;
    case "dust":
      layers = spots.map(([x, y], i) => dot(background ? 0.8 : 1.2 - i * 0.15, 2.2, x, y, 72));
      break;
    default: // snow
      layers = spots.map(([x, y], i) => dot(background ? 1.5 : 2.9 - i * 0.65, 1.6, x, y));
      break;
  }
  const rising = a.effect === "embers" || a.effect === "fireflies" || a.effect === "sparkles";
  const driftTiles = a.drift === "windy" ? 2 : a.drift === "gentle" ? 1 : 0;
  const starts = tiles.map((t, i) => ({
    x: Math.round(t.w * ([0.13, 0.57, 0.31][i % 3] ?? 0)),
    y: Math.round(t.h * ([0.21, 0.64, 0.42][i % 3] ?? 0)),
  }));
  const from = starts.map((s) => `${s.x}px ${s.y}px`).join(", ");
  const to = tiles
    .map((t, i) => {
      const s = starts[i] ?? { x: 0, y: 0 };
      const dx = driftTiles * t.w * (i % 2 === 0 ? 1 : -1);
      const dy = rising ? -t.h : t.h;
      return `${s.x + dx}px ${s.y + dy}px`;
    })
    .join(", ");
  const durations: Record<string, [number, number]> = {
    slow: [22, 34],
    normal: [13, 21],
    fast: [7, 11],
  };
  const rainDurations: Record<string, [number, number]> = {
    slow: [2.2, 3.4],
    normal: [1.2, 2],
    fast: [0.7, 1.1],
  };
  const pair = (a.effect === "rain" ? rainDurations : durations)[a.speed] ?? [13, 21];
  return {
    image: layers.join(", "),
    size: tiles.map((t) => `${t.w}px ${t.h}px`).join(", "),
    from,
    to,
    duration: background ? pair[1] : pair[0],
  };
}

function atmosphereDecls(
  c: ProfileConfig,
  background: boolean,
): Array<[string, string]> {
  const a = c.atmosphere;
  const layer = atmosphereLayer(c, background);
  const name = background ? "profile-atmosphere-bg" : "profile-atmosphere-fg";
  // Twinkle pulses the background layer; without a depth layer it
  // pulses the foreground instead, so the toggle always does
  // something visible.
  const twinkleHere = a.twinkle && (background || !a.depth);
  const twinkleDur = a.effect === "fireflies" || a.effect === "sparkles" ? 3.2 : 5;
  return [
    ["content", '""'],
    ["position", "fixed"],
    ["top", "0"],
    ["right", "0"],
    ["bottom", "0"],
    ["left", "0"],
    ["pointer-events", "none"],
    ["z-index", background ? "9998" : "9999"],
    ["background-image", layer.image],
    ["background-size", layer.size],
    ["background-position", layer.from],
    ["background-repeat", "repeat"],
    ["opacity", String(a.opacity / 100)],
    [
      "animation",
      `${name} ${layer.duration}s linear infinite` +
        (twinkleHere
          ? `, profile-atmosphere-twinkle ${twinkleDur}s ease-in-out infinite alternate`
          : ""),
    ],
  ];
}

/** Book-cover cycle selector fragment: positions 1-6 of every 6,
 *  written as 6n-5 … 6n (never 6n+K — "+" is a Janitor Markdown
 *  hazard — and never 6n-0, which older parsers may not accept). */
function nthChild6n(offset: number): string {
  const back = 6 - offset;
  return back === 0 ? "6n" : `6n-${back}`;
}

export function buildRules(c: ProfileConfig): CssRule[] {
  // Sanitize first: live text in a hex color field (half-typed) or a
  // cursor URL must never reach generated CSS unvalidated.
  c = ensureSanitized(c);
  const rules: CssRule[] = [];
  // One standalone rule per selector, never a combined list: Janitor's
  // customize-editor warning checker doesn't recognize a required
  // selector inside a list (".pp-mnb-container,.pp-mnb-wrapper{...}"
  // still warned ".pp-mnb-container missing", verified live
  // 2026-12-27), so every generated selector gets its own rule.
  const add = (section: string, selector: string, decls: Array<[string, string]>, media?: "mobile") => {
    const clean = decls.filter(([, v]) => v !== "");
    if (!clean.length) return;
    for (const single of splitSelectorList(selector)) {
      rules.push({ section, selector: single, decls: clean, media });
    }
  };
  const shadow = (x: number, y: number, blur: number, color: string, opacity: number) =>
    `${x}px ${y}px ${blur}px ${hexToRgba(color, opacity)}`;
  // Janitor's generated site styles beat plain label-selector rules for
  // stacked background layers (verified live 2026-12-27: bot cards kept
  // their purple gradient, profile box kept a gray corner sheen).
  // !important is Janitor's own recommended override for site defaults.
  const imp = (v: string) => `${v} !important`;

  // ---- Page
  const pageDecls: Array<[string, string]> = [
    ["background-color", c.page.bg1],
    ["color", c.page.textColor],
    ["font-family", c.page.font],
  ];
  if (c.page.bgType === "gradient") {
    pageDecls.push([
      "background-image",
      `linear-gradient(${c.page.angle}deg, ${c.page.bg1}, ${c.page.bg2} 55%, ${c.page.bg3})`,
    ]);
    pageDecls.push(["background-attachment", "fixed"]);
  } else if (c.page.bgType === "pattern") {
    const p = patternBackground(c);
    pageDecls.push(["background-image", `${p.image}, ${grad(c.page.angle, c.page.bg1, c.page.bg2)}`]);
    pageDecls.push(["background-size", p.size === "auto" ? "auto, auto" : `${p.size}, auto`]);
    if (p.position) pageDecls.push(["background-position", `${p.position}, 0 0`]);
    pageDecls.push(["background-attachment", "fixed"]);
  }
  add("Page background", "body", pageDecls);
  add("Page background", ".pp-page-background", [
    ["background-color", c.page.bg1],
    ...(c.page.bgType === "solid"
      ? []
      : [["background-image", pageDecls.find(([k]) => k === "background-image")?.[1] ?? ""]] as Array<[string, string]>),
  ]);
  add("Page background", "a", [["color", c.page.linkColor]]);
  // Ambient particle overlay over the whole page (see
  // atmosphereLayer): foreground on body:before, slower depth
  // layer on body:after. pointer-events none on both, so nothing
  // underneath loses a click.
  if (c.atmosphere.effect !== "none") {
    add("Atmosphere", "body:before", atmosphereDecls(c, false));
    if (c.atmosphere.depth) add("Atmosphere", "body:after", atmosphereDecls(c, true));
  }
  // Cursor rules are emitted at the very end of buildRules (see
  // below): the follow/tab/button base rules set cursor: pointer,
  // and a cursor rule near the top lost to them.
  if (c.page.selection) {
    // Scoped to profile content, not the whole page.
    const selDecls: Array<[string, string]> = [
      ["background-color", c.page.selectionBg],
      ["color", c.page.selectionText],
    ];
    add("Selection", ".pp-uc-background ::selection", selDecls);
    add("Selection", ".pp-cc-list-container ::selection", selDecls);
    add("Selection", ".pp-uc-about-me ::selection", selDecls);
  }
  if (c.page.scrollbar) {
    // Global by necessity: ::-webkit-scrollbar can't be scoped to the
    // profile, so visitors' whole page wears it. Off by default.
    add("Scrollbar", "::-webkit-scrollbar", [["width", "10px"], ["height", "10px"]]);
    add("Scrollbar", "::-webkit-scrollbar-track", [["background-color", c.page.scrollbarTrack]]);
    add("Scrollbar", "::-webkit-scrollbar-thumb", [
      ["background-color", c.page.scrollbarThumb],
      ["border-radius", "5px"],
      ["border", `2px solid ${c.page.scrollbarTrack}`],
    ]);
  }

  // ---- Header (navigation: restyled, never hidden or moved)
  add("Header", ".pp-top-bar-outer", [
    ["background-image", grad(c.header.angle, c.header.bg1, c.header.bg2)],
    ["background-color", c.header.bg1],
    ["border-bottom", `1px solid ${c.header.borderColor}`],
    ["color", c.header.textColor],
  ]);
  add("Header", ".pp-top-bar-logo-name", [["color", c.header.logoColor]]);
  add("Header", ".pp-top-bar-logo-sub-name", [["color", c.header.logoSubColor]]);
  add("Header", ".pp-top-bar-search", [
    ["background-color", c.header.searchBg],
    ["color", c.header.searchText],
    ["border", `1px solid ${c.header.borderColor}`],
  ]);
  add("Header", ".pp-top-bar-create-char", [
    ["background-color", c.header.createBg],
    ["background-image", "none"],
    ["color", c.header.createText],
  ]);
  add("Header", ".pp-top-bar-notifications-button", [["color", c.header.textColor]]);
  // Header chrome: a scene treatment for the top bar (and, below,
  // the footer/tabs to match). Restyle only — nothing moves,
  // hides, or relabels; window glyphs live on cards/panels, never
  // on navigation.
  const chrome = c.header.chrome;
  if (chrome === "window") {
    add("Header", ".pp-top-bar-outer", [
      ["border-bottom", "2px solid #dfdfdf"],
      ["box-shadow", "inset 0 -1px 0 #404040, inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 2px 0 rgba(0, 0, 0, 0.35)"],
    ]);
    add("Header", ".pp-top-bar-search", [
      ["border", "2px inset #808080"],
      ["border-radius", "0"],
      ["box-shadow", "inset 1px 1px 0 rgba(0, 0, 0, 0.35)"],
    ]);
    add("Header", ".pp-top-bar-create-char", [
      ["border", "2px outset #dfdfdf"],
      ["border-radius", "0"],
      ["box-shadow", "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040"],
    ]);
    add("Header", ".pp-top-bar-notifications-button", [
      ["background-color", c.header.createBg],
      ["border", "2px outset #dfdfdf"],
      ["border-radius", "0"],
      ["padding", "2px 7px"],
    ]);
    add("Header", ".pp-top-bar-logo-name", [["letter-spacing", "1px"]]);
  } else if (chrome === "neon") {
    add("Header", ".pp-top-bar-outer", [
      ["border-bottom", `2px solid ${c.header.borderColor}`],
      ["box-shadow", `0 2px 14px ${hexToRgba(c.header.borderColor, 75)}, 0 6px 30px ${hexToRgba(c.header.borderColor, 40)}`],
    ]);
    add("Header", ".pp-top-bar-logo-name", [
      ["text-shadow", `0 0 6px ${hexToRgba(c.header.logoColor, 80)}, 0 0 16px ${hexToRgba(c.header.borderColor, 80)}`],
    ]);
  } else if (chrome === "marquee") {
    // Row of marquee bulbs along the header's bottom edge.
    add("Header", ".pp-top-bar-outer", [
      ["border-bottom", `3px solid ${c.header.borderColor}`],
      ["box-shadow", `0 4px 18px ${hexToRgba(c.header.borderColor, 45)}`],
    ]);
    add("Header", ".pp-top-bar", [
      ["background-image", "radial-gradient(circle, rgba(255, 214, 130, 0.95) 0 3px, rgba(255, 170, 60, 0.35) 4px, transparent 6px)"],
      ["background-size", "26px 12px"],
      ["background-position", "left bottom"],
      ["background-repeat", "repeat-x"],
      ["padding-bottom", "16px"],
    ]);
  } else if (chrome === "tent") {
    add("Header", ".pp-top-bar-outer", [
      ["background-image", `repeating-linear-gradient(90deg, ${hexToRgba(c.header.borderColor, 55)} 0 34px, transparent 34px 68px), ${grad(c.header.angle, c.header.bg1, c.header.bg2)}`],
      ["border-bottom", `3px solid ${c.header.borderColor}`],
    ]);
  } else if (chrome === "frost") {
    add("Header", ".pp-top-bar-outer", [
      ["background-image", `linear-gradient(0deg, rgba(240, 248, 255, 0.9), rgba(240, 248, 255, 0.2) 10px, transparent 20px), ${grad(c.header.angle, c.header.bg1, c.header.bg2)}`],
      ["border-bottom", `1px solid ${c.header.borderColor}`],
      ["box-shadow", `0 4px 18px ${hexToRgba(c.header.borderColor, 40)}`],
    ]);
  } else if (chrome === "wood") {
    add("Header", ".pp-top-bar-outer", [
      ["background-image", `repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.22) 0 2px, transparent 2px 11px), repeating-linear-gradient(0deg, rgba(255, 235, 200, 0.06) 0 1px, transparent 1px 7px), ${grad(c.header.angle, c.header.bg1, c.header.bg2)}`],
      ["border-bottom", `3px solid ${c.header.borderColor}`],
      ["box-shadow", "0 6px 16px rgba(0, 0, 0, 0.45)"],
    ]);
  } else if (chrome === "frosting") {
    // Piped frosting scallops along the header's bottom edge:
    // cream half-rounds over the header gradient, berry rule
    // under them. Content padding rises so the search bar
    // clears the piping.
    add("Header", ".pp-top-bar-outer", [
      ["background-image", `radial-gradient(circle at 14px 100%, #fff6e3 0 11px, transparent 12px), ${grad(c.header.angle, c.header.bg1, c.header.bg2)}`],
      ["background-size", "28px 14px, auto"],
      ["background-position", "left bottom, left top"],
      ["background-repeat", "repeat-x, no-repeat"],
      ["border-bottom", `3px solid ${c.header.borderColor}`],
      ["box-shadow", "0 6px 16px rgba(90, 52, 33, 0.35)"],
    ]);
    add("Header", ".pp-top-bar", [["padding-bottom", "18px"]]);
  }
  // Mobile header parent (small viewports only on Janitor).
  add("Header", ".pp-top-header", [
    ["background-image", imp(grad(c.header.angle, c.header.bg1, c.header.bg2))],
    ["background-color", imp(c.header.bg1)],
    ["color", c.header.textColor],
  ]);

  // ---- Profile box. Janitor stacks three background layers (plus
  // pseudo-element sheen) over the box; plain rules lost to them live,
  // leaving a gray sheen in the corners — clear every layer hard.
  add("Profile box", ".pp-uc-background", [
    ...panelSurfaceDecls({
      surface: c.box.surface,
      bg1: c.box.bg1,
      bg2: c.box.bg2,
      angle: c.box.angle,
      bgOpacity: 100,
      borderColor: c.box.borderColor,
      borderWidth: c.box.borderWidth,
      radius: c.box.radius,
      dropShadow: shadow(0, c.box.shadowY, c.box.shadowBlur, c.box.shadowColor, c.box.shadowOpacity),
      hardShadowColor: hexToRgba(c.box.shadowColor, c.box.shadowOpacity),
      vignetteAlpha: Math.min(0.8, c.box.shadowOpacity / 100),
    }).map(([prop, value]): [string, string] => [prop, imp(value)]),
    ["color", c.box.textColor],
    ["position", "relative"],
    // Composition padding: arch/window/folder surfaces need head
    // room so content clears the arch curve / title bar / tab.
    [
      "padding",
      ["jukebox", "stained", "greenhouse", "tombstone", "headstone", "cathedral", "arch"].includes(c.box.surface)
        ? "44px 30px 28px"
        : ["window", "folder", "poster", "messenger", "buddylist", "flower"].includes(c.box.surface)
          ? "48px 26px 26px"
          : "28px 30px 26px",
    ],
    ...(c.box.ambient === "flicker"
      ? [["animation", "profile-candle-flicker 4s ease-in-out infinite"] as [string, string]]
      : c.box.ambient === "pulse"
        ? [["animation", "profile-glow-pulse 5s ease-in-out infinite"] as [string, string]]
        : []),
  ]);
  add("Profile box", ".profile-background-box-1, .profile-background-box-2, .profile-background-box-3, .profile-info-wrapper-box", [
    ["background-image", imp("none")],
    ["background-color", imp("transparent")],
    ["box-shadow", imp("none")],
    ["border", imp("none")],
    ["filter", imp("none")],
    ["backdrop-filter", imp("none")],
  ]);
  add("Profile box", ".pp-uc-background:before, .pp-uc-background:after", [
    ["background-image", imp("none")],
    ["background-color", imp("transparent")],
    ["box-shadow", imp("none")],
  ]);
  const boxCaptions: Record<string, string> = {
    window: "\u25a6 PROFILE",
    messenger: "\uD83E\uDD8B PROFILE \u00b7 ONLINE",
    buddylist: "\uD83C\uDFC3 BUDDY LIST",
    flower: "\uD83C\uDF3C CONTACT LIST",
  };
  if (boxCaptions[c.box.surface]) {
    // Title-bar caption + window glyphs, on the profile panel
    // only (never on Janitor navigation). Messenger captions
    // are generic emoji, never a brand logo.
    add("Profile box", ".pp-uc-background:before", [
      ["content", `"${boxCaptions[c.box.surface]}"`],
      ["position", "absolute"],
      ["top", "5px"],
      ["left", "12px"],
      ["color", c.box.surface === "buddylist" ? "#3a2c00" : "#ffffff"],
      ["font-family", c.box.surface === "window" ? fontValue("VT323") : fontValue("DM Sans")],
      ["font-size", "15px"],
      ["font-weight", "700"],
      ["letter-spacing", "1.5px"],
      ["pointer-events", "none"],
      ["z-index", "5"],
    ]);
    add("Profile box", ".pp-uc-background:after", [
      ["content", '"\u2014  \u25a1  \u2715"'],
      ["position", "absolute"],
      ["top", "4px"],
      ["right", "12px"],
      ["color", c.box.surface === "buddylist" ? "#3a2c00" : "#ffffff"],
      ["font-family", c.box.surface === "window" ? fontValue("VT323") : fontValue("DM Sans")],
      ["font-size", "15px"],
      ["pointer-events", "none"],
      ["z-index", "5"],
    ]);
  }

  if (c.box.surface === "parchment") {
    // Cookie and cake corners on the parchment profile sheet.
    // Decorative only: pointer-events none, nothing interactive
    // underneath is covered for long (corners of the sheet).
    add("Profile box", ".pp-uc-background:before", [
      ["content", '"\\1F36A"'],
      ["position", "absolute"],
      ["top", "-14px"],
      ["right", "20px"],
      ["font-size", "36px"],
      ["transform", "rotate(12deg)"],
      ["filter", "drop-shadow(0 4px 6px rgba(90, 52, 33, 0.4))"],
      ["pointer-events", "none"],
      ["z-index", "5"],
    ]);
    add("Profile box", ".pp-uc-background:after", [
      ["content", '"\\1F370"'],
      ["position", "absolute"],
      ["bottom", "-12px"],
      ["left", "20px"],
      ["font-size", "34px"],
      ["transform", "rotate(-8deg)"],
      ["filter", "drop-shadow(0 4px 6px rgba(90, 52, 33, 0.4))"],
      ["pointer-events", "none"],
      ["z-index", "5"],
    ]);
  }

  // ---- Avatar
  const avatarRadius =
    c.avatar.shape === "circle" || c.avatar.shape === "oval"
      ? "50%"
      : c.avatar.shape === "square"
        ? "4px"
        : c.avatar.shape === "arch"
          ? "60px 60px 6px 6px"
          : "18%";
  add("Avatar", ".pp-uc-avatar", [
    ["border-radius", avatarRadius],
    ["border", `${c.avatar.borderWidth}px ${c.avatar.borderStyle} ${c.avatar.borderColor}`],
    ["box-shadow", c.avatar.glowBlur > 0 ? `0 0 ${c.avatar.glowBlur}px ${hexToRgba(c.avatar.glowColor, 55)}` : "none"],
    ["object-fit", "cover"],
    ...(c.avatar.imageFilter !== "none"
      ? [
          ["filter", imageFilterValue(c.avatar.imageFilter)] as [string, string],
          ["transition", "filter 0.25s ease"] as [string, string],
        ]
      : []),
  ]);
  if (c.avatar.imageFilter !== "none") {
    add("Avatar", ".pp-uc-avatar:hover", [["filter", "none"]]);
  }
  add("Avatar", ".pp-uc-avatar-container", [
    ["width", `${c.avatar.shape === "oval" ? Math.round(c.avatar.size * 0.82) : c.avatar.size}px`],
    ["height", `${c.avatar.shape === "oval" ? Math.round(c.avatar.size * 1.18) : c.avatar.size}px`],
    ["flex-shrink", "0"],
  ]);
  if (c.avatar.shape === "oval" || c.avatar.shape === "arch") {
    add("Avatar", ".pp-uc-avatar", [["height", "100%"], ["width", "100%"]]);
  }

  // ---- Username
  const u = c.username;
  const usernameDecls: Array<[string, string]> = [
    ["font-family", u.font],
    ["font-size", `${u.size}px`],
    ["font-weight", String(u.weight)],
    ["letter-spacing", `${u.spacing / 10}px`],
    ["text-transform", u.transform],
    ["font-style", u.italic ? "italic" : "normal"],
    ["line-height", "1.15"],
  ];
  if (u.effect === "foil") {
    // Gold-foil gradient text; the solid color below is the fallback
    // where background-clip: text is unsupported.
    const stops = u.useGrad3
      ? `${u.grad1}, ${u.grad2} 55%, ${u.grad3}`
      : `${u.grad1}, ${u.grad2}`;
    usernameDecls.push(["background-image", `linear-gradient(${u.gradAngle}deg, ${stops})`]);
    if (u.animate) {
      usernameDecls.push(["background-size", "200% auto"]);
      usernameDecls.push(["animation", "profile-name-shine 6s linear infinite"]);
    }
    usernameDecls.push(["-webkit-background-clip", "text"]);
    usernameDecls.push(["background-clip", "text"]);
    usernameDecls.push(["-webkit-text-fill-color", "transparent"]);
    usernameDecls.push(["color", u.grad2]); // fallback where clip is unsupported
  } else {
    usernameDecls.push(["color", u.color]);
    if (u.effect === "engraved") {
      usernameDecls.push([
        "text-shadow",
        "0 -1px 0 rgba(0, 0, 0, 0.75), 0 1px 0 rgba(255, 255, 255, 0.16)",
      ]);
    } else if (u.effect === "neon" || u.glowBlur > 0) {
      // Layered glow: a tight bright core plus a wide halo (neon sign).
      const blur = u.glowBlur > 0 ? u.glowBlur : 14;
      usernameDecls.push([
        "text-shadow",
        `0 0 ${Math.max(2, Math.round(blur / 3))}px ${hexToRgba(u.glowColor, 85)}, 0 0 ${blur}px ${hexToRgba(u.glowColor, 60)}, 0 0 ${Math.round(blur * 1.8)}px ${hexToRgba(u.glowColor, 35)}`,
      ]);
    }
  }
  if (u.hoverEffect !== "none") {
    usernameDecls.push(["transition", "letter-spacing 0.2s ease, transform 0.2s ease, text-shadow 0.2s ease"]);
  }
  if (u.bottomRule) {
    // Heading treatment: a quiet rule under the name.
    usernameDecls.push(["padding-bottom", "10px"]);
    usernameDecls.push(["border-bottom", u.ruleStyle === "double" ? `3px double ${u.ruleColor}` : `1px solid ${u.ruleColor}`]);
    usernameDecls.push(["margin-bottom", "6px"]);
  }
  add("Username", ".pp-uc-title", usernameDecls);
  if (c.box.ambient === "cursor") {
    add("Username", ".pp-uc-title:after", [
      // Blinking block cursor after the name (retro terminal).
      ["content", '" \u258c"'],
      ["color", u.effect === "foil" ? u.grad2 : u.color],
      ["-webkit-text-fill-color", u.effect === "foil" ? u.grad2 : u.color],
      // Solid at rest: if @keyframes were ever stripped, the
      // block simply stays lit instead of vanishing. (Verified
      // live 2026-12-27: Janitor keeps the keyframes and the
      // blink runs.)
      ["opacity", "1"],
      ["animation", "profile-rec-blink 1.1s steps(1) infinite"],
    ]);
  }
  if (c.box.ambient === "blink") {
    add("Username", ".pp-uc-title:after", [
      // VHS camcorder overlay: blinking dot plus REC in mono.
      ["content", '" \u25cf REC"'],
      ["color", "#e05252"],
      ["-webkit-text-fill-color", "#e05252"],
      ["font-family", fontValue("Courier Prime")],
      ["font-size", "16px"],
      ["font-weight", "700"],
      ["letter-spacing", "2px"],
      ["vertical-align", "top"],
      // Solid red at rest, blinking via keyframes (verified
      // live on Janitor 2026-12-27 — keyframes are kept). If
      // they were ever stripped, REC stays solid, never gone.
      ["opacity", "1"],
      ["animation", "profile-rec-blink 1.2s steps(1) infinite"],
    ]);
  }
  if (u.hoverEffect === "chromatic" && u.effect !== "foil") {
    // Spooky chromatic split. Skipped for foil: text-shadow shows
    // through transparent clipped text and muddies it.
    add("Username", ".pp-uc-title:hover", [
      ["text-shadow", "-2px 0 rgba(255, 0, 60, 0.55), 2px 0 rgba(0, 229, 255, 0.55)"],
      ["letter-spacing", `${u.spacing / 10 + 1.5}px`],
    ]);
  } else if (u.hoverEffect === "crooked") {
    add("Username", ".pp-uc-title:hover", [["transform", "rotate(-1.5deg)"]]);
  }

  // ---- Stats
  add("Stats", ".pp-uc-followers-count", [
    ["font-family", c.stats.font],
    ["font-size", `${c.stats.size}px`],
    ["color", c.stats.color],
  ]);
  add("Stats", ".pp-uc-followers-count span:nth-of-type(1)", [
    ["color", c.stats.numberColor],
    ["font-weight", "700"],
  ]);
  add("Stats", ".pp-uc-member-since", [
    ["font-family", c.stats.font],
    ["font-size", `${Math.max(11, c.stats.size - 2)}px`],
    ["color", c.stats.memberColor],
  ]);

  // ---- Bio panel
  add("Bio panel", ".pp-uc-about-me", [
    ...panelSurfaceDecls({
      surface: c.bio.surface,
      bg1: c.bio.bg,
      bg2: c.bio.bg,
      angle: 180,
      bgOpacity: c.bio.bgOpacity,
      borderColor: c.bio.borderColor,
      borderWidth: c.bio.borderWidth,
      radius: c.bio.radius,
      dropShadow: "none",
      hardShadowColor: c.bio.borderColor,
      vignetteAlpha: 0.28,
      ruleLinePx: (c.bio.size * c.bio.lineHeight) / 100,
      ruleOffsetPx: c.bio.padding,
    }),
    [
      "padding",
      ["window", "folder", "poster", "messenger", "buddylist", "flower"].includes(c.bio.surface)
        ? `${c.bio.padding + 26}px ${c.bio.padding}px ${c.bio.padding}px`
        : c.bio.surface === "ticket"
          ? `${c.bio.padding}px ${c.bio.padding + 30}px ${c.bio.padding}px ${c.bio.padding + 6}px`
        : ["jukebox", "stained", "greenhouse", "tombstone", "headstone", "cathedral", "arch"].includes(c.bio.surface)
          ? `${c.bio.padding + 18}px ${c.bio.padding}px ${c.bio.padding}px`
          : `${c.bio.padding}px`,
    ],
    ["position", "relative"],
    ["color", c.bio.textColor],
    // The dossier surface is a typed file: mono ink regardless of the
    // bio font picker.
    ["font-family", c.bio.surface === "dossier" ? fontValue("Courier Prime") : c.bio.font],
    ["font-size", `${c.bio.size}px`],
    ["line-height", String(c.bio.lineHeight / 100)],
  ]);
  const bioCaptions: Record<string, string> = {
    window: "\u25a6 README.TXT",
    messenger: "\uD83E\uDD8B MESSAGE",
    buddylist: "\uD83C\uDFC3 AWAY MESSAGE",
    flower: "\uD83C\uDF3C PETAL!",
  };
  if (bioCaptions[c.bio.surface]) {
    add("Bio panel", ".pp-uc-about-me:before", [
      ["content", `"${bioCaptions[c.bio.surface]}"`],
      ["position", "absolute"],
      ["top", "5px"],
      ["left", "12px"],
      ["color", c.bio.surface === "buddylist" ? "#3a2c00" : "#ffffff"],
      ["font-family", c.bio.surface === "window" ? fontValue("VT323") : fontValue("DM Sans")],
      ["font-size", "14px"],
      ["font-weight", "700"],
      ["letter-spacing", "1.5px"],
      ["pointer-events", "none"],
    ]);
    add("Bio panel", ".pp-uc-about-me:after", [
      ["content", '"\u2014  \u25a1  \u2715"'],
      ["position", "absolute"],
      ["top", "4px"],
      ["right", "12px"],
      ["color", c.bio.surface === "buddylist" ? "#3a2c00" : "#ffffff"],
      ["font-family", c.bio.surface === "window" ? fontValue("VT323") : fontValue("DM Sans")],
      ["font-size", "14px"],
      ["pointer-events", "none"],
    ]);
  }
  add("Bio panel", ".pp-uc-about-me a", [
    ["color", c.bio.linkColor],
    ...(c.bio.surface === "victorian"
      ? [["display", "inline-block"] as [string, string], ["transition", "transform 0.15s ease"] as [string, string]]
      : []),
  ]);
  if (c.bio.surface === "victorian") {
    add("Bio panel", ".pp-uc-about-me a:hover", [["transform", "rotate(-1.5deg)"]]);
  }
  add("Bio panel", ".pp-uc-about-me p", [["margin-top", "0"], ["margin-bottom", "0.8em"]]);
  if (c.bio.dropCap) {
    // Drop cap on the first bio paragraph. If the bio opens with a
    // heading or list, the first paragraph still gets it.
    add("Bio panel", ".pp-uc-about-me p:first-of-type::first-letter", [
      ["float", "left"],
      ["font-family", c.bio.dropCapFont],
      ["font-size", `${c.bio.dropCapSize}px`],
      ["font-weight", "700"],
      ["line-height", "0.85"],
      ["padding", "4px 10px 0 0"],
      ["color", c.bio.dropCapColor],
    ]);
  }
  if (c.username.hoverEffect === "chromatic") {
    add("Bio panel", ".pp-uc-about-me a:hover", [
      ["text-shadow", "-1.5px 0 rgba(255, 0, 60, 0.5), 1.5px 0 rgba(0, 229, 255, 0.5)"],
    ]);
  }

  // ---- Follow / options. Follow may be relabeled (see below); options —
  // block/report live behind it — is restyled only, never hidden or moved.
  const b = c.buttons;
  // Gloss insets ride through hover; only the drop deepens.
  const glossInsets =
    "inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -8px 14px rgba(0, 0, 0, 0.35)";
  add("Follow & options buttons", ".pp-uc-follow-button", [
    ["background-image", grad(b.angle, b.followBg1, b.followBg2)],
    ["background-color", b.followBg1],
    ["border", `${b.borderWidth}px solid ${b.borderColor}`],
    ["border-radius", `${b.radius}px`],
    ["color", b.textColor],
    ["font-family", b.font],
    ["font-size", `${b.size}px`],
    ["font-weight", String(b.weight)],
    ["letter-spacing", `${b.spacing / 10}px`],
    ["text-transform", b.transform],
    ["padding", "10px 26px"],
    ["cursor", "pointer"],
    ["transition", "transform 0.15s ease, box-shadow 0.15s ease"],
    ...(b.gloss
      ? [["box-shadow", `${glossInsets}, 0 4px 12px rgba(0, 0, 0, 0.45)`] as [string, string]]
      : []),
  ]);
  add("Follow & options buttons", ".pp-uc-follow-button:before", [
    ["background-image", "none"],
    ["background-color", "transparent"],
  ]);
  add("Follow & options buttons", ".profile-uc-follow-text", [["color", b.textColor]]);
  // Follow relabel: hide Janitor's word, show the themed one as generated
  // content. The button itself stays visible, in place, and clickable;
  // screen readers still announce Follow/Following. State is read from
  // data-following / aria-pressed when Janitor exposes them; with neither,
  // the follow label simply shows in both states. A label impersonating
  // block/report is never emitted (the UI flags it and blocks export).
  const followLabel = cleanFollowLabel(b.followLabel);
  const followingLabel = cleanFollowLabel(b.followingLabel);
  const labelOk = (t: string) => t !== "" && !isDangerousFollowLabel(t);
  if (labelOk(followLabel) || labelOk(followingLabel)) {
    const cssString = (t: string) =>
      `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
    const pseudoDecls = (t: string): Array<[string, string]> => [
      ["content", cssString(t)],
      ["color", b.textColor],
      ["font-family", b.font],
      ["font-size", `${b.size}px`],
      ["font-weight", String(b.weight)],
      ["letter-spacing", `${b.spacing / 10}px`],
      ["text-transform", b.transform],
    ];
    if (labelOk(followLabel) && labelOk(followingLabel)) {
      add("Follow & options buttons", ".pp-uc-follow-button .profile-uc-follow-text", [
        ["display", "none"],
      ]);
    } else if (labelOk(followLabel)) {
      add(
        "Follow & options buttons",
        '.pp-uc-follow-button:not([data-following="true"]):not([aria-pressed="true"]) .profile-uc-follow-text',
        [["display", "none"]],
      );
    } else {
      add(
        "Follow & options buttons",
        '.pp-uc-follow-button[data-following="true"] .profile-uc-follow-text, .pp-uc-follow-button[aria-pressed="true"] .profile-uc-follow-text',
        [["display", "none"]],
      );
    }
    if (labelOk(followLabel)) {
      add("Follow & options buttons", ".pp-uc-follow-button:after", pseudoDecls(followLabel));
    }
    if (labelOk(followingLabel)) {
      add(
        "Follow & options buttons",
        '.pp-uc-follow-button[data-following="true"]:after, .pp-uc-follow-button[aria-pressed="true"]:after',
        pseudoDecls(followingLabel),
      );
    } else if (labelOk(followLabel)) {
      // Following keeps Janitor's word: drop the themed label in that state.
      add(
        "Follow & options buttons",
        '.pp-uc-follow-button[data-following="true"]:after, .pp-uc-follow-button[aria-pressed="true"]:after',
        [["content", "none"]],
      );
    }
  }
  if (b.hoverLift) {
    add("Follow & options buttons", ".pp-uc-follow-button:hover", [
      ["transform", "translateY(-1px)"],
      [
        "box-shadow",
        b.gloss
          ? `${glossInsets}, 0 6px 16px ${hexToRgba(b.followBg2, 55)}`
          : `0 6px 16px ${hexToRgba(b.followBg2, 55)}`,
      ],
    ]);
  }
  add("Follow & options buttons", ".pp-uc-options-menu", [
    ["background-color", b.optionsBg],
    ["border", `1px solid ${b.optionsBorder}`],
    ["border-radius", `${b.radius}px`],
    ["color", b.optionsText],
    ["cursor", "pointer"],
    ["padding", "10px 14px"],
  ]);

  // ---- Tabs
  add("Tabs", ".pp-tabs-button", [
    ["background-color", c.tabs.bg],
    ["color", c.tabs.textColor],
    ["border-radius", `${c.tabs.radius}px`],
    ["font-family", c.tabs.font],
    ["font-size", `${c.tabs.size}px`],
    ["letter-spacing", `${c.tabs.spacing / 10}px`],
    ["text-transform", c.tabs.transform],
    ["padding", "8px 20px"],
    ["cursor", "pointer"],
  ]);
  add("Tabs", '.pp-tabs-button[aria-selected="true"]', [
    ["background-color", c.tabs.selectedBg],
    ["color", c.tabs.selectedText],
  ]);
  add("Tabs", ".pp-tabs-indicator", [["background-color", c.tabs.indicatorColor]]);

  // ---- Character controls
  add("Character controls", ".pp-pg-total", [
    ["background-color", c.controls.totalBg],
    ["background-image", "none"],
    ["border-radius", `${c.controls.radius}px`],
    ["color", c.controls.totalText],
    ["padding", "8px 16px"],
  ]);
  add("Character controls", ".pp-pg-total:before", [
    ["background-image", "none"],
    ["background-color", "transparent"],
  ]);
  add("Character controls", ".pp-fl-search-input", [
    ["background-color", c.controls.inputBg],
    ["color", c.controls.inputText],
    ["border", `1px solid ${c.controls.inputBorder}`],
    ["border-radius", `${c.controls.radius}px`],
    ["padding", "9px 14px"],
  ]);
  add("Character controls", ".pp-fl-filter-button", [
    ["background-color", c.controls.filterBg],
    ["color", c.controls.filterText],
    ["border", `1px solid ${c.controls.inputBorder}`],
    ["border-radius", `${c.controls.radius}px`],
    ["padding", "9px 16px"],
    ["cursor", "pointer"],
  ]);

  // ---- Bot cards. Janitor paints the card through three stacked
  // gradient layers (.pp-cc-gradient-1/2/3) over the wrapper; plain
  // rules lost to them live and the cards stayed purple, spine and all.
  // Clear every layer with !important, and put the theme background on
  // the wrapper the same way.
  //
  // Book style is an archival object, not a colored square. Live DOM
  // (verified 2026-12-27): .pp-cc-list-container is a 4-column grid,
  // cards ~325px wide and ~950px tall because the description drives
  // the height; .pp-cc-wrapper elements are siblings (bare
  // :nth-child, never a descendant pattern), overflow visible, and
  // the children run gradient layers (opacity 0), name (top band —
  // already the cover-title position), portrait avatar, chats ribbon
  // overlapping the avatar's top-right past the card edge, creator,
  // description, star line, tags, tokens. Links only, no buttons.
  //
  // Anatomy, front-on: a wide banded spine with gilt ornament dots
  // and a hinge groove; aged leather (mottling, cloth weave, worn
  // edges, candlelit top glow); a double gilt frame with corner
  // brackets (wrapper pseudo-elements, pointer-events none); title
  // as cover type at the top; matted cover art; catalog-label
  // tags; author line and archive token line at the
  // foot. The page block is what sells it: cream ruled fore-edge and
  // bottom edge inside the silhouette, plus hard offset shadows
  // (page block, then back board) so the book has thickness. The
  // three gradient layers are reused, not just cleared: -1 is the
  // endpaper/sheen flash as the cover opens, -2 the ribbon bookmark
  // hanging from the top, -3 the page-corner fold that grows on
  // hover. The cover IS the wrapper — Janitor serves one card
  // element, so there is no separate cover board in the DOM, and
  // tilting the whole wrapper only read as a tilt, never an
  // opening. Swinging the description page in over the cover
  // read wrong too: hinged at the spine, a page settling flat
  // travels left-to-right and emerges through the cover plane —
  // the opposite of opening (live feedback, twice). Opening a
  // book is the cover's fore-edge travelling right-to-left
  // around the spine hinge, revealing a stationary page beneath.
  // So spread mode builds the board Janitor doesn't serve:
  // gradient layer -1 becomes the front board's leather face
  // (inset clear of spine and page block, contents above it),
  // and on hover/focus the board, gilt frame, and every cover
  // content — title, plate, star line, tags, author, tokens —
  // swing together around the spine hinge to edge-on
  // (rotateY 0 → -86deg, fore-edge toward the viewer and
  // travelling right-to-left), fading only at the end of the
  // swing. The description page never moves: flat under the
  // board, filling almost the entire card, it is uncovered
  // right-to-left as the board vacates it, so it never opens
  // through the cover. Spine and page block stay put — they
  // are the book the board opens from. All 3D
  // is perspective() inside each transform — no parent
  // perspective, no preserve-3d, no translateZ — so overflow
  // flattening and stacking contexts can't bury the page, and
  // hover selectors double the wrapper class so they beat the
  // nth-child lean/leather rules outright.
  //
  // Proportions need demotion, stated in the UI: live descriptions
  // (sometimes with embedded images) and long tag rows cannot sit
  // on a ~2:3 cover, so tags clamp to two catalog rows and the
  // description becomes the book's page — absolutely positioned
  // inside the silhouette, transparent at rest under the cover
  // board, filling almost the whole card and revealed as the
  // board swings away (transform/opacity transitions, no
  // keyframes for Janitor to strip).
  // Nothing in flow changes size on hover, so the book never grows
  // tall, the shelf row never shifts, and neighboring books never
  // move (in-flow expansion did all three, and read as a shift
  // rather than an opening). The closed cover therefore shows no
  // blurb in spread/flip mode; lift mode keeps a clamped blurb.
  // Two open
  // modes: "spread" swings the cover board and its contents
  // right-to-left off the spine hinge, revealing the full-card
  // description page stationary beneath;
  // "flip" turns the whole book over to a back-cover blurb — every
  // known child counter-rotates rotateY(-180deg) with the same
  // duration/easing as the wrapper, so text is never mirrored and
  // stays readable through the turn, while the spine ends up on
  // the right like a real back cover. (A child Janitor adds later
  // that we don't know about would mirror in flip mode; spread is
  // the safer mode, and the UI says so.) The opened page stays
  // inside the book's own silhouette, so it never covers a
  // neighbor's links.
  // Fallback if Janitor strips 3D/pseudo/clip-path: the cover
  // board and contents still fade out on hover and the page
  // fades in flat beneath where they were (opacity + z-index),
  // and the
  // spine, page
  // block, thickness shadows, frame colors, and cover typography
  // are plain backgrounds/shadows and still read as a book.
  // Spacing is margins and the lobotomized-owl selector, never gap
  // (disabled on Janitor).
  const k = c.cards;
  const book = k.style === "book";
  const polaroid = k.style === "polaroid";
  const shelved = book && k.shelf;
  const spine = Math.min(44, Math.max(22, k.spineWidth));
  const gilt = k.giltColor;
  // (bookFlip is a legacy field; the spread cover swing
  // angle is fixed — see the anatomy note above.)
  const openMode = book && ["spread", "flip", "lift"].includes(k.bookOpenMode) ? k.bookOpenMode : "lift";
  const opens = book && openMode !== "lift";
  const openH = Math.min(420, Math.max(180, k.bookOpenHeight));
  const bookW = Math.min(330, Math.max(205, k.bookWidth));
  // Ink for the opened page: whichever of archival brown / parchment
  // reads better on the user's page color.
  const pageInk =
    (contrastRatio("#2c1d12", k.pageColor) ?? 0) >= (contrastRatio("#f3e5cf", k.pageColor) ?? 0)
      ? "#2c1d12"
      : "#f3e5cf";
  // One duration/easing for wrapper + counter-rotated children in
  // flip mode, so their net orientation stays front-facing.
  const turn = openMode === "flip" ? "0.65s cubic-bezier(0.2, 0.7, 0.25, 1)" : "0.6s cubic-bezier(0.2, 0.7, 0.25, 1)";
  const spread = openMode === "spread";
  // Spread cover swing: one duration/easing for the board and
  // every cover content so they move as a single board around
  // the spine hinge. Slow enough that the fore-edge's
  // right-to-left travel is unmistakable, easing spread across
  // the swing rather than front-loaded.
  const swing = "0.85s cubic-bezier(0.3, 0.55, 0.25, 1)";
  const swingTransform = "perspective(1100px) rotateY(-86deg)";
  const pageW = book && k.pageEdges ? 14 : 0; // fore-edge page block
  const pageH = book && k.pageEdges ? 11 : 0; // bottom page block
  if (book) {
    // Perspective for the hinge-open hover. The shelf container is
    // the bookcase interior (wood grain, dark uprights, top shadow);
    // each book carries its own plank (below), because a fixed-period
    // repeating backdrop can't know the live row height and its lines
    // cut through cards.
    add("Bot cards — shelf", ".pp-cc-list-container", [
      // More, narrower columns than Janitor's fixed grid, so books
      // sit at book size instead of filling a ~325px column.
      // grid-template-columns is not on Janitor's known disabled
      // list, but it is unverified live: if Janitor strips it, the
      // fixed columns return and each book's max-width (below)
      // still caps it inside its column, centered, with wider
      // gaps between books. The mock uses the same rule, so it
      // doesn't promise columns the export can't ask for.
      ["grid-template-columns", imp("repeat(auto-fill, minmax(210px, 1fr))")],
      ...(shelved
        ? ([
            [
              "background-image",
              imp(
                "linear-gradient(180deg, rgba(0, 0, 0, 0.55), transparent 120px), linear-gradient(90deg, rgba(0, 0, 0, 0.6), transparent 30px, transparent calc(100% - 30px), rgba(0, 0, 0, 0.6)), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.022) 0, rgba(255, 255, 255, 0.022) 2px, transparent 2px, transparent 9px), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.16) 0, rgba(0, 0, 0, 0.16) 1px, transparent 1px, transparent 46px)",
              ),
            ],
            ["background-color", imp(k.shelfBg)],
            ["border", `1px solid ${k.shelfEdge}`],
            ["border-radius", "8px"],
            ["box-shadow", "inset 0 26px 32px -18px rgba(0, 0, 0, 0.9), inset 0 -16px 24px -14px rgba(0, 0, 0, 0.75)"],
            ["padding", "20px 16px 32px 16px"],
          ] as Array<[string, string]>)
        : []),
    ]);
  }
  // Shelf plank under each book: unblurred offset shadows paint a
  // solid strip (lit top edge, wood face, dark underside) exactly
  // beneath the card, plus a cast shadow onto the shelf back.
  // margin-bottom reserves room so planks never overlap the next row.
  const plank = `0 3px 0 rgba(255, 235, 200, 0.10), 0 12px 0 ${k.shelfEdge}, 0 15px 0 rgba(0, 0, 0, 0.6), -14px 28px 26px -12px rgba(0, 0, 0, 0.6), 0 26px 20px -6px rgba(0, 0, 0, 0.65)`;
  const plankHover = `0 15px 0 rgba(255, 235, 200, 0.10), 0 24px 0 ${k.shelfEdge}, 0 27px 0 rgba(0, 0, 0, 0.6), -18px 40px 30px -12px rgba(0, 0, 0, 0.65), 0 38px 24px -6px rgba(0, 0, 0, 0.7)`;
  const hingeShadow = `inset ${spine + 10}px 0 20px -10px rgba(0, 0, 0, 0.8), inset -8px 0 12px -6px rgba(0, 0, 0, 0.65)`;
  const wornEdges =
    "inset 0 1px 0 rgba(255, 240, 210, 0.14), inset 0 -2px 3px rgba(0, 0, 0, 0.55), inset 2px 0 3px rgba(255, 240, 210, 0.07), inset 0 0 34px rgba(0, 0, 0, 0.5)";
  // Thickness: hard offsets past the silhouette — page block first,
  // then the back board — growing as the book is pulled out.
  const thickness = `5px 5px 0 ${hexToRgba(k.pageColor, 88)}, 9px 9px 0 ${k.borderColor}`;
  const thicknessHover = `8px 8px 0 ${hexToRgba(k.pageColor, 92)}, 14px 14px 0 ${k.borderColor}`;
  /** Layered archival cover. background-size/position/repeat confine
   *  the spine and page-block layers to their strips; the leather
   *  layers cover the whole board. Parameterized so the mobile rules
   *  can repaint with a narrower spine and page block. */
  const bookBackground = (
    cover1: string,
    cover2: string,
    spineColor: string,
    spineW: number,
    pgW: number,
    pgH: number,
  ) => {
    const layers: Array<[string, string, string, string]> = [];
    if (pgW > 0) {
      // Fore-edge: individual page lines over aged cream, shadowed
      // where the cover board overhangs it.
      layers.push([
        "repeating-linear-gradient(180deg, rgba(96, 74, 44, 0.42) 0, rgba(96, 74, 44, 0.42) 1px, transparent 1px, transparent 3px)",
        `${pgW}px 100%`,
        "right top",
        "no-repeat",
      ]);
      layers.push([
        `linear-gradient(90deg, rgba(52, 34, 16, 0.65) 0, ${k.pageColor} 22%, ${hexToRgba(k.pageColor, 82)} 78%, rgba(110, 86, 52, 0.75) 100%)`,
        `${pgW}px 100%`,
        "right top",
        "no-repeat",
      ]);
    }
    if (pgH > 0) {
      layers.push([
        "repeating-linear-gradient(90deg, rgba(96, 74, 44, 0.42) 0, rgba(96, 74, 44, 0.42) 1px, transparent 1px, transparent 3px)",
        `100% ${pgH}px`,
        "left bottom",
        "no-repeat",
      ]);
      layers.push([
        `linear-gradient(180deg, rgba(52, 34, 16, 0.6) 0, ${k.pageColor} 30%, rgba(110, 86, 52, 0.8) 100%)`,
        `100% ${pgH}px`,
        "left bottom",
        "no-repeat",
      ]);
    }
    // Gilt ornament dots down the spine, one per band compartment
    // (the spine carries no title text — decoration only).
    layers.push([
      `radial-gradient(circle, ${hexToRgba(gilt, 90)} 0, ${hexToRgba(gilt, 90)} 2px, transparent 3px), radial-gradient(circle, transparent 4px, ${hexToRgba(gilt, 55)} 5px, transparent 6px)`,
      `${spineW}px 96px, ${spineW}px 96px`,
      "left 30px, left 30px",
      "repeat-y, repeat-y",
    ]);
    // Raised bands: dark ridge, gilt rule pair, lit edge.
    layers.push([
      `repeating-linear-gradient(180deg, transparent 0, transparent 78px, rgba(0, 0, 0, 0.5) 78px, rgba(0, 0, 0, 0.5) 84px, ${hexToRgba(gilt, 80)} 84px, ${hexToRgba(gilt, 80)} 86px, rgba(255, 240, 210, 0.18) 86px, rgba(255, 240, 210, 0.18) 88px, ${hexToRgba(gilt, 45)} 88px, ${hexToRgba(gilt, 45)} 89px, transparent 89px, transparent 96px)`,
      `${spineW}px 100%`,
      "left top",
      "no-repeat",
    ]);
    // Spine shading: dark outer edge, lit ridge, gilt rule at hinge.
    layers.push([
      `linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0, rgba(255, 240, 210, 0.16) 3px, transparent 7px, transparent ${spineW - 7}px, ${hexToRgba(gilt, 75)} ${spineW - 7}px, ${hexToRgba(gilt, 75)} ${spineW - 5}px, rgba(0, 0, 0, 0.45) ${spineW - 5}px, rgba(0, 0, 0, 0.45) ${spineW}px)`,
      `${spineW}px 100%`,
      "left top",
      "no-repeat",
    ]);
    layers.push([`linear-gradient(180deg, ${spineColor}, ${spineColor})`, `${spineW}px 100%`, "left top", "no-repeat"]);
    // Hinge groove: lit crease, then shadow falling onto the cover.
    layers.push([
      `linear-gradient(90deg, transparent 0, transparent ${spineW}px, rgba(255, 240, 210, 0.26) ${spineW}px, rgba(255, 240, 210, 0.26) ${spineW + 2}px, rgba(0, 0, 0, 0.62) ${spineW + 2}px, rgba(0, 0, 0, 0.62) ${spineW + 6}px, rgba(0, 0, 0, 0.22) ${spineW + 14}px, transparent ${spineW + 24}px)`,
      "100% 100%",
      "left top",
      "no-repeat",
    ]);
    // Candlelit top glow and worn fore-edge shade (under page block).
    layers.push([
      "radial-gradient(ellipse 130% 42% at 50% -6%, rgba(255, 196, 110, 0.16), transparent 62%), linear-gradient(180deg, rgba(255, 240, 210, 0.08), transparent 16%, transparent 84%, rgba(0, 0, 0, 0.34))",
      "100% 100%",
      "left top",
      "no-repeat",
    ]);
    // Aged-leather mottling.
    layers.push([
      "radial-gradient(ellipse 150px 90px at 32% 18%, rgba(255, 230, 190, 0.07), transparent 70%), radial-gradient(ellipse 180px 120px at 78% 64%, rgba(0, 0, 0, 0.28), transparent 72%), radial-gradient(ellipse 110px 80px at 58% 88%, rgba(255, 230, 190, 0.05), transparent 70%)",
      "100% 100%",
      "left top",
      "no-repeat",
    ]);
    // Woven cloth / leather grain.
    layers.push([
      "repeating-linear-gradient(0deg, rgba(255, 240, 210, 0.028) 0, rgba(255, 240, 210, 0.028) 1px, transparent 1px, transparent 3px)",
      "auto",
      "left top",
      "repeat",
    ]);
    layers.push([
      "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.06) 0, rgba(0, 0, 0, 0.06) 1px, transparent 1px, transparent 3px)",
      "auto",
      "left top",
      "repeat",
    ]);
    layers.push([grad(k.angle, cover1, cover2), "100% 100%", "left top", "no-repeat"]);
    return {
      image: layers.map((l) => l[0]).join(", "),
      size: layers.map((l) => l[1]).join(", "),
      position: layers.map((l) => l[2]).join(", "),
      repeat: layers.map((l) => l[3]).join(", "),
    };
  };
  // Archival leathers: near-black oxblood, forest, navy, plum, umber.
  // Each variant repaints the full background-image (spine and page
  // strips included), not just background-color: the base cover's
  // opaque gradient paints over any color-only rule — verified live
  // 2026-12-27, when color-only nth-child rules stayed brown.
  const leathers: Array<[string, string, string, string]> = [
    ["#47141c", "#2a0b10", "#5e1a24", "#1c070b"], // oxblood
    ["#1d2f24", "#101c15", "#273d2f", "#0a130e"], // forest
    ["#1a2436", "#0f1622", "#232f47", "#090f18"], // navy
    ["#2e1a30", "#1b0f1e", "#3d2340", "#120914"], // plum
    ["#3d2817", "#261708", "#4e341e", "#180e04"], // umber
  ];
  // Resting card shadow/filter, captured where the rest rule is
  // built so hover (and the neon overlay) can preserve the
  // surface's signature layers instead of replacing them.
  let cardPreservedShadow: string[] = [];
  let cardRestFilter = "";
  let cardHoverFilter = "";
  if (book) {
    const bg = bookBackground(k.bg1, k.bg2, k.spineColor, spine, pageW, pageH);
    add("Bot cards — book covers", ".pp-cc-wrapper", [
      ["position", "relative"],
      ["display", "flex"],
      ["flex-direction", "column"],
      // Visible, like the live card: the bookmark, chats ribbon, and
      // thickness shadows extend past the silhouette on purpose.
      ["overflow", imp("visible")],
      ["align-self", "flex-end"],
      // Book proportions, not billboard proportions: capped width
      // centered in whatever column Janitor gives it, ~2:3 aspect.
      // Content taller than the ratio still grows the book (height
      // is auto), it just starts from a book shape. min-width: 0
      // stops long titles/tags blowing the grid column out.
      ["width", "100%"],
      ["max-width", `${bookW}px`],
      ["min-width", "0"],
      ["box-sizing", "border-box"],
      ["justify-self", "center"],
      ["aspect-ratio", "0.6667"],
      // Flip turns around the center like a book picked up and
      // turned over; spread's cover elements carry their own
      // spine-hinge origins.
      ["transform-origin", openMode === "flip" ? "50% 50%" : "0% 50%"],
      ["background-image", imp(bg.image)],
      ["background-size", imp(bg.size)],
      ["background-position", imp(bg.position)],
      ["background-repeat", imp(bg.repeat)],
      ["background-color", imp(k.bg1)],
      ["border", imp(`${Math.max(1, k.borderWidth)}px solid ${k.borderColor}`)],
      ["border-radius", imp(`4px ${Math.max(k.radius, 9)}px ${Math.max(k.radius, 9)}px 4px`)],
      [
        "box-shadow",
        imp(
          `${hingeShadow}, ${wornEdges}, ${thickness}, ${shelved ? plank : shadow(0, k.shadowY, k.shadowBlur, k.shadowColor, k.shadowOpacity)}`,
        ),
      ],
      // Padding clears the spine (left), page block (right/bottom),
      // and the gilt frame inside them.
      ["padding", imp(`20px ${pageW + 10}px ${pageH + 24}px ${spine + 10}px`)],
      ["margin-left", "auto"],
      ["margin-right", "auto"],
      ...(shelved ? [["margin-bottom", "36px"] as [string, string]] : []),
      ["color", k.descColor],
      ["transition", `transform ${turn}, box-shadow 0.45s ease`],
    ]);
    if (k.varyCovers) {
      // Image/color/border only: size/position/repeat depend solely
      // on spine/page geometry, so every variant's lists are byte-
      // identical to the base rule's above, which already sets them
      // !important. Repeating them per leather cost ~550 chars a
      // rule (~5.5k across desktop+mobile) and pushed Library's
      // export against Janitor's ~70k About Me cap; the longhands
      // are independent, so overriding image alone changes nothing
      // visually.
      leathers.forEach(([cover1, cover2, spineColor, border], i) => {
        const variant = bookBackground(cover1, cover2, spineColor, spine, pageW, pageH);
        add("Bot cards — book covers", `.pp-cc-wrapper:nth-child(${nthChild6n(i + 2)})`, [
          ["background-image", imp(variant.image)],
          ["background-color", imp(cover1)],
          ["border-color", imp(border)],
        ]);
      });
    }
    if (k.tiltVariance) {
      // Books lean and differ in height; bottoms stay on the plank
      // (align-self: flex-end), tops vary like a real shelf.
      // Height variance as aspect-ratio wobble around 2:3, so it
      // scales with the book width instead of pinning pixel heights.
      const leans: Array<[string, string]> = [
        ["perspective(900px) rotate(-0.6deg)", "0.6667"],
        ["perspective(900px) rotate(0.45deg) translateY(2px)", "0.69"],
        ["perspective(900px) rotate(-0.35deg)", "0.645"],
        ["perspective(900px) rotate(0.7deg) translateY(3px)", "0.68"],
        ["perspective(900px) rotate(-0.5deg)", "0.655"],
        ["perspective(900px) rotate(0.3deg) translateY(1px)", "0.695"],
      ];
      leans.forEach(([transform, ratio], i) => {
        add("Bot cards — book covers", `.pp-cc-wrapper:nth-child(${nthChild6n(i + 1)})`, [
          ["transform", transform],
          ["aspect-ratio", ratio],
        ]);
      });
    }
    // Double gilt frame: outer line with corner brackets (::before),
    // inner hairline (::after). Both clear spine and page block, and
    // sit slightly proud of the cover in 3D.
    // Gilt corner brackets as separate longhands: the shorthand
    // "pos / size" form contains "/" (Janitor cuts the stylesheet
    // there) and is invalid inside background-image anyway.
    const cornerLayers: Array<[string, string]> = [
      ["left top", "18px 2px"], ["left top", "2px 18px"],
      ["right top", "18px 2px"], ["right top", "2px 18px"],
      ["left bottom", "18px 2px"], ["left bottom", "2px 18px"],
      ["right bottom", "18px 2px"], ["right bottom", "2px 18px"],
    ];
    add("Bot cards — book covers", ".pp-cc-wrapper:before", [
      ["content", '""'],
      ["position", "absolute"],
      ["top", "10px"],
      ["right", `${pageW + 9}px`],
      ["bottom", `${pageH + 9}px`],
      ["left", `${spine + 9}px`],
      ["border", `1px solid ${hexToRgba(gilt, 68)}`],
      ["background-image", cornerLayers.map(() => `linear-gradient(${gilt}, ${gilt})`).join(", ")],
      ["background-size", cornerLayers.map(([, size]) => size).join(", ")],
      ["background-position", cornerLayers.map(([pos]) => pos).join(", ")],
      ["background-repeat", "no-repeat"],
      ["transition", `transform ${turn}, opacity 0.3s ease`],
      ["pointer-events", "none"],
      ["z-index", "2"],
    ]);
    add("Bot cards — book covers", ".pp-cc-wrapper:after", [
      ["content", '""'],
      ["position", "absolute"],
      ["top", "14px"],
      ["right", `${pageW + 13}px`],
      ["bottom", `${pageH + 13}px`],
      ["left", `${spine + 13}px`],
      ["border", `1px solid ${hexToRgba(gilt, 40)}`],
      ["background-image", "none"],
      ["background-color", "transparent"],
      ["transition", `transform ${turn}, opacity 0.3s ease`],
      ["pointer-events", "none"],
      ["z-index", "2"],
    ]);
    add("Bot cards — book covers", ".pp-cc-wrapper:focus-visible", [
      ["outline", `2px solid ${gilt}`],
    ]);
  } else if (polaroid) {
    // Polaroid: thick bottom chin, faded art, alternating tilt that
    // straightens on hover. Tone sets the paper and ink.
    const tone =
      k.polaroidTone === "aged"
        ? { bg: "linear-gradient(180deg, #e9dcbc, #dcc9a0)", flat: "#e6d7b4", border: "#b8a276", ink: "#33291c", sub: "#6e5636", radius: "3px" }
        : k.polaroidTone === "black"
          ? { bg: "linear-gradient(180deg, #1c1a1c, #121012)", flat: "#161416", border: "#3a363a", ink: "#f2ede6", sub: "#b8b0a8", radius: "3px" }
          : k.polaroidTone === "spirit"
            ? { bg: "linear-gradient(180deg, #e4e6e2, #c9cdc6)", flat: "#d8dbd4", border: "#9aa39c", ink: "#232a26", sub: "#55645a", radius: "3px 16px 5px 20px" }
            : { bg: "linear-gradient(180deg, #fbf8f1, #f3ecdd)", flat: "#f7f3ea", border: "#ddd2bd", ink: "#2c2623", sub: "#7a4a66", radius: "3px" };
    add("Bot cards — polaroid", ".pp-cc-wrapper", [
      ["position", "relative"],
      ["display", "flex"],
      ["flex-direction", "column"],
      ["background-image", imp(tone.bg)],
      ["background-color", imp(tone.flat)],
      ["border", imp(`1px solid ${tone.border}`)],
      ["border-radius", imp(tone.radius)],
      ["box-shadow", imp("0 10px 22px rgba(0, 0, 0, 0.35)")],
      ["padding", imp("16px 16px 58px 16px")],
      // Row breathing room so tilted photos never overlap the
      // row below (spacing is margins, never gap, on Janitor).
      ["margin-bottom", "14px"],
      ["color", tone.ink],
      ["transition", "transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease"],
    ]);
    // Bare sibling :nth-child, same live-DOM reason as the leather cycle.
    add("Bot cards — polaroid", ".pp-cc-wrapper:nth-child(odd)", [
      ["transform", "rotate(-1.6deg)"],
    ]);
    add("Bot cards — polaroid", ".pp-cc-wrapper:nth-child(even)", [
      ["transform", "rotate(1.4deg)"],
    ]);
    add("Bot cards — polaroid", ".pp-cc-wrapper:nth-child(3n)", [
      ["transform", "rotate(-2.6deg) translateY(4px)"],
    ]);
    add("Bot cards — polaroid", ".pp-cc-wrapper:nth-child(4n)", [
      ["transform", "rotate(2.4deg) translateY(-3px)"],
    ]);
  } else {
    const cardDropShadow = shadow(0, k.shadowY, k.shadowBlur, k.shadowColor, k.shadowOpacity);
    const surfaceDecls = panelSurfaceDecls({
      surface: k.surface,
      bg1: k.bg1,
      bg2: k.bg2,
      angle: k.angle,
      bgOpacity: 100,
      borderColor: k.borderColor,
      borderWidth: k.borderWidth,
      radius: k.radius,
      dropShadow: cardDropShadow,
      hardShadowColor: hexToRgba(k.shadowColor, k.shadowOpacity),
      vignetteAlpha: 0.5,
    });
    cardPreservedShadow = preservedShadowComponents(
      surfaceDecls.find(([prop]) => prop === "box-shadow")?.[1] ?? "",
      cardDropShadow,
    );
    // Clipped/ticket surfaces carry depth in a drop-shadow
    // filter (clip-path clips box-shadow); hover deepens the
    // filter instead of adding a shadow that would be cut off.
    cardRestFilter = surfaceDecls.find(([prop]) => prop === "filter")?.[1] ?? "";
    add("Bot cards", ".pp-cc-wrapper", [
      ...surfaceDecls.map(([prop, value]): [string, string] => [prop, imp(value)]),
      // Anchor for the washi-tape / ticket-frame pseudo-elements;
      // without it they position against some ancestor instead.
      ["position", "relative"],
      ["display", "flex"],
      ["flex-direction", "column"],
      [
        "padding",
        k.surface === "ticket"
          ? "20px 52px 20px 28px"
          : ["window", "folder", "poster", "messenger", "buddylist", "flower"].includes(k.surface)
            ? "44px 16px 16px"
            : ["jukebox", "stained", "greenhouse", "tombstone", "headstone", "cathedral", "arch"].includes(k.surface)
              ? "40px 18px 18px"
              : "18px",
      ],
      ["margin-bottom", "10px"],
      ["color", k.descColor],
      ["transition", "transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease"],
    ]);
  }
  if (book) {
    // Reuse Janitor's three overlay layers instead of only clearing
    // them (live they sit at opacity 0 over the card). If Janitor
    // ever removes them, the bookmark/fold/flash vanish and the
    // cover anatomy underneath still reads as a book.
    add("Bot cards — book covers", ".profile-character-card-stack", [
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
      ["border", imp("none")],
      ["filter", imp("none")],
      ["backdrop-filter", imp("none")],
    ]);
    // -1: in spread mode this layer IS the front cover board —
    // the leather face Janitor's DOM doesn't serve as its own
    // element. Inset clear of the spine (its hinge edge) and
    // the page block, opaque at rest under the cover contents,
    // hinged at its left edge on the spine groove. On hover it
    // swings right-to-left to edge-on with the contents,
    // uncovering the stationary description page beneath; the
    // board is what stops the page ever showing through the
    // gaps between title, plate, and tags mid-swing. Its
    // leather matches the wrapper face (hinge shadow, candle
    // glow, mottling, grain, gradient) so the closed book
    // looks unchanged, and varied leathers repaint it per
    // position below. In flip/lift it stays the endpaper +
    // candlelight sheen revealed as the book opens.
    const boardBg = (cover1: string, cover2: string) =>
      [
        "linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0, rgba(0, 0, 0, 0.28) 6px, transparent 18px)",
        "linear-gradient(270deg, rgba(0, 0, 0, 0.4) 0, transparent 14px)",
        "radial-gradient(ellipse 130% 42% at 50% -6%, rgba(255, 196, 110, 0.16), transparent 62%)",
        "linear-gradient(180deg, rgba(255, 240, 210, 0.08), transparent 16%, transparent 84%, rgba(0, 0, 0, 0.34))",
        "radial-gradient(ellipse 150px 90px at 32% 18%, rgba(255, 230, 190, 0.07), transparent 70%), radial-gradient(ellipse 180px 120px at 78% 64%, rgba(0, 0, 0, 0.28), transparent 72%), radial-gradient(ellipse 110px 80px at 58% 88%, rgba(255, 230, 190, 0.05), transparent 70%)",
        "repeating-linear-gradient(0deg, rgba(255, 240, 210, 0.028) 0, rgba(255, 240, 210, 0.028) 1px, transparent 1px, transparent 3px)",
        "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.06) 0, rgba(0, 0, 0, 0.06) 1px, transparent 1px, transparent 3px)",
        grad(k.angle, cover1, cover2),
      ].join(", ");
    add("Bot cards — book covers", ".pp-cc-gradient-1", spread
      ? [
          ["position", imp("absolute")],
          ["top", imp("0")],
          ["right", imp(`${pageW}px`)],
          ["bottom", imp(`${pageH}px`)],
          ["left", imp(`${spine}px`)],
          ["opacity", imp("1")],
          ["background-image", imp(boardBg(k.bg1, k.bg2))],
          ["background-size", imp("100% 100%")],
          ["background-position", imp("left top")],
          ["background-repeat", imp("no-repeat")],
          ["background-color", imp(k.bg1)],
          // Board edge + hinge shadow cast onto the page as it lifts.
          ["box-shadow", imp("-18px 10px 28px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 240, 210, 0.14), inset 0 -2px 3px rgba(0, 0, 0, 0.55)")],
          ["border", imp("none")],
          ["border-radius", `0 ${Math.max(k.radius, 9)}px ${Math.max(k.radius, 9)}px 0`],
          ["transform-origin", "0% 50%"],
          // Closing: swing back over the page, fading in early
          // so the board is solid before it lands.
          ["transition", `transform ${swing}, opacity 0.25s ease 0.1s`],
          ["pointer-events", "none"],
          // Above the description page (z 5), below every cover
          // content (z 10+) riding on it.
          ["z-index", "9"],
        ]
      : [
          ["position", imp("absolute")],
          ["top", "0"],
          ["right", "0"],
          ["bottom", "0"],
          ["left", "0"],
          ["opacity", imp("0")],
          [
            "background-image",
            imp(
              `linear-gradient(105deg, transparent 38%, rgba(255, 226, 170, 0.20) 50%, transparent 62%), linear-gradient(90deg, ${hexToRgba(k.endpaperColor, 88)} 0, ${hexToRgba(k.endpaperColor, 88)} ${spine}px, ${hexToRgba(k.endpaperColor, 45)} ${spine + 16}px, transparent ${spine + 44}px)`,
            ),
          ],
          ["background-size", imp("260% 100%, 100% 100%")],
          ["background-position", imp("130% 0, left top")],
          ["background-repeat", imp("no-repeat")],
          ["background-color", imp("transparent")],
          ["box-shadow", imp("none")],
          ["border", imp("none")],
          ["border-radius", "inherit"],
          ["transition", "opacity 0.4s ease, background-position 0.7s ease"],
          ["pointer-events", "none"],
          ["z-index", "4"],
        ]);
    if (spread && k.varyCovers) {
      // The swinging board wears the same varied leather as
      // the wrapper face beneath it, per card position.
      leathers.forEach(([cover1, cover2], i) => {
        add("Bot cards — book covers", `.pp-cc-wrapper:nth-child(${nthChild6n(i + 2)}) .pp-cc-gradient-1`, [
          ["background-image", imp(boardBg(cover1, cover2))],
          ["background-color", imp(cover1)],
        ]);
      });
    }
    // -2: ribbon bookmark. Wide enough to read as fabric, not a
    // red line: woven texture, a center sheen with dark folded
    // edges, dashed gold stitching inset from both edges, a deep
    // V-notch tail (clip-path), and a drop-shadow that follows
    // the notch. It tucks under the cover's top edge — flush with
    // the top, shadowed where it emerges — and sways from that
    // top anchor when the book opens. Fixed length: a percentage
    // height stretched the ribbon whenever the card changed size.
    if (k.bookmark) {
      const stitch = `repeating-linear-gradient(180deg, ${hexToRgba(gilt, 85)} 0, ${hexToRgba(gilt, 85)} 6px, transparent 6px, transparent 11px)`;
      add("Bot cards — book covers", ".pp-cc-gradient-2", [
        ["position", imp("absolute")],
        ["top", "0"],
        ["right", `${pageW + 8}px`],
        ["bottom", imp("auto")],
        ["left", imp("auto")],
        ["width", "28px"],
        ["height", imp("172px")],
        ["opacity", imp("1")],
        [
          "background-image",
          imp(
            [
              // Gold edge stitching, dashed, inset from each edge.
              stitch,
              stitch,
              // Tucked-under shadow where it leaves the cover top.
              "linear-gradient(180deg, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.35) 12px, transparent 26px)",
              // Fabric weave.
              "repeating-linear-gradient(0deg, rgba(255, 240, 220, 0.055) 0, rgba(255, 240, 220, 0.055) 1px, transparent 1px, transparent 3px)",
              "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.1) 0, rgba(0, 0, 0, 0.1) 1px, transparent 1px, transparent 3px)",
              // Satin sheen: dark folded edges, lit center fold.
              "linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0, rgba(0, 0, 0, 0.18) 20%, rgba(255, 238, 210, 0.3) 46%, rgba(255, 238, 210, 0.12) 58%, rgba(0, 0, 0, 0.22) 82%, rgba(0, 0, 0, 0.66) 100%)",
              `linear-gradient(180deg, ${k.bookmarkColor}, ${k.bookmarkColor})`,
            ].join(", "),
          ),
        ],
        ["background-size", imp("2px 100%, 2px 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%")],
        ["background-position", imp("left 4px top, right 4px top, left top, left top, left top, left top, left top")],
        ["background-repeat", imp("no-repeat")],
        ["background-color", imp(k.bookmarkColor)],
        ["box-shadow", imp("none")],
        ["border", imp("none")],
        ["clip-path", "polygon(0 0, 100% 0, 100% 100%, 50% 89%, 0 100%)"],
        ["filter", "drop-shadow(3px 5px 5px rgba(0, 0, 0, 0.6))"],
        ["transform", "rotate(-1.2deg)"],
        ["transform-origin", "50% 0"],
        ["transition", `transform 0.55s cubic-bezier(0.2, 0.7, 0.25, 1), opacity 0.3s ease`],
        ["pointer-events", "none"],
        ["z-index", "7"],
      ]);
    } else {
      add("Bot cards — book covers", ".pp-cc-gradient-2", [
        ["background-image", imp("none")],
        ["background-color", imp("transparent")],
        ["opacity", imp("0")],
        ["box-shadow", imp("none")],
        ["border", imp("none")],
        ["pointer-events", "none"],
      ]);
    }
    // -3: turned page corner at the fore-edge foot; grows on
    // hover in lift mode like a page beginning to flip, and
    // leaves with the cover in spread/flip.
    if (k.pageEdges) {
      add("Bot cards — book covers", ".pp-cc-gradient-3", [
        ["position", imp("absolute")],
        ["top", imp("auto")],
        ["left", imp("auto")],
        ["right", `${pageW}px`],
        ["bottom", `${pageH}px`],
        ["width", "22px"],
        ["height", "22px"],
        ["opacity", imp("1")],
        [
          "background-image",
          imp(
            `linear-gradient(315deg, transparent 0, transparent 48%, rgba(0, 0, 0, 0.45) 50%, ${hexToRgba(k.pageColor, 96)} 54%, #fff6df 100%)`,
          ),
        ],
        ["background-color", imp("transparent")],
        ["box-shadow", imp("none")],
        ["border", imp("none")],
        ["filter", "drop-shadow(-2px -2px 3px rgba(0, 0, 0, 0.4))"],
        ["transition", "width 0.4s ease, height 0.4s ease, opacity 0.3s ease"],
        ["pointer-events", "none"],
        ["z-index", "4"],
      ]);
    } else {
      add("Bot cards — book covers", ".pp-cc-gradient-3", [
        ["background-image", imp("none")],
        ["background-color", imp("transparent")],
        ["opacity", imp("0")],
        ["box-shadow", imp("none")],
        ["border", imp("none")],
        ["pointer-events", "none"],
      ]);
    }
  } else {
    add("Bot cards", ".pp-cc-gradient-1, .pp-cc-gradient-2, .pp-cc-gradient-3, .profile-character-card-stack", [
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
      ["border", imp("none")],
      ["filter", imp("none")],
      ["backdrop-filter", imp("none")],
    ]);
  }
  if (!book && k.tape) {
    // Washi tape strip across the card top (::before); ::after cleared.
    add("Bot cards", ".pp-cc-wrapper:after", [
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
    ]);
    add("Bot cards — washi tape", ".pp-cc-wrapper:before", [
      ["content", '""'],
      ["position", "absolute"],
      ["top", k.tapeStyle === "pin" ? "8px" : "6px"],
      ...(k.tapePosition === "left"
        ? [["left", "16px"] as [string, string]]
        : k.tapePosition === "right"
          ? [["right", "16px"] as [string, string]]
          : [
              ["left", "50%"] as [string, string],
              // Centered on its own width: pin 18px, duct 96px, washi 92px.
              ["margin-left", k.tapeStyle === "pin" ? "-9px" : k.tapeStyle === "duct" ? "-48px" : "-46px"] as [string, string],
            ]),
      ["width", k.tapeStyle === "pin" ? "18px" : k.tapeStyle === "duct" ? "96px" : "92px"],
      ["height", k.tapeStyle === "pin" ? "18px" : k.tapeStyle === "duct" ? "28px" : "26px"],
      [
        "background-image",
        k.tapeStyle === "pin"
          ? `radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.75), transparent 42%), radial-gradient(circle, ${k.tapeColor}, ${k.tapeColor})`
          : k.tapeStyle === "duct"
            ? // Duct tape: near-opaque, woven cross-hatch, dull sheen —
              // not translucent washi.
              `repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.10) 0, rgba(255, 255, 255, 0.10) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.12) 0, rgba(0, 0, 0, 0.12) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, ${hexToRgba(k.tapeColor, 96)}, ${hexToRgba(k.tapeColor, 88)})`
            : `repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.18) 0 6px, transparent 6px 12px), linear-gradient(${hexToRgba(k.tapeColor, 68)}, ${hexToRgba(k.tapeColor, 68)})`,
      ],
      ["border-radius", k.tapeStyle === "pin" ? "50%" : "0"],
      ["transform", k.tapeStyle === "pin" ? "none" : `rotate(${k.tapeAngle}deg)`],
      ["box-shadow", "0 2px 5px rgba(0, 0, 0, 0.25)"],
      ...(k.tapeStyle === "pin"
        ? []
        : k.tapeStyle === "duct"
          ? // Torn ends.
            [["clip-path", "polygon(1% 18%, 4% 4%, 97% 0, 100% 22%, 98% 82%, 95% 100%, 3% 96%, 0 78%)"] as [string, string]]
          : [["clip-path", "polygon(2% 12%, 98% 0, 100% 88%, 0 100%)"] as [string, string]]),
      ["pointer-events", "none"],
      ["z-index", "3"],
    ]);
  } else if (!book && k.surface === "clipped") {
    // Clipped ticket cards get a dashed inner frame (the
    // perforation line inside the cut corners). Tape, when on,
    // takes ::before instead and the ticket frame yields.
    add("Bot cards", ".pp-cc-wrapper:after", [
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
    ]);
    add("Bot cards — ticket frame", ".pp-cc-wrapper:before", [
      ["content", '""'],
      ["position", "absolute"],
      ["top", "8px"],
      ["right", "8px"],
      ["bottom", "8px"],
      ["left", "8px"],
      ["border", `1px dashed ${hexToRgba(k.borderColor, 75)}`],
      ["clip-path", "polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)"],
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
      ["pointer-events", "none"],
      ["z-index", "3"],
    ]);
  } else if (!book) {
    // In book style the pseudo-elements are the gilt frame (above).
    add("Bot cards", ".pp-cc-wrapper:before, .pp-cc-wrapper:after", [
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
    ]);
  }
  if (k.hover !== "none" || opens) {
    // Book hover/focus. Spread: pull the book off the shelf
    // while its cover board and contents swing right-to-left
    // off the spine hinge (below), revealing the page. Flip: turn it over
    // around its center to the back cover. Lift: the old pull-out
    // only, blurb stays clamped. The plank offset grows by the lift
    // so the shelf stays where it was, and the page-block/board
    // thickness offsets grow as more of the book's side shows.
    // Focus-within mirrors hover for keyboard users (live, tabbing
    // to the character link; touch tap follows the link instead —
    // hover expansion is a mouse/keyboard reading aid, stated in
    // the UI). Opening is its own opt-in, so it works even when the
    // generic card-hover effect is set to none.
    const bookOpen: Array<[string, string]> = [
      [
        "transform",
        openMode === "flip"
          ? "perspective(900px) translateY(-14px) rotateY(180deg) scale(1.02)"
          : "translateY(-10px) scale(1.02)",
      ],
      ...(k.hover === "glow"
        ? [["border-color", imp(gilt)] as [string, string]]
        : [] as Array<[string, string]>),
      [
        "box-shadow",
        imp(
          `${hingeShadow}, ${wornEdges}, ${thicknessHover}, ${shelved ? plankHover : shadow(0, k.shadowY + 12, k.shadowBlur + 14, k.shadowColor, Math.min(90, k.shadowOpacity + 15))}`,
        ),
      ],
      // Opened book sits above its shelf neighbors; its silhouette
      // and layout box never change, so nothing else moves.
      ["z-index", opens ? "20" : "6"],
    ];
    // Hover shadow: the resting surface's signature layers
    // (inset fringing/vignette, frame rings, hard offsets)
    // stay; only the plain drop deepens into the lift shadow.
    // Clipped/ticket cards keep box-shadow: none and deepen
    // their drop-shadow filter instead — a box-shadow would
    // be clipped away with the corners.
    const liftShadow = shadow(0, k.shadowY + 8, k.shadowBlur + 10, k.shadowColor, Math.min(90, k.shadowOpacity + 15));
    const glowShadow = `${shadow(0, k.shadowY + 6, k.shadowBlur + 12, k.shadowColor, Math.min(90, k.shadowOpacity + 15))}, 0 0 20px ${hexToRgba(k.borderColor, 55)}`;
    cardHoverFilter = cardRestFilter
      ? `drop-shadow(0 14px 22px rgba(0, 0, 0, 0.55))${k.hover === "glow" ? ` drop-shadow(0 0 18px ${hexToRgba(k.borderColor, 55)})` : ""}`
      : "";
    const hoverShadow = cardRestFilter
      ? "none"
      : [...cardPreservedShadow, k.hover === "glow" ? glowShadow : liftShadow].join(", ");
    const hoverDecls: Array<[string, string]> = book
      ? bookOpen
      : [
          [
            "transform",
            polaroid
              ? "rotate(0deg) translateY(-6px) scale(1.03)"
              : k.hover === "glow"
                ? "translateY(-3px)"
                : k.hover === "lift"
                  ? "translateY(-6px)"
                  : k.surface === "victorian"
                    ? "translateY(-4px) rotate(-1.5deg)"
                    : "translateY(-4px) rotate(-1.2deg)",
          ],
          ...(k.hover === "glow"
            ? [["border-color", imp(k.borderColor)] as [string, string]]
            : [] as Array<[string, string]>),
          ["box-shadow", imp(hoverShadow)],
          ...(cardHoverFilter
            ? [["filter", cardHoverFilter] as [string, string]]
            : [] as Array<[string, string]>),
        ];
    add("Bot cards", ".pp-cc-wrapper.pp-cc-wrapper:hover", hoverDecls);
    if (book) {
      add("Bot cards — book covers", ".pp-cc-wrapper.pp-cc-wrapper:focus-within", bookOpen);
      // Every open-state child rule is emitted for hover AND
      // focus-within, one standalone selector each.
      const both = (suffix: string, decls: Array<[string, string]>) => {
        const join = suffix.startsWith(":") ? "" : " ";
        add("Bot cards — book covers", `.pp-cc-wrapper.pp-cc-wrapper:hover${join}${suffix}`, decls);
        add("Bot cards — book covers", `.pp-cc-wrapper.pp-cc-wrapper:focus-within${join}${suffix}`, decls);
      };
      const flipping = openMode === "flip";
      // Spread: the cover board swings open — fore-edge
      // travelling right-to-left around the spine hinge
      // (negative rotateY brings it toward the viewer), ending
      // edge-on at the spine and fading only in the last part
      // of the swing, so the travel itself is what you see.
      // Flip/lift: endpaper/sheen flash as the book opens; in
      // flip the layer turns away with the front cover and
      // ends behind the board — the flash is the turn itself.
      both(".pp-cc-gradient-1", spread
        ? [
            ["transform", swingTransform],
            ["opacity", imp("0")],
            ["transition", `transform ${swing}, opacity 0.3s ease 0.55s`],
          ]
        : [
            ["opacity", imp("1")],
            ["background-position", imp("-30% 0, left top, right top, right top")],
            [
              "background-image",
              imp(
                `linear-gradient(105deg, transparent 38%, rgba(255, 226, 170, 0.22) 50%, transparent 62%), linear-gradient(90deg, ${hexToRgba(k.endpaperColor, 88)} 0, ${hexToRgba(k.endpaperColor, 88)} ${spine}px, ${hexToRgba(k.endpaperColor, 45)} ${spine + 16}px, transparent ${spine + 44}px), repeating-linear-gradient(180deg, rgba(96, 74, 44, 0.4) 0, rgba(96, 74, 44, 0.4) 1px, transparent 1px, transparent 3px), linear-gradient(90deg, rgba(52, 34, 16, 0.55) 0, ${k.pageColor} 30%, ${hexToRgba(k.pageColor, 90)} 100%)`,
              ),
            ],
            ["background-size", imp("260% 100%, 100% 100%, 20px 100%, 20px 100%")],
            ["background-repeat", imp("no-repeat")],
          ]);
      if (k.bookmark) {
        // In spread the bookmark fades out so it never overlays
        // the page text; in flip it fades as the book turns
        // over; in lift it just sways.
        both(".pp-cc-gradient-2", flipping
          ? [["opacity", imp("0")]]
          : spread
            ? [["opacity", imp("0")], ["transform", "rotate(7deg)"]]
            : [["transform", "rotate(3.5deg)"]]);
      }
      if (k.pageEdges) {
        both(".pp-cc-gradient-3", flipping || spread
          ? [["opacity", imp("0")]]
          : [["width", "56px"], ["height", "56px"]]);
      }
      if (flipping) {
        // Counter-rotate every known child so nothing reads
        // mirrored on the back cover. Same duration/easing as the
        // wrapper keeps text front-facing through the turn; the
        // children's positions mirror, which is correct — spine
        // and gutter end up on the right.
        const counter: Array<[string, string]> = [
          ["transform", "perspective(700px) rotateY(-180deg)"],
        ];
        both(".pp-cc-name", counter);
        both(".pp-cc-star-line", counter);
        both(".pp-cc-creator-name", counter);
        both(".pp-cc-tags", counter);
        both(".pp-cc-tokens-count", counter);
        both(":before", counter);
        both(":after", counter);
        both(".pp-cc-ribbon", [
          ["transform", "perspective(700px) rotateY(-180deg) rotate(-38deg) scale(0.85)"],
        ]);
      }
      // Cover plate counter-rotates in flip. In spread the
      // cover contents ride the swinging board: title, plate,
      // star line, tags, author, tokens, and the gilt frame
      // all rotate around the same spine hinge, same angle,
      // same timing as the board, fore-edges travelling
      // right-to-left, fading only near edge-on. Each element
      // needs its transform-origin on the hinge, not its own
      // left edge: full-width contents sit 10px right of the
      // hinge (the wrapper's padding past the spine), the
      // frame 9/13px, and the centered plate's hinge offset
      // is a share of its own width (approx. -36% at book
      // width; phones override below). Rest rules also lift
      // every content above the board (z 9) and the page
      // (z 5), and set the closing transition: swing back,
      // fade in early. Ribbon tag and bookmark fade out so
      // they never overlay page text.
      if (flipping) {
        both(".pp-cc-avatar", [
          ["transform", "perspective(700px) rotateY(-180deg)"],
        ]);
      }
      if (spread) {
        const rideRest = (origin: string, z: string): Array<[string, string]> => [
          ["transform-origin", origin],
          ["z-index", z],
          ["transition", `transform ${swing}, opacity 0.25s ease 0.15s`],
        ];
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-name", rideRest("-10px 50%", "12"));
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-avatar", [
          ["transform-origin", "-36% 50%"],
          ["z-index", "11"],
          ["transition", `transform ${swing}, opacity 0.25s ease 0.15s, width 0.5s ease, margin-top 0.5s ease, filter 0.25s ease`],
        ]);
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-star-line", rideRest("-10px 50%", "11"));
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-tags", [
          ["transform-origin", "-10px 50%"],
          ["z-index", "11"],
          ["transition", `max-height 0.5s ease, transform ${swing}, opacity 0.25s ease 0.15s`],
        ]);
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-creator-name", rideRest("-10px 50%", "11"));
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-tokens-count", rideRest("-10px 50%", "11"));
        add("Bot cards — book covers", ".pp-cc-wrapper:before", rideRest("-9px 50%", "10"));
        add("Bot cards — book covers", ".pp-cc-wrapper:after", rideRest("-13px 50%", "10"));
        // Bookmark, ribbon, and page-corner fold sit on the
        // board at rest, above it but below the title (z 12)
        // so the bookmark's vertical band never clips the
        // cover type; they fade as it opens.
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-gradient-2", [["z-index", "11"]]);
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-gradient-3", [["z-index", "10"]]);
        add("Bot cards — book covers", ".pp-cc-wrapper .pp-cc-ribbon", [["z-index", "11"]]);
        const swung: Array<[string, string]> = [
          ["transform", swingTransform],
          ["opacity", "0"],
          ["pointer-events", "none"],
          ["transition", `transform ${swing}, opacity 0.3s ease 0.5s`],
        ];
        both(".pp-cc-name", swung);
        both(".pp-cc-avatar", swung);
        both(".pp-cc-star-line", swung);
        both(".pp-cc-tags", swung);
        both(".pp-cc-creator-name", swung);
        both(".pp-cc-tokens-count", swung);
        both(":before", swung);
        both(":after", swung);
        both(".pp-cc-ribbon", [
          ["opacity", "0"],
          ["pointer-events", "none"],
        ]);
      }
      if (opens) {
        // The reveal is a transition, not keyframes (Janitor
        // may strip @keyframes; transitions on hover are
        // already verified live). In spread the description
        // page itself never turns: it rests flat and
        // transparent UNDER the cover board (z 5 vs board 9,
        // contents 10+), and on open it simply fades in while
        // the board swings right-to-left off it — uncovered
        // fore-edge first, hinge last, never opening through
        // the cover. (Every earlier version swung the page
        // itself hinged at the spine; a page settling flat
        // necessarily travels left-to-right over the cover,
        // which read as turning the wrong way — live feedback.
        // The thing that travels right-to-left in a real
        // opening is the cover, so the cover is what moves.)
        // The fade is delayed until the board's fore-edge has
        // vacated the right side, and the board occludes the
        // rest, so text never shows through the cover. Flip
        // mode: the page fades/scales in on the back cover,
        // already counter-rotated.
        both(".pp-cc-description", [
          ["opacity", "1"],
          ["pointer-events", "auto"],
          ...(flipping
            ? [["transform", "perspective(700px) rotateY(-180deg) scale(1)"] as [string, string]]
            : []),
          ...(spread
            ? [["transition", "opacity 0.5s ease 0.22s"] as [string, string]]
            : []),
        ]);
      }
    }
  }
  // ---------------------------------------------------------------
  // Base card designs beyond standard/book/polaroid, plus hover
  // movements beyond lift/tilt/glow. Designs layer over the
  // standard card (same colors/fonts/controls; the design owns
  // silhouette, frame, art shape, and ornaments) with doubled
  // wrapper selectors so they win over the standard rules emitted
  // around them. Ornaments are pseudo-elements and the movement
  // overlays reuse Janitor's gradient layers 2/3 (cleared above),
  // all pointer-events none: nothing here can hide, move, or
  // block the card link, follow, options, or navigation. Rest
  // state is always fully readable — movement is hover/focus
  // only, transforms only, so neighbors never shift and touch
  // visitors (tap follows the link) lose nothing but the motion.
  // Book style keeps its own open modes and ignores movement.
  // ---------------------------------------------------------------
  const design =
    !book && !polaroid && k.style !== "standard" ? k.style : "";
  // Set when the card design owns the tokens prefix, so surface
  // treatments below don't emit a second .pp-cc-tokens-count:before.
  let designTokensPrefix = false;
  const W = ".pp-cc-wrapper.pp-cc-wrapper";
  if (design) {
    const frame = (inset: string, border: string): Array<[string, string]> => [
      ["content", '""'],
      ["position", "absolute"],
      ["top", inset],
      ["right", inset],
      ["bottom", inset],
      ["left", inset],
      ["border", border],
      ["border-radius", "inherit"],
      ["background-image", imp("none")],
      ["background-color", imp("transparent")],
      ["box-shadow", imp("none")],
      ["pointer-events", "none"],
      ["z-index", "3"],
    ];
    const ornament = (
      content: string,
      extra: Array<[string, string]>,
    ): Array<[string, string]> => [
      ["content", `"${content}"`],
      ["position", "absolute"],
      ["pointer-events", "none"],
      ["z-index", "4"],
      ...extra,
    ];
    const centered: Array<[string, string]> = [["text-align", "center"]];
    const archAvatar = (width: string): Array<[string, string]> => [
      ["align-self", "center"],
      ["width", imp(width)],
      ["height", imp("auto")],
      ["aspect-ratio", "0.8"],
      ["border", `2px solid ${k.borderColor}`],
      ["border-radius", "48px 48px 8px 8px"],
      ["object-fit", "cover"],
      ["box-sizing", "border-box"],
    ];
    const roundAvatar = (width: string): Array<[string, string]> => [
      ["align-self", "center"],
      ["width", imp(width)],
      ["height", imp("auto")],
      ["aspect-ratio", "1"],
      ["border", `2px solid ${k.borderColor}`],
      ["border-radius", "50%"],
      ["object-fit", "cover"],
      ["box-sizing", "border-box"],
    ];
    const plateAvatar = (width: string, ratio: string): Array<[string, string]> => [
      ["align-self", "center"],
      ["width", imp(width)],
      ["height", imp("auto")],
      ["aspect-ratio", ratio],
      ["border", `2px solid ${k.borderColor}`],
      ["border-radius", `${k.imageRadius}px`],
      ["object-fit", "cover"],
      ["box-sizing", "border-box"],
    ];
    let wrap: Array<[string, string]> = [];
    let before: Array<[string, string]> | null = null;
    let after: Array<[string, string]> | null = null;
    let avatar: Array<[string, string]> = plateAvatar("92%", "1.3333");
    let name: Array<[string, string]> = [];
    let tokensPrefix = "";
    switch (design) {
      case "trading":
        // Holographic trading card: rainbow sheen over the palette,
        // gilt frame, name plate, rarity sparkle.
        wrap = [
          ["background-image", imp(`linear-gradient(115deg, rgba(255, 120, 180, 0.22), rgba(120, 200, 255, 0.22) 32%, rgba(160, 255, 190, 0.18) 55%, rgba(255, 220, 130, 0.22) 78%, rgba(200, 150, 255, 0.22)), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`3px solid ${k.borderColor}`)],
          ["border-radius", imp("12px")],
          ["padding", imp("16px")],
          ...centered,
        ];
        before = frame("7px", `1px solid ${hexToRgba(k.borderColor, 70)}`);
        after = ornament("\\2726", [["top", "10px"], ["right", "14px"], ["color", k.borderColor], ["font-size", "16px"]]);
        avatar = plateAvatar("94%", "1.3333");
        name = [["background-color", imp(k.ribbonBg)], ["color", imp(k.ribbonText)], ["border-radius", "6px"], ["padding", "4px 10px"], ["text-align", "center"]];
        tokensPrefix = "\\2605 ";
        break;
      case "tarot":
        wrap = [
          ["background-image", imp(`radial-gradient(ellipse 90% 40% at 50% 0%, ${hexToRgba(k.borderColor, 26)}, transparent 65%), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("110px 110px 12px 12px")],
          ["padding", imp("30px 22px 20px")],
          ...centered,
        ];
        before = frame("8px", `1px solid ${hexToRgba(k.borderColor, 75)}`);
        after = frame("14px", `1px solid ${hexToRgba(k.borderColor, 40)}`);
        avatar = archAvatar("80%");
        name = [["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "1px"]];
        tokensPrefix = "\\263e ";
        break;
      case "playing":
        wrap = [
          ["background-image", imp(`linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("14px")],
          ["padding", imp("26px 20px")],
          ...centered,
        ];
        before = ornament("A \\2660", [["top", "8px"], ["left", "12px"], ["color", k.nameColor], ["font-size", "17px"], ["font-weight", "700"], ["line-height", "1.1"]]);
        after = ornament("A \\2660", [["bottom", "8px"], ["right", "12px"], ["color", k.nameColor], ["font-size", "17px"], ["font-weight", "700"], ["line-height", "1.1"], ["transform", "rotate(180deg)"]]);
        avatar = plateAvatar("80%", "0.8");
        name = [["text-align", "center"]];
        break;
      case "ticketstub":
        // Perforated stub on the right, barcode along the foot.
        wrap = [
          ["background-image", imp(`linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("6px")],
          ["padding", imp("18px 50px 34px 16px")],
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["top", "0"], ["bottom", "0"], ["right", "42px"],
          ["border-left", `2px dashed ${hexToRgba(k.borderColor, 80)}`],
          ["background-image", imp("none")], ["background-color", imp("transparent")],
          ["box-shadow", imp("none")], ["pointer-events", "none"], ["z-index", "3"],
        ];
        after = [
          ["content", '""'], ["position", "absolute"], ["left", "18px"], ["right", "58px"], ["bottom", "10px"], ["height", "16px"],
          ["background-image", imp(`repeating-linear-gradient(90deg, ${k.nameColor} 0, ${k.nameColor} 2px, transparent 2px, transparent 5px, ${k.nameColor} 5px, ${k.nameColor} 6px, transparent 6px, transparent 10px)`)],
          ["background-color", imp("transparent")], ["box-shadow", imp("none")],
          ["pointer-events", "none"], ["z-index", "3"], ["opacity", "0.75"],
        ];
        avatar = plateAvatar("100%", "1.6");
        name = [["font-size", "18px"]];
        tokensPrefix = "ADMIT ONE \\00b7 ";
        break;
      case "postcard":
        wrap = [
          ["background-image", imp(`repeating-linear-gradient(180deg, transparent 0, transparent 27px, ${hexToRgba(k.borderColor, 22)} 27px, ${hexToRgba(k.borderColor, 22)} 28px), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`1px solid ${k.borderColor}`)],
          ["border-radius", imp("4px")],
          ["padding", imp("18px 20px")],
          ["transform", "rotate(-0.6deg)"],
        ];
        before = ornament("\\2709", [
          ["top", "12px"], ["right", "14px"], ["width", "44px"], ["height", "52px"],
          ["border", `2px dashed ${k.borderColor}`], ["color", k.nameColor],
          ["font-size", "22px"], ["text-align", "center"], ["line-height", "52px"],
          ["background-color", imp(hexToRgba(k.ribbonBg, 35))],
        ]);
        after = [
          ["content", '""'], ["position", "absolute"], ["top", "16px"], ["right", "70px"],
          ["width", "54px"], ["height", "54px"], ["border-radius", "50%"],
          ["border", `2px double ${hexToRgba(k.nameColor, 55)}`],
          ["background-image", imp("none")], ["background-color", imp("transparent")],
          ["box-shadow", imp("none")], ["pointer-events", "none"], ["z-index", "3"],
          ["transform", "rotate(-12deg)"], ["opacity", "0.7"],
        ];
        avatar = [...plateAvatar("100%", "1.3333"), ["border", "6px solid rgba(255, 255, 255, 0.85)"], ["box-shadow", "0 4px 12px rgba(0, 0, 0, 0.3)"]];
        tokensPrefix = "POSTAGE PAID \\00b7 ";
        break;
      case "vinyl":
        // Sleeve with the record itself as the art: grooved disc,
        // center label ring, side marker.
        wrap = [
          ["background-image", imp(`repeating-radial-gradient(circle at 50% 34%, rgba(255, 255, 255, 0.05) 0, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 5px), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("8px")],
          ["padding", imp("20px")],
          ...centered,
        ];
        before = frame("8px", `1px solid ${hexToRgba(k.borderColor, 45)}`);
        avatar = [...roundAvatar("74%"), ["border", `6px solid ${k.bg2}`], ["box-shadow", `0 0 0 2px ${k.borderColor}, 0 0 0 14px ${hexToRgba(k.ribbonBg, 55)}, 0 12px 24px rgba(0, 0, 0, 0.5)`]];
        name = [["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "0.8px"], ["font-size", "18px"]];
        tokensPrefix = "SIDE A \\00b7 ";
        break;
      case "cassette":
        wrap = [
          ["background-image", imp(`radial-gradient(circle at 14px 14px, ${k.borderColor} 0, ${k.borderColor} 3px, transparent 4px), radial-gradient(circle at calc(100% - 14px) 14px, ${k.borderColor} 0, ${k.borderColor} 3px, transparent 4px), radial-gradient(circle at 14px calc(100% - 14px), ${k.borderColor} 0, ${k.borderColor} 3px, transparent 4px), radial-gradient(circle at calc(100% - 14px) calc(100% - 14px), ${k.borderColor} 0, ${k.borderColor} 3px, transparent 4px), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("12px")],
          ["padding", imp("20px 22px")],
          ...centered,
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["left", "12%"], ["right", "12%"], ["bottom", "12px"], ["height", "26px"],
          ["border", `2px solid ${hexToRgba(k.borderColor, 70)}`], ["border-radius", "4px 4px 10px 10px"],
          ["background-image", imp("none")], ["background-color", imp("transparent")],
          ["box-shadow", imp("none")], ["pointer-events", "none"], ["z-index", "3"],
        ];
        // Reel window over the art: two hubs and a tape strip,
        // the part that makes it a cassette at a glance.
        after = [
          ["content", '""'], ["position", "absolute"], ["top", "54px"], ["left", "16%"], ["right", "16%"], ["height", "36px"],
          ["border", `2px solid ${hexToRgba(k.borderColor, 75)}`], ["border-radius", "8px"],
          ["background-image", imp(`radial-gradient(circle at 20% 50%, ${k.bg2} 0, ${k.bg2} 6px, ${k.borderColor} 7px, ${k.borderColor} 10px, transparent 11px), radial-gradient(circle at 80% 50%, ${k.bg2} 0, ${k.bg2} 6px, ${k.borderColor} 7px, ${k.borderColor} 10px, transparent 11px), linear-gradient(180deg, transparent 42%, rgba(0, 0, 0, 0.55) 42%, rgba(0, 0, 0, 0.55) 58%, transparent 58%)`)],
          ["background-color", imp("rgba(0, 0, 0, 0.28)")], ["box-shadow", imp("none")],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = [...plateAvatar("88%", "1.7778"), ["border-radius", "10px"], ["box-shadow", `inset 0 0 0 3px ${hexToRgba(k.bg2, 80)}`]];
        name = [["background-color", imp(k.ribbonBg)], ["color", imp(k.ribbonText)], ["border-radius", "4px"], ["padding", "3px 10px"], ["text-align", "center"]];
        tokensPrefix = "PLAY \\00b7 ";
        break;
      case "phone":
        wrap = [
          ["background-image", imp(`linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`3px solid ${k.borderColor}`)],
          ["border-radius", imp("30px")],
          ["padding", imp("34px 18px 30px")],
          ["box-shadow", imp(`inset 0 0 0 2px ${hexToRgba(k.borderColor, 35)}, 0 16px 30px rgba(0, 0, 0, 0.45)`)],
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["top", "10px"], ["left", "50%"],
          ["width", "84px"], ["height", "18px"], ["margin-left", "-42px"], ["border-radius", "999px"],
          ["background-image", imp("none")], ["background-color", imp(k.borderColor)],
          ["box-shadow", imp("none")], ["pointer-events", "none"], ["z-index", "4"],
        ];
        after = [
          ["content", '""'], ["position", "absolute"], ["bottom", "9px"], ["left", "50%"],
          ["width", "96px"], ["height", "4px"], ["margin-left", "-48px"], ["border-radius", "999px"],
          ["background-image", imp("none")], ["background-color", imp(hexToRgba(k.nameColor, 65))],
          ["box-shadow", imp("none")], ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = [...plateAvatar("100%", "0.8"), ["border-radius", "16px"]];
        tokensPrefix = "\\25ae\\25ae\\25ae\\25af ";
        break;
      case "wanted":
        wrap = [
          ["background-image", imp(`radial-gradient(ellipse 80% 50% at 50% 30%, ${hexToRgba(k.borderColor, 20)}, transparent 70%), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("3px")],
          ["padding", imp("52px 22px 20px")],
          ["clip-path", "polygon(1% 0, 99% 1%, 100% 98%, 98% 100%, 2% 99%, 0 97%)"],
          ["filter", "drop-shadow(0 12px 18px rgba(0, 0, 0, 0.45))"],
          ...centered,
        ];
        before = ornament("WANTED", [["top", "14px"], ["left", "0"], ["right", "0"], ["text-align", "center"], ["color", k.nameColor], ["font-size", "30px"], ["font-weight", "800"], ["letter-spacing", "8px"]]);
        after = frame("10px", `3px double ${hexToRgba(k.borderColor, 80)}`);
        avatar = [...plateAvatar("82%", "0.8"), ["border", `3px double ${k.borderColor}`]];
        name = [["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "1px"],
          // The folder surface's name tab truncates with an
          // ellipsis; a wanted poster's name must wrap whole.
          ["white-space", "normal"], ["overflow", "visible"], ["text-overflow", "clip"],
          ["max-width", "100%"], ["align-self", "stretch"], ["margin", "12px 0 0"],
          ["padding", "4px 8px"], ["background-color", imp(k.ribbonBg)], ["color", imp(k.ribbonText)]];
        tokensPrefix = "REWARD \\00b7 ";
        break;
      case "badge":
        // ID badge on a lanyard strap, punched slot, round photo.
        wrap = [
          ["background-image", imp(`linear-gradient(180deg, ${hexToRgba(k.ribbonBg, 85)} 0, ${hexToRgba(k.ribbonBg, 85)} 30px, transparent 30px), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("16px")],
          ["padding", imp("52px 20px 20px")],
          ...centered,
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["top", "-26px"], ["left", "50%"],
          ["width", "36px"], ["height", "34px"], ["margin-left", "-18px"],
          ["background-image", imp(`linear-gradient(90deg, ${k.ribbonBg}, ${k.borderColor}, ${k.ribbonBg})`)],
          ["background-color", imp("transparent")], ["box-shadow", imp("0 4px 8px rgba(0, 0, 0, 0.35)")],
          ["clip-path", "polygon(18% 0, 82% 0, 100% 100%, 0 100%)"],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        after = [
          ["content", '""'], ["position", "absolute"], ["top", "38px"], ["left", "50%"],
          ["width", "44px"], ["height", "8px"], ["margin-left", "-22px"], ["border-radius", "999px"],
          ["background-image", imp("none")], ["background-color", imp(k.bg2)],
          ["box-shadow", imp(`inset 0 1px 3px rgba(0, 0, 0, 0.7), 0 0 0 1px ${hexToRgba(k.borderColor, 60)}`)],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = roundAvatar("58%");
        name = [["text-align", "center"]];
        tokensPrefix = "ID \\00b7 ";
        break;
      case "plaque":
        // Museum wall plaque: engraved name, double-ruled frame.
        wrap = [
          ["background-image", imp(`linear-gradient(180deg, rgba(255, 255, 255, 0.09), transparent 30%, rgba(0, 0, 0, 0.22)), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`3px double ${k.borderColor}`)],
          ["border-radius", imp("6px")],
          ["padding", imp("24px 16px 20px")],
          ["box-shadow", imp("inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -2px 6px rgba(0, 0, 0, 0.4), 0 14px 26px rgba(0, 0, 0, 0.45)")],
          ...centered,
        ];
        before = frame("9px", `1px solid ${hexToRgba(k.borderColor, 65)}`);
        avatar = archAvatar("64%");
        name = [["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "1px"], ["text-shadow", "0 -1px 1px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.22)"]];
        tokensPrefix = "\\2116 ";
        break;
      case "stainedglass":
        wrap = [
          ["background-image", imp(`repeating-linear-gradient(45deg, rgba(8, 6, 10, 0.55) 0, rgba(8, 6, 10, 0.55) 2px, transparent 2px, transparent 46px), repeating-linear-gradient(-45deg, rgba(8, 6, 10, 0.55) 0, rgba(8, 6, 10, 0.55) 2px, transparent 2px, transparent 46px), radial-gradient(circle at 22% 18%, ${hexToRgba(k.ribbonBg, 55)}, transparent 46%), radial-gradient(circle at 82% 30%, ${hexToRgba(k.borderColor, 45)}, transparent 48%), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp("3px solid rgba(10, 8, 12, 0.92)")],
          ["border-radius", imp("120px 120px 10px 10px")],
          ["padding", imp("34px 22px 20px")],
          ["box-shadow", imp(`0 0 0 2px ${k.borderColor}, 0 16px 30px rgba(0, 0, 0, 0.5)`)],
          ...centered,
        ];
        before = frame("8px", "2px solid rgba(10, 8, 12, 0.8)");
        avatar = [...archAvatar("82%"), ["border", "3px solid rgba(10, 8, 12, 0.92)"], ["box-shadow", `0 0 0 2px ${k.borderColor}, 0 0 26px ${hexToRgba(k.borderColor, 45)}`]];
        name = [["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "1px"], ["font-size", "18px"]];
        tokensPrefix = "\\2726 ";
        break;
      case "potion":
        // Bottle silhouette: cork, neck, shoulders, bubbling liquid.
        wrap = [
          ["background-image", imp(`radial-gradient(circle at 30% 78%, rgba(255, 255, 255, 0.35) 0, rgba(255, 255, 255, 0.35) 5px, transparent 7px), radial-gradient(circle at 68% 86%, rgba(255, 255, 255, 0.3) 0, rgba(255, 255, 255, 0.3) 4px, transparent 6px), radial-gradient(circle at 52% 66%, rgba(255, 255, 255, 0.28) 0, rgba(255, 255, 255, 0.28) 3px, transparent 5px), linear-gradient(180deg, ${hexToRgba(k.ribbonBg, 45)} 0, ${hexToRgba(k.ribbonBg, 45)} 34%, ${hexToRgba(k.borderColor, 55)} 62%, ${k.bg2} 100%), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp("none")],
          ["border-radius", imp("0")],
          ["padding", imp("64px 30px 24px")],
          ["clip-path", "polygon(38% 4%, 62% 4%, 62% 16%, 88% 30%, 96% 48%, 96% 92%, 88% 100%, 12% 100%, 4% 92%, 4% 48%, 12% 30%, 38% 16%)"],
          ["filter", "drop-shadow(0 14px 20px rgba(0, 0, 0, 0.5))"],
          ...centered,
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["top", "0"], ["left", "50%"],
          ["width", "52px"], ["height", "26px"], ["margin-left", "-26px"], ["border-radius", "5px 5px 2px 2px"],
          ["background-image", imp("repeating-linear-gradient(90deg, rgba(90, 60, 30, 0.55) 0, rgba(90, 60, 30, 0.55) 2px, transparent 2px, transparent 7px), linear-gradient(180deg, #c8a06a, #9a743f)")],
          ["background-color", imp("transparent")], ["box-shadow", imp("none")],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = roundAvatar("62%");
        name = [["text-align", "center"], ["font-size", "18px"]];
        tokensPrefix = "\\2726 ";
        break;
      case "scroll":
        wrap = [
          ["background-image", imp(`repeating-linear-gradient(180deg, transparent 0, transparent 27px, ${hexToRgba(k.borderColor, 18)} 27px, ${hexToRgba(k.borderColor, 18)} 28px), linear-gradient(90deg, ${hexToRgba(k.borderColor, 35)}, transparent 12%, transparent 88%, ${hexToRgba(k.borderColor, 35)}), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`1px solid ${k.borderColor}`)],
          ["border-radius", imp("4px")],
          ["padding", imp("36px 22px")],
          ...centered,
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["top", "-9px"], ["left", "-8px"], ["right", "-8px"], ["height", "20px"],
          ["border-radius", "999px"],
          ["background-image", imp(`linear-gradient(180deg, ${k.bg1}, ${k.borderColor} 55%, ${k.bg2})`)],
          ["background-color", imp("transparent")], ["box-shadow", imp("0 4px 10px rgba(0, 0, 0, 0.4)")],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        after = [
          ["content", '""'], ["position", "absolute"], ["bottom", "-9px"], ["left", "-8px"], ["right", "-8px"], ["height", "20px"],
          ["border-radius", "999px"],
          ["background-image", imp(`linear-gradient(0deg, ${k.bg1}, ${k.borderColor} 55%, ${k.bg2})`)],
          ["background-color", imp("transparent")], ["box-shadow", imp("0 -4px 10px rgba(0, 0, 0, 0.35)")],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = plateAvatar("84%", "1.3333");
        name = [["text-align", "center"]];
        tokensPrefix = "\\2766 ";
        break;
      case "coffin":
        wrap = [
          ["background-image", imp(`linear-gradient(90deg, rgba(0, 0, 0, 0.35), transparent 14%, transparent 86%, rgba(0, 0, 0, 0.35)), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp("none")],
          ["border-radius", imp("0")],
          ["padding", imp("56px 34px 30px")],
          ["clip-path", "polygon(30% 0, 70% 0, 92% 18%, 84% 100%, 16% 100%, 8% 18%)"],
          ["filter", "drop-shadow(0 16px 22px rgba(0, 0, 0, 0.55))"],
          ...centered,
        ];
        before = ornament("\\271d", [["top", "12px"], ["left", "0"], ["right", "0"], ["text-align", "center"], ["color", k.borderColor], ["font-size", "26px"]]);
        avatar = archAvatar("72%");
        name = [["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "0.8px"], ["font-size", "18px"]];
        tokensPrefix = "R.I.P. \\00b7 ";
        break;
      case "keyhole":
        // Arched door with a brass keyhole over the art.
        wrap = [
          ["background-image", imp(`radial-gradient(ellipse 70% 34% at 50% 12%, ${hexToRgba(k.borderColor, 30)}, transparent 65%), repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.28) 0, rgba(0, 0, 0, 0.28) 2px, transparent 2px, transparent 52px), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["border", imp(`3px solid ${k.borderColor}`)],
          ["border-radius", imp("130px 130px 8px 8px")],
          ["padding", imp("58px 24px 20px")],
          ["box-shadow", imp("inset 0 0 40px rgba(0, 0, 0, 0.55), 0 16px 30px rgba(0, 0, 0, 0.5)")],
          ...centered,
        ];
        before = [
          ["content", '""'], ["position", "absolute"], ["top", "16px"], ["left", "50%"],
          ["width", "30px"], ["height", "38px"], ["margin-left", "-15px"],
          ["background-image", imp(`radial-gradient(circle at 50% 34%, rgba(5, 4, 6, 0.95) 0, rgba(5, 4, 6, 0.95) 8px, transparent 9px), linear-gradient(180deg, transparent 40%, rgba(5, 4, 6, 0.95) 42%, rgba(5, 4, 6, 0.95) 92%, transparent 94%)`)],
          ["background-color", imp("transparent")],
          ["box-shadow", imp(`0 0 0 2px ${hexToRgba(k.borderColor, 70)}`)],
          ["border-radius", "90px 90px 80px 80px"],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = roundAvatar("66%");
        name = [["text-align", "center"]];
        tokensPrefix = "\\26bf ";
        break;
      case "recipe":
        // Recipe index card: berry header band, punched binder
        // holes and a red margin rule down the left, ruled lines
        // for the writing, a cookie badge on the band, piped
        // frosting scallops along the foot, cake on the token
        // line. Content sits right of the margin rule.
        wrap = [
          ["background-image", imp(`linear-gradient(90deg, ${k.ribbonBg}, ${k.borderColor}), radial-gradient(circle at 18px 26px, rgba(90, 52, 33, 0.9) 0, rgba(90, 52, 33, 0.9) 5px, rgba(255, 250, 240, 0.95) 6px, transparent 7px), linear-gradient(90deg, transparent 36px, ${hexToRgba(k.borderColor, 55)} 36px, ${hexToRgba(k.borderColor, 55)} 38px, transparent 38px), repeating-linear-gradient(180deg, transparent 0, transparent 27px, ${hexToRgba(k.borderColor, 20)} 27px, ${hexToRgba(k.borderColor, 20)} 28px), radial-gradient(ellipse 150px 80px at 88% 90%, rgba(255, 255, 255, 0.65), transparent 70%), linear-gradient(${k.angle}deg, ${k.bg1}, ${k.bg2})`)],
          ["background-size", imp("100% 36px, 36px 58px, 100% 100%, 100% 100%, 100% 100%, 100% 100%")],
          ["background-position", imp("left top, left 40px, left top, left 36px, left top, left top")],
          ["background-repeat", imp("no-repeat, repeat-y, no-repeat, no-repeat, no-repeat, no-repeat")],
          ["border", imp(`2px solid ${k.borderColor}`)],
          ["border-radius", imp("10px")],
          ["padding", imp("52px 20px 36px 52px")],
          ["transform", "rotate(-0.4deg)"],
        ];
        before = ornament("\\1F36A", [
          ["top", "8px"], ["right", "14px"], ["width", "44px"], ["height", "44px"],
          ["border", `2px dashed ${k.borderColor}`], ["border-radius", "50%"],
          ["background-color", imp(k.bg1)],
          ["font-size", "26px"], ["text-align", "center"], ["line-height", "44px"],
          ["transform", "rotate(10deg)"],
          ["box-shadow", "0 4px 10px rgba(90, 52, 33, 0.35)"],
        ]);
        after = [
          ["content", '""'], ["position", "absolute"], ["left", "0"], ["right", "0"], ["bottom", "0"], ["height", "16px"],
          ["background-image", imp(`radial-gradient(circle at 14px 100%, ${k.ribbonBg} 0, ${k.ribbonBg} 12px, transparent 13px)`)],
          ["background-size", imp("28px 16px")],
          ["background-position", imp("left bottom")],
          ["background-repeat", imp("repeat-x")],
          ["background-color", imp("transparent")], ["box-shadow", imp("none")],
          ["pointer-events", "none"], ["z-index", "4"],
        ];
        avatar = [...plateAvatar("100%", "1.3333"), ["border", "6px solid rgba(255, 250, 240, 0.95)"], ["box-shadow", `0 0 0 2px ${hexToRgba(k.borderColor, 55)}, 0 6px 14px rgba(90, 52, 33, 0.35)`], ["transform", "rotate(-1deg)"]];
        name = [["text-align", "left"], ["margin-top", "12px"], ["padding-bottom", "4px"], ["border-bottom", `2px dashed ${hexToRgba(k.borderColor, 55)}`]];
        tokensPrefix = "\\1F370\\00a0 FROM THE OVEN \\00b7\\00a0";
        break;
      default:
        break;
    }
    // Designs with a drop-shadow filter (wanted/coffin/potion) carry
    // depth there like clipped surfaces: hover/pulse deepen the
    // filter and keep box-shadow none.
    const designFilter = wrap.find(([prop]) => prop === "filter")?.[1];
    if (designFilter) cardRestFilter = designFilter;
    add("Bot cards — designs", W, [
      ["position", "relative"],
      ["transition", "transform 0.45s ease, box-shadow 0.3s ease, filter 0.3s ease"],
      ...wrap,
    ]);
    if (before) add("Bot cards — designs", `${W}:before`, before);
    if (after) add("Bot cards — designs", `${W}:after`, after);
    add("Bot cards — designs", `${W} .pp-cc-avatar`, [
      ...avatar,
      ["order", "1"],
      ["transition", "transform 0.45s ease, filter 0.25s ease"],
    ]);
    if (name.length) add("Bot cards — designs", `${W} .pp-cc-name`, [["order", "2"], ...name]);
    add("Bot cards — designs", `${W} .pp-cc-tags`, [["justify-content", design === "recipe" ? "flex-start" : "center"]]);
    if (["coffin", "potion", "wanted"].includes(design)) {
      // Clipped silhouettes would cut the chats ribbon where it
      // normally hangs past the corner; tuck it inside instead.
      add("Bot cards — designs", `${W} .pp-cc-ribbon`, [
        ["top", "26px"],
        ["right", "6px"],
      ]);
    }
    if (design === "recipe") {
      add("Bot cards — designs", `${W} .pp-cc-ribbon`, [
        ["top", "48px"],
        ["right", "6px"],
      ]);
    }
    if (tokensPrefix) {
      designTokensPrefix = true;
      add("Bot cards — designs", `${W} .pp-cc-tokens-count:before`, [
        ["content", `"${tokensPrefix}"`],
      ]);
    }
  }
  // Hover movements (non-book). Each mirrors on :focus-within so
  // keyboard visitors get the same motion; touch gets the rest
  // state, which is complete. Overlays reuse gradient layers 2/3
  // with pointer-events none. Keyframed movements (swing, shake,
  // float, pulse) are defined in animationCss and stilled under
  // prefers-reduced-motion along with every transform here.
  const MOVEMENTS = ["flip", "open", "slide", "unfold", "swing", "spin", "peel", "zoom", "shake", "float", "pulse", "shine", "curtain", "drawer"];
  if (!book && MOVEMENTS.includes(k.hover)) {
    const mv = k.hover;
    const origin =
      mv === "open" ? "0% 50%" : mv === "swing" || mv === "unfold" ? "50% 0%" : "50% 50%";
    add("Bot cards — movement", W, [
      ["transform-origin", origin],
      ["transition", "transform 0.55s cubic-bezier(0.25, 0.7, 0.3, 1), box-shadow 0.35s ease, filter 0.35s ease, background-color 0.4s ease"],
      ...(mv === "curtain"
        ? [["padding-left", imp("34px")], ["padding-right", imp("34px")]] as Array<[string, string]>
        : [] as Array<[string, string]>),
    ]);
    const bothMv = (suffix: string, decls: Array<[string, string]>) => {
      const join = suffix.startsWith(":") ? "" : " ";
      add("Bot cards — movement", `${W}:hover${join}${suffix}`, decls);
      add("Bot cards — movement", `${W}:focus-within${join}${suffix}`, decls);
    };
    const liftShadowMv = shadow(0, k.shadowY + 10, k.shadowBlur + 12, k.shadowColor, Math.min(92, k.shadowOpacity + 15));
    // Clipped/ticket surfaces and wanted/coffin/potion designs carry
    // depth in a drop-shadow filter (clip-path clips box-shadow):
    // keep box-shadow none and deepen the filter instead.
    const movementShadow: Array<[string, string]> = cardRestFilter
      ? [["box-shadow", imp("none")], ["filter", "drop-shadow(0 16px 24px rgba(0, 0, 0, 0.55))"]]
      : [["box-shadow", imp([...cardPreservedShadow, liftShadowMv].join(", "))]];
    const hoverWrap = (transform: string, extra: Array<[string, string]> = []) =>
      bothMv("", [
        ["transform", transform],
        ...movementShadow,
        ["z-index", "6"],
        ...extra,
      ]);
    switch (mv) {
      case "flip": {
        // Turn over to the back: wrapper rotates, every known
        // child counter-rotates (same trick as book flip) so text
        // is never mirrored; the face color swaps to bg2.
        hoverWrap("perspective(900px) translateY(-8px) rotateY(180deg) scale(1.02)", [
          ["background-color", imp(k.bg2)],
        ]);
        const counter: Array<[string, string]> = [
          ["transform", "perspective(700px) rotateY(-180deg)"],
          ["transition", "transform 0.55s cubic-bezier(0.25, 0.7, 0.3, 1)"],
        ];
        for (const child of [".pp-cc-name", ".pp-cc-avatar", ".pp-cc-creator-name", ".pp-cc-description", ".pp-cc-star-line", ".pp-cc-tags", ".pp-cc-tokens-count", ":before", ":after"]) {
          bothMv(child, counter);
        }
        bothMv(".pp-cc-ribbon", [
          ["transform", "perspective(700px) rotateY(-180deg) rotate(-38deg) scale(0.85)"],
          ["transition", "transform 0.55s cubic-bezier(0.25, 0.7, 0.3, 1)"],
        ]);
        break;
      }
      case "open":
        // Hinged at the left edge, swinging toward the viewer
        // like a door/card cover opening a crack.
        hoverWrap("perspective(1000px) rotateY(-17deg) translateY(-4px)");
        bothMv(".pp-cc-avatar", [["transform", "scale(1.02)"]]);
        break;
      case "slide":
        // Art slides up, words settle down into place.
        hoverWrap("translateY(-5px)");
        bothMv(".pp-cc-avatar", [["transform", "translateY(-9px) scale(1.03)"]]);
        bothMv(".pp-cc-description", [["transform", "translateY(3px)"], ["transition", "transform 0.45s ease"]]);
        bothMv(".pp-cc-tags", [["transform", "translateY(3px)"], ["transition", "transform 0.45s ease"]]);
        break;
      case "unfold":
        hoverWrap("perspective(1000px) rotateX(-13deg) translateY(-3px) scale(1.015)");
        break;
      case "swing":
        bothMv("", [
          ["animation", "profile-card-swing 1.7s ease-in-out infinite alternate"],
          ...movementShadow,
          ["z-index", "6"],
        ]);
        break;
      case "spin":
        // Coin spin: full turn, ends front-facing and readable.
        hoverWrap("perspective(900px) translateY(-8px) rotateY(360deg) scale(1.02)");
        break;
      case "peel": {
        hoverWrap("translateY(-4px) rotate(-0.6deg)");
        add("Bot cards — movement", `${W} .pp-cc-gradient-3`, [
          ["position", imp("absolute")],
          ["right", imp("0")],
          ["bottom", imp("0")],
          ["top", imp("auto")],
          ["left", imp("auto")],
          ["width", "20px"],
          ["height", "20px"],
          ["opacity", imp("1")],
          ["background-image", imp(`linear-gradient(315deg, transparent 49%, ${hexToRgba(k.bg1, 92)} 50%, ${hexToRgba(k.borderColor, 85)} 100%)`)],
          ["background-color", imp("transparent")],
          ["box-shadow", imp("-3px -3px 8px rgba(0, 0, 0, 0.35)")],
          ["pointer-events", "none"],
          ["z-index", "5"],
          ["transition", "width 0.45s ease, height 0.45s ease"],
        ]);
        bothMv(".pp-cc-gradient-3", [["width", "68px"], ["height", "68px"]]);
        break;
      }
      case "zoom":
        hoverWrap("scale(1.03)");
        bothMv(".pp-cc-avatar", [["transform", "scale(1.08)"]]);
        break;
      case "shake":
        bothMv("", [
          ["animation", "profile-card-shake 0.45s ease-in-out 2"],
          ...movementShadow,
          ["z-index", "6"],
        ]);
        break;
      case "float":
        bothMv("", [
          ["animation", "profile-card-float 2.4s ease-in-out infinite"],
          ...movementShadow,
          ["z-index", "6"],
        ]);
        break;
      case "pulse":
        bothMv("", [
          ["animation", "profile-card-pulse 1.6s ease-in-out infinite"],
          ["transform", "translateY(-4px)"],
          ["z-index", "6"],
        ]);
        break;
      case "shine": {
        hoverWrap("translateY(-5px)");
        add("Bot cards — movement", `${W} .pp-cc-gradient-3`, [
          ["position", imp("absolute")],
          ["top", imp("0")],
          ["right", imp("0")],
          ["bottom", imp("0")],
          ["left", imp("0")],
          ["width", imp("auto")],
          ["height", imp("auto")],
          ["opacity", imp("0")],
          ["background-image", imp("linear-gradient(105deg, transparent 38%, rgba(255, 255, 255, 0.30) 50%, transparent 62%)")],
          ["background-size", imp("250% 100%")],
          ["background-position", imp("130% 0")],
          ["background-repeat", imp("no-repeat")],
          ["background-color", imp("transparent")],
          ["box-shadow", imp("none")],
          ["border-radius", "inherit"],
          ["pointer-events", "none"],
          ["z-index", "5"],
          ["transition", "opacity 0.25s ease, background-position 0.75s ease"],
        ]);
        bothMv(".pp-cc-gradient-3", [
          ["opacity", imp("1")],
          ["background-position", imp("-130% 0")],
        ]);
        break;
      }
      case "curtain": {
        // Folded drapes at both edges retract on hover; at rest
        // they only cover the padded margins, never the words.
        hoverWrap("translateY(-4px)");
        const drape = (side: "left" | "right"): Array<[string, string]> => [
          ["position", imp("absolute")],
          ["top", imp("0")],
          ["bottom", imp("0")],
          [side, imp("0")],
          [side === "left" ? "right" : "left", imp("auto")],
          ["width", "26px"],
          ["height", imp("auto")],
          ["opacity", imp("1")],
          ["background-image", imp(`repeating-linear-gradient(90deg, ${hexToRgba(k.ribbonBg, 92)} 0, ${hexToRgba(k.ribbonBg, 92)} 5px, ${hexToRgba(k.bg2, 92)} 5px, ${hexToRgba(k.bg2, 92)} 10px)`)],
          ["background-color", imp("transparent")],
          ["box-shadow", imp(side === "left" ? "6px 0 12px rgba(0, 0, 0, 0.4)" : "-6px 0 12px rgba(0, 0, 0, 0.4)")],
          ["pointer-events", "none"],
          ["z-index", "5"],
          ["transition", "width 0.55s cubic-bezier(0.25, 0.7, 0.3, 1)"],
        ];
        add("Bot cards — movement", `${W} .pp-cc-gradient-2`, drape("left"));
        add("Bot cards — movement", `${W} .pp-cc-gradient-3`, drape("right"));
        bothMv(".pp-cc-gradient-2", [["width", "7px"]]);
        bothMv(".pp-cc-gradient-3", [["width", "7px"]]);
        break;
      }
      case "drawer": {
        // Card pulls down out of its slot; the dark slot shadow
        // opens along the top edge.
        hoverWrap("translateY(9px)");
        add("Bot cards — movement", `${W} .pp-cc-gradient-3`, [
          ["position", imp("absolute")],
          ["top", imp("0")],
          ["left", imp("0")],
          ["right", imp("0")],
          ["bottom", imp("auto")],
          ["width", imp("auto")],
          ["height", "0"],
          ["opacity", imp("1")],
          ["background-image", imp("linear-gradient(180deg, rgba(0, 0, 0, 0.72), transparent)")],
          ["background-color", imp("transparent")],
          ["box-shadow", imp("none")],
          ["pointer-events", "none"],
          ["z-index", "5"],
          ["transition", "height 0.45s ease"],
        ]);
        bothMv(".pp-cc-gradient-3", [["height", "18px"]]);
        break;
      }
      default:
        break;
    }
  }
  const headstone = !book && (k.surface === "headstone" || k.surface === "tombstone");
  // Card composition by surface: which surfaces center their
  // contents like an object (ticket, label, stone) vs. run
  // left-aligned like a document (folder, window, tape).
  const centeredCard = !book && !polaroid && ["ticket", "label", "tombstone", "headstone", "stained", "greenhouse", "manor", "jukebox", "frost", "scrapbook", "victorian", "arch", "cathedral", "neon", "brassplate"].includes(k.surface);
  const plateCard = !book && !polaroid && ["window", "poster", "messenger", "buddylist", "flower"].includes(k.surface);
  add("Bot cards", ".pp-cc-avatar", [
    ...(book || polaroid
      ? [["border-radius", `${k.imageRadius}px`] as [string, string], ["object-fit", "cover"] as [string, string]]
      : []),
    ...(book
      ? [
          // Cover plate under the title: aged-paper mat, gilt edge,
          // inner shadow so the art sits recessed in the board.
          ["order", "2"] as [string, string],
          ["align-self", "center"] as [string, string],
          ["width", imp("64%")] as [string, string],
          ["height", imp("auto")] as [string, string],
          ["aspect-ratio", "0.8"] as [string, string],
          ["box-sizing", "border-box"] as [string, string],
          ["margin-top", "12px"] as [string, string],
          ["padding", "5px"] as [string, string],
          ["background-color", imp(k.pageColor)] as [string, string],
          ["border", `1px solid ${gilt}`] as [string, string],
          ["box-shadow", `0 0 0 1px ${hexToRgba(gilt, 45)}, inset 0 0 18px rgba(0, 0, 0, 0.45), 0 8px 16px rgba(0, 0, 0, 0.55)`] as [string, string],
          ["position", "relative"] as [string, string],
          ["z-index", "3"] as [string, string],
          ["transition", `transform ${turn}, opacity 0.3s ease, width 0.5s ease, margin-top 0.5s ease, filter 0.25s ease`] as [string, string],

        ]
      : polaroid
        ? [["border", "none"] as [string, string]]
        : ((): Array<[string, string]> => {
            // Art proportion/frame per surface: the silhouette
            // change that makes a ticket/label/stone read at a
            // glance. Order: plate surfaces put the name first.
            const base: Array<[string, string]> = [
              ["order", plateCard || k.surface === "folder" ? "2" : "1"],
              ["object-fit", "cover"],
              ["box-sizing", "border-box"],
            ];
            switch (k.surface) {
              case "window":
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", "2px inset #808080"], ["border-radius", "0"], ["box-shadow", "inset 1px 1px 0 rgba(0, 0, 0, 0.4)"], ["margin-top", "10px"]];
              case "messenger":
              case "buddylist":
              case "flower":
                // Display-picture art in a chat window: rounded,
                // accent-ringed, presence-dot shadow.
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", `2px solid ${k.borderColor}`], ["border-radius", "12px"], ["box-shadow", `0 0 0 3px ${hexToRgba(k.borderColor, 25)}, 0 8px 18px rgba(0, 0, 0, 0.18)`], ["margin-top", "10px"]];
              case "poster":
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", `2px solid ${k.borderColor}`], ["border-radius", "2px"], ["margin-top", "10px"]];
              case "label":
                return [...base, ["align-self", "center"], ["width", imp("68%")], ["height", imp("auto")], ["aspect-ratio", "0.8"], ["border", `3px double ${k.borderColor}`], ["border-radius", "40px 40px 6px 6px"], ["padding", "4px"], ["background-color", imp(k.bg1)], ["margin-top", "6px"]];
              case "folder":
                return [...base, ["align-self", "center"], ["width", imp("88%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", "7px solid #fdfaf0"], ["border-radius", "2px"], ["box-shadow", "0 5px 12px rgba(60, 45, 20, 0.45)"], ["transform", "rotate(-1.2deg)"], ["margin-top", "8px"]];
              case "ticket":
                return [...base, ["align-self", "center"], ["width", imp("92%")], ["height", imp("auto")], ["aspect-ratio", "1.6"], ["border", `2px dashed ${k.borderColor}`], ["border-radius", "4px"], ["margin-top", "4px"]];
              case "jukebox":
                return [...base, ["align-self", "center"], ["width", imp("84%")], ["height", imp("auto")], ["aspect-ratio", "0.8"], ["border", `2px solid ${k.borderColor}`], ["border-radius", "48px 48px 10px 10px"], ["box-shadow", `0 0 0 2px rgba(15, 94, 99, 0.85), 0 0 18px ${hexToRgba(k.borderColor, 65)}`], ["margin-top", "2px"]];
              case "tombstone":
              case "headstone":
                return [...base, ["align-self", "center"], ["width", imp("80%")], ["height", imp("auto")], ["aspect-ratio", "0.8"], ["border", `2px solid ${k.borderColor}`], ["border-radius", "52px 52px 6px 6px"], ["box-shadow", "inset 0 0 24px rgba(0, 0, 0, 0.5)"], ["margin-top", "2px"]];
              case "stained":
              case "cathedral":
                return [...base, ["align-self", "center"], ["width", imp("82%")], ["height", imp("auto")], ["aspect-ratio", "0.8"], ["border", "3px solid rgba(10, 8, 10, 0.9)"], ["border-radius", "52px 52px 6px 6px"], ["box-shadow", `0 0 0 2px ${k.borderColor}`], ["margin-top", "6px"]];
              case "greenhouse":
              case "arch":
                return [...base, ["align-self", "center"], ["width", imp("84%")], ["height", imp("auto")], ["aspect-ratio", "0.8"], ["border", `3px solid ${k.borderColor}`], ["border-radius", "52px 52px 8px 8px"], ["margin-top", "2px"]];
              case "manor":
              case "victorian":
                return [...base, ["align-self", "center"], ["width", imp("82%")], ["height", imp("auto")], ["aspect-ratio", "0.8"], ["border", `3px double ${k.borderColor}`], ["border-radius", "44px 44px 6px 6px"], ["box-shadow", "0 10px 22px rgba(0, 0, 0, 0.6)"], ["margin-top", "2px"]];
              case "brassplate":
                // Porthole / gauge art: round, double brass ring.
                return [...base, ["align-self", "center"], ["width", imp("76%")], ["height", imp("auto")], ["aspect-ratio", "1"], ["border", `3px double ${k.borderColor}`], ["border-radius", "50%"], ["box-shadow", `0 0 0 3px rgba(20, 14, 6, 0.85), 0 0 0 5px ${hexToRgba(k.borderColor, 60)}, inset 0 0 24px rgba(0, 0, 0, 0.5)`], ["margin-top", "6px"]];
              case "frost":
                return [...base, ["align-self", "center"], ["width", imp("86%")], ["height", imp("auto")], ["aspect-ratio", "1"], ["border", `2px solid ${k.borderColor}`], ["border-radius", "50%"], ["box-shadow", `0 0 20px ${hexToRgba(k.borderColor, 55)}`], ["margin-top", "4px"]];
              case "scrapbook":
                return [...base, ["align-self", "center"], ["width", imp("94%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", "6px solid #ffffff"], ["border-radius", "3px"], ["box-shadow", "0 4px 10px rgba(44, 38, 35, 0.3)"], ["transform", "rotate(-1deg)"], ["margin-top", "2px"]];
              case "vhs":
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", `1px solid ${k.borderColor}`], ["border-radius", "0"], ["box-shadow", "3px 0 0 rgba(255, 0, 60, 0.4), -3px 0 0 rgba(0, 180, 255, 0.4)"]];
              case "noir":
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.6"], ["border", `1px solid ${k.borderColor}`], ["border-radius", "2px"], ["box-shadow", "0 12px 24px rgba(0, 0, 0, 0.65)"]];
              case "dossier":
                return [...base, ["align-self", "center"], ["width", imp("88%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", `1px dashed ${k.borderColor}`], ["border-radius", "2px"], ["margin-top", "4px"]];
              case "terminal":
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", `1px solid ${k.borderColor}`], ["border-radius", "2px"], ["box-shadow", `inset 0 0 24px ${hexToRgba(k.borderColor, 30)}`]];
              case "chalk":
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", "2px dashed rgba(232, 237, 240, 0.55)"], ["border-radius", "2px"], ["margin-top", "4px"]];
              case "neon":
                return [...base, ["align-self", "center"], ["width", imp("88%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", `2px solid ${k.borderColor}`], ["border-radius", "14px"], ["box-shadow", `0 0 18px ${hexToRgba(k.borderColor, 65)}`], ["margin-top", "2px"]];
              default:
                return [...base, ["width", imp("100%")], ["height", imp("auto")], ["aspect-ratio", "1.3333"], ["border", "none"], ["border-radius", `${k.imageRadius}px`]];
            }
          })()),
    ...(polaroid
      ? [
          ["aspect-ratio", "1"] as [string, string],
          ["width", imp("100%")] as [string, string],
          ["height", imp("auto")] as [string, string],
          ["filter", k.imageFilter !== "none" ? imageFilterValue(k.imageFilter) : "sepia(0.45) contrast(0.95) brightness(1.05)"] as [string, string],
          ["transition", "filter 0.25s ease"] as [string, string],
        ]
      : k.imageFilter !== "none"
        ? [
            ["filter", imageFilterValue(k.imageFilter)] as [string, string],
            // Book plate transition above already covers filter;
            // a second transition declaration would override it
            // and snap the plate's counter-rotation in flip mode.
            ...(book
              ? []
              : [["transition", "filter 0.25s ease"] as [string, string]]),
          ]
        : [] as Array<[string, string]>),
  ]);
  if ((k.imageFilter !== "none" || polaroid) && k.imageHoverColor) {
    add("Bot cards", ".pp-cc-wrapper:hover .pp-cc-avatar", [["filter", "none"]]);
  }
  add("Bot cards", ".pp-cc-name", [
    ["font-family", k.nameFont],
    ["font-size", `${book ? Math.min(19, Math.max(16, k.nameSize - 4)) : k.nameSize}px`],
    ["font-weight", "700"],
    ["color", !book && !polaroid && ["window", "poster", "folder", "messenger", "buddylist", "flower"].includes(k.surface) ? k.ribbonText : k.nameColor],
    ["line-height", "1.22"],
    ...(book
      ? [
          // Cover title at the top (the live DOM already puts the
          // name first), embossed gilt type between double rules,
          // clamped to two lines so long titles can't stretch the
          // cover. Debossed: dark shadow above, lit edge below.
          ["order", "1"] as [string, string],
          ["text-transform", k.nameTransform] as [string, string],
          ["text-align", "center"] as [string, string],
          ["letter-spacing", "0.8px"] as [string, string],
          ["margin", "2px 0 0"] as [string, string],
          ["padding", "8px 4px"] as [string, string],
          ["border-top", `3px double ${hexToRgba(gilt, 65)}`] as [string, string],
          ["border-bottom", `3px double ${hexToRgba(gilt, 65)}`] as [string, string],
          ["text-shadow", "0 -1px 1px rgba(0, 0, 0, 0.85), 0 1px 0 rgba(255, 240, 210, 0.16), 0 2px 6px rgba(0, 0, 0, 0.6)"] as [string, string],
          ["white-space", imp("normal")] as [string, string],
          ["text-overflow", "clip"] as [string, string],
          ["display", "-webkit-box"] as [string, string],
          ["-webkit-box-orient", "vertical"] as [string, string],
          // 4 = fleuron line + three title lines at book width.
          ["-webkit-line-clamp", "4"] as [string, string],
          ["overflow", "hidden"] as [string, string],
          ["max-height", "5.2em"] as [string, string],
          ["position", "relative"] as [string, string],
          ["z-index", "8"] as [string, string],
          ["transition", `transform ${turn}, opacity 0.3s ease`] as [string, string],

        ]
      : polaroid
        ? [["text-transform", k.nameTransform] as [string, string], ["order", "2"] as [string, string]]
        : ((): Array<[string, string]> => {
            switch (k.surface) {
              case "window":
                return [["order", "1"], ["margin", "-38px -8px 0"], ["padding", "3px 10px"], ["background-color", imp(k.ribbonBg)], ["background-image", imp(`linear-gradient(90deg, ${k.ribbonBg}, ${hexToRgba(k.ribbonBg, 70)})`)], ["text-align", "left"], ["letter-spacing", "0.5px"], ["white-space", "normal"], ["overflow", "visible"], ["text-overflow", "clip"], ["line-height", "1.15"]];
              case "messenger":
              case "buddylist":
              case "flower":
                // Chat-window title bar: the name rides the
                // surface's band, gradient in the ribbon colors.
                return [["order", "1"], ["margin", "-38px -8px 0"], ["padding", "3px 10px"], ["background-color", imp(k.ribbonBg)], ["background-image", imp(`linear-gradient(90deg, ${k.ribbonBg}, ${hexToRgba(k.borderColor, 85)})`)], ["border-radius", "8px 8px 0 0"], ["text-align", "left"], ["letter-spacing", "0.3px"], ["white-space", "normal"], ["overflow", "visible"], ["text-overflow", "clip"], ["line-height", "1.15"]];
              case "poster":
                return [["order", "1"], ["margin", "0 -6px"], ["padding", "7px 6px"], ["background-color", imp(k.ribbonBg)], ["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "0.8px"], ["transform", "rotate(-0.6deg)"]];
              case "folder":
                return [["order", "1"], ["align-self", "flex-start"], ["margin", "-40px 0 0 -6px"], ["padding", "2px 12px"], ["background-color", imp(k.ribbonBg)], ["text-transform", "uppercase"], ["letter-spacing", "1px"], ["white-space", "nowrap"], ["overflow", "hidden"], ["text-overflow", "ellipsis"], ["max-width", "92%"]];
              case "ticket":
                return [["order", "2"], ["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "1px"], ["border-bottom", `2px dashed ${k.borderColor}`], ["padding-bottom", "7px"], ["margin-top", "12px"]];
              case "label":
                return [["order", "2"], ["text-align", "center"], ["text-transform", "uppercase"], ["letter-spacing", "1px"], ["border-top", `3px double ${k.borderColor}`], ["border-bottom", `3px double ${k.borderColor}`], ["padding", "7px 4px"], ["margin-top", "12px"]];
              case "jukebox":
                return [["order", "2"], ["text-align", "center"], ["margin-top", "12px"], ["text-shadow", `0 0 8px ${hexToRgba(k.borderColor, 85)}, 0 0 20px ${hexToRgba(k.borderColor, 55)}`]];
              case "tombstone":
              case "headstone":
                return [["order", "2"], ["text-transform", "uppercase"], ["text-align", "center"], ["letter-spacing", "1px"], ["margin-top", "12px"], ["text-shadow", "0 -1px 0 rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255, 255, 255, 0.14)"]];
              case "vhs":
                return [["order", "2"], ["text-transform", "uppercase"], ["letter-spacing", "1.5px"], ["margin-top", "10px"], ["text-shadow", "-1.5px 0 rgba(255, 0, 60, 0.55), 1.5px 0 rgba(0, 180, 255, 0.55)"]];
              case "noir":
                return [["order", "2"], ["font-style", "italic"], ["margin-top", "10px"], ["text-shadow", "0 0 12px rgba(240, 179, 92, 0.55)"]];
              case "scrapbook":
                return [["order", "2"], ["text-align", "center"], ["transform", "rotate(-1deg)"], ["margin-top", "10px"]];
              case "terminal":
                return [["order", "2"], ["text-transform", "uppercase"], ["letter-spacing", "1.5px"], ["margin-top", "10px"], ["text-shadow", `0 0 10px ${hexToRgba(k.borderColor, 80)}`]];
              case "chalk":
                return [["order", "2"], ["text-transform", "uppercase"], ["letter-spacing", "1px"], ["margin-top", "10px"], ["border-bottom", `3px solid ${k.borderColor}`], ["padding-bottom", "6px"]];
              case "neon":
                return [["order", "2"], ["text-align", "center"], ["margin-top", "12px"], ["text-shadow", `0 0 8px ${hexToRgba(k.borderColor, 90)}, 0 0 22px ${hexToRgba(k.borderColor, 60)}`]];
              default:
                return [["order", "2"], ["text-transform", k.nameTransform], ...(centeredCard ? [["text-align", "center"] as [string, string], ["margin-top", "12px"] as [string, string]] : [["margin-top", "10px"] as [string, string]])];
            }
          })()),
  ]);
  if (!book && !polaroid && k.surface === "window") {
    add("Bot cards", ".pp-cc-name:before", [["content", '"\u25a6 "']]);
    add("Bot cards", ".pp-cc-name:after", [["content", '"  \u2014 \u25a1 \u2715"'], ["float", "right"], ["letter-spacing", "2px"]]);
    add("Bot cards", ".pp-cc-creator-name:before", [["content", '"C:\\\\bots\\\\"']]);
    if (!designTokensPrefix) add("Bot cards", ".pp-cc-tokens-count:before", [["content", '"\u25a3 "']]);
  }
  if (!book && !polaroid && ["messenger", "buddylist", "flower"].includes(k.surface)) {
    // Presence dot + window glyphs on the title bar, screen
    // name line, and the blurb as a chat/away bubble. Generic
    // glyphs only — no brand logos.
    const dot = k.surface === "buddylist" ? "\uD83C\uDFC3 " : k.surface === "flower" ? "\uD83C\uDF3C " : "\u25cf ";
    add("Bot cards", ".pp-cc-name:before", [["content", `"${dot}"`], ["color", k.surface === "messenger" ? "#7be495" : k.ribbonText]]);
    add("Bot cards", ".pp-cc-name:after", [["content", '"  \u2014 \u25a1 \u2715"'], ["float", "right"], ["letter-spacing", "2px"]]);
    add("Bot cards", ".pp-cc-creator-name:before", [["content", k.surface === "buddylist" ? '"SN: "' : '"\u25cf online \u00b7 "']]);
    if (!designTokensPrefix) add("Bot cards", ".pp-cc-tokens-count:before", [
      ["content", k.surface === "flower" ? '"PETAL \u00b7 "' : k.surface === "buddylist" ? '"AWAY \u00b7 "' : '"\uD83D\uDCAC "'],
    ]);
    add("Bot cards", ".pp-cc-description", [
      ["background-color", imp(hexToRgba(k.borderColor, 12))],
      ["border", `1px solid ${hexToRgba(k.borderColor, 35)}`],
      ["border-radius", "4px 16px 16px 16px"],
      ["padding", "10px 12px"],
      ["margin-top", "10px"],
    ]);
  }
  if (!book && !polaroid && k.surface === "vhs") {
    add("Bot cards", ".pp-cc-name:before", [["content", '"\u25b6 "'], ["color", "#e05252"]]);
    if (!designTokensPrefix) add("Bot cards", ".pp-cc-tokens-count:before", [["content", '"SP "']]);
  }
  if (!book && !polaroid && k.surface === "folder") {
    add("Bot cards", ".pp-cc-creator-name:before", [["content", '"FILED BY "']]);
    if (!designTokensPrefix) add("Bot cards", ".pp-cc-tokens-count:before", [["content", '"EXHIBIT \u00b7 "']]);
  }
  if (!book && !polaroid && k.surface === "ticket") {
    if (!designTokensPrefix) add("Bot cards", ".pp-cc-tokens-count:before", [["content", '"ADMIT ONE \u00b7 "']]);
  }
  if (!book && !polaroid && k.surface === "label") {
    add("Bot cards", ".pp-cc-creator-name:before", [["content", '"\u211e "']]);
  }
  if (!book && !polaroid && k.surface === "terminal") {
    add("Bot cards", ".pp-cc-creator-name:before", [["content", '"\u003e "']]);
    if (!designTokensPrefix) add("Bot cards", ".pp-cc-tokens-count:before", [["content", '"MEM "']]);
  }
  add("Bot cards", ".pp-cc-creator-name", [
    ["font-family", k.creatorFont],
    ["color", k.creatorColor],
    ...(book
      ? [
          // Author line at the foot of the cover. margin-top: auto
          // pins it (and the metadata under it) to the bottom, so
          // author lines align across a shelf row.
          ["order", "5"] as [string, string],
          ["margin-top", "auto"] as [string, string],
          ["padding-top", "10px"] as [string, string],
          ["text-align", "center"] as [string, string],
          ["text-transform", "uppercase"] as [string, string],
          ["font-size", "9px"] as [string, string],
          ["letter-spacing", "0.8px"] as [string, string],
          ["width", "100%"] as [string, string],
          ["min-width", "0"] as [string, string],
          ["max-width", "100%"] as [string, string],
          ["white-space", "nowrap"] as [string, string],
          ["overflow", "hidden"] as [string, string],
          ["text-overflow", "ellipsis"] as [string, string],
          ["position", "relative"] as [string, string],
          ["z-index", "3"] as [string, string],
          ["transition", `transform ${turn}, opacity 0.35s ease`] as [string, string],
        ]
      : headstone
        ? [
            ["order", "3"] as [string, string],
            ["text-align", "center"] as [string, string],
            ["text-transform", "uppercase"] as [string, string],
            ["letter-spacing", "1.8px"] as [string, string],
            ["font-size", "12px"] as [string, string],
          ]
        : polaroid
          ? [["order", "3"] as [string, string]]
          : ([
              ["order", "3"],
              ...(centeredCard ? [["text-align", "center"] as [string, string]] : []),
              ...(["window", "folder", "vhs", "messenger", "buddylist", "flower"].includes(k.surface)
                ? [["font-size", "13px"] as [string, string], ["letter-spacing", "0.6px"] as [string, string], ["margin-top", "6px"] as [string, string]]
                : []),
            ] as Array<[string, string]>)),
  ]);
  if (book) {
    // Fleuron over the title, author rules at the foot.
    add("Bot cards — book covers", ".pp-cc-name:before", [
      ["content", '"✦"'],
      ["display", "block"],
      ["color", gilt],
      ["font-size", "11px"],
      ["letter-spacing", "6px"],
      ["margin-bottom", "5px"],
      ["text-shadow", "none"],
    ]);
    add("Bot cards — book covers", ".pp-cc-creator-name:before", [
      ["content", '"— "'],
      ["color", gilt],
    ]);
    add("Bot cards — book covers", ".pp-cc-creator-name:after", [
      ["content", '" —"'],
      ["color", gilt],
    ]);
    // Demotion that makes cover proportions possible (live cards
    // run ~950px tall on description alone). In lift mode the
    // description is a clamped three-line blurb on the cover. In
    // spread/flip mode it is the book's page: absolutely
    // positioned inside the silhouette (opening moves no layout —
    // the book never grows, neighbors never shift), transparent
    // at rest. In spread it fills almost the entire card
    // (22px top/bottom) under the swinging cover board, spine
    // and page block visible around it; in flip it is the
    // back-cover blurb at the set height. Tradeoff, stated
    // in the UI: the closed cover shows title, plate, author,
    // and catalog tags, no blurb — the description is the page
    // you open to. Full text also stays on the character page;
    // long text scrolls inside the page.
    const flippingPage = openMode === "flip";
    const pageGutter = flippingPage
      ? `linear-gradient(90deg, rgba(96, 74, 44, 0.35) 0, ${k.pageColor} 8px, ${k.pageColor} calc(100% - 26px), rgba(0, 0, 0, 0.45) calc(100% - 16px), ${k.endpaperColor} calc(100% - 12px), ${k.endpaperColor} 100%)`
      : `linear-gradient(90deg, ${k.endpaperColor} 0, ${k.endpaperColor} 12px, rgba(0, 0, 0, 0.45) 16px, ${k.pageColor} 26px, ${k.pageColor} calc(100% - 8px), rgba(96, 74, 44, 0.35) 100%)`;
    add("Bot cards — book covers", ".pp-cc-description", opens
      ? [
          ["position", "absolute"],
          ["left", `${spine + 8}px`],
          ["right", `${pageW + 8}px`],
          // Spread: page fills almost the entire card, 22px
          // from top and bottom, spine/frame visible around it.
          // Flip: back-cover blurb anchored at the foot.
          ["bottom", spread ? "22px" : `${pageH + 12}px`],
          ["top", spread ? "22px" : "auto"],
          ["width", "auto"],
          ["min-height", spread ? "0" : "190px"],
          ...(spread
            ? []
            : [
                ["max-height", `${openH}px`] as [string, string],
                ["max-height", `min(${openH}px, calc(100% - 54px))`] as [string, string],
              ]),
          ["overflow-y", "auto"],
          ["overflow-x", "hidden"],
          ["box-sizing", "border-box"],
          // Spread: under the cover board (z 9) and its
          // contents (z 10+), over the wrapper's leather face —
          // the board uncovers it as it swings away, and once
          // open nothing opaque sits over the text (the swung
          // contents are edge-on, faded, pointer-events none).
          // Flip: above every cover element on the back cover.
          ["z-index", spread ? "5" : "40"],
          ["transform-origin", flippingPage ? "100% 50%" : "0% 50%"],
          // No backface-visibility: hidden here: combined with
          // overflow-y: auto on a rotateY element it makes some
          // browsers flicker, vanish mid-swing, or drop the 3D
          // transform. In spread the page does not rotate at
          // all: flat and transparent at rest under the board,
          // revealed right-to-left as the board's fore-edge
          // travels around the spine hinge. Closing fades it
          // out promptly while the board swings back over it.
          // Flip mode rests already counter-rotated and
          // fades/scales in on the back cover.
          ["opacity", "0"],
          ["pointer-events", "none"],
          ...(flippingPage
            ? [["transform", "perspective(700px) rotateY(-180deg) scale(0.96)"] as [string, string]]
            : []),
          [
            "transition",
            flippingPage
              ? "transform 0.65s cubic-bezier(0.2, 0.7, 0.25, 1), opacity 0.4s ease"
              : "opacity 0.3s ease",
          ],
          ["padding", flippingPage ? "16px 32px 18px 14px" : "16px 14px 18px 32px"],
          [
            "background-image",
            imp(
              `${pageGutter}, repeating-linear-gradient(0deg, transparent 0, transparent 21px, rgba(96, 74, 44, 0.12) 21px, rgba(96, 74, 44, 0.12) 22px)`,
            ),
          ],
          ["background-color", imp(k.pageColor)],
          ["border", `1px solid ${hexToRgba(gilt, 75)}`],
          ["border-radius", flippingPage ? "8px 3px 3px 8px" : "3px 8px 8px 3px"],
          [
            "box-shadow",
            flippingPage
              ? "inset -20px 0 24px -14px rgba(0, 0, 0, 0.55), -14px 16px 28px rgba(0, 0, 0, 0.65)"
              : "inset 20px 0 24px -14px rgba(0, 0, 0, 0.55), 14px 16px 28px rgba(0, 0, 0, 0.65)",
          ],
        ]
      : [
          ["order", "3"],
          ["margin-top", "10px"],
          ["max-height", "56px"],
          ["overflow", "hidden"],
          ["box-sizing", "border-box"],
          ["padding", "0"],
          ["position", "relative"],
          ["z-index", "3"],
          ["transition", `transform ${turn}`],
        ]);
    if (opens) {
      // Page ink for everything the description carries; links
      // keep an accent. Set at rest so text doesn't restyle
      // mid-swing.
      // No universal selector: Janitor cuts the stylesheet at "*".
      add("Bot cards — book covers", ".pp-cc-description p, .pp-cc-description span, .pp-cc-description strong, .pp-cc-description em, .pp-cc-description li, .pp-cc-description div", [["color", pageInk]]);
      add("Bot cards — book covers", ".pp-cc-description a", [
        ["color", k.bookmarkColor],
        ["text-decoration", "underline"],
      ]);
      add("Bot cards — book covers", ".pp-cc-description p:first-letter", [
        ["font-family", k.nameFont],
        ["font-size", "2.1em"],
        ["line-height", "1"],
        ["color", k.bookmarkColor],
      ]);
      // Slim gilt scrollbar for the opened page's own scroll
      // (scoped to the description, never the whole page).
      add("Bot cards — book covers", ".pp-cc-description::-webkit-scrollbar", [
        ["width", "6px"],
      ]);
      add("Bot cards — book covers", ".pp-cc-description::-webkit-scrollbar-thumb", [
        ["background-color", hexToRgba(gilt, 70)],
        ["border-radius", "3px"],
      ]);
      add("Bot cards — book covers", ".pp-cc-description::-webkit-scrollbar-track", [
        ["background-color", "transparent"],
      ]);
    }
    add("Bot cards — book covers", ".pp-cc-description img", [
      ["max-width", "100%"],
      ["max-height", opens ? "190px" : "62px"],
      ["width", "auto"],
      ["object-fit", "cover"],
      ["display", "block"],
      ["margin", "0 auto"],
      ["border", `1px solid ${hexToRgba(gilt, 45)}`],
      ["transition", "max-height 0.5s ease"],
    ]);
    // The star glyph is an image live; tint it toward gilt.
    add("Bot cards — book covers", ".pp-cc-star-line img", [
      ["height", "13px"],
      ["width", "auto"],
      ["vertical-align", "middle"],
      ["filter", "sepia(1) saturate(2.6) hue-rotate(4deg) brightness(0.92)"],
      ["opacity", "0.9"],
    ]);
  }
  if (!book) {
    add("Bot cards", ".pp-cc-description", [
      ["order", polaroid ? "4" : "4"],
      ["margin-top", "8px"],
    ]);
  }
  add("Bot cards", ".pp-cc-description p", [
    // Opened book page sets its own ink below; emitting the cover
    // blurb color too left a duplicate color declaration in the
    // rule (the later one won, but the export read as a mistake).
    ...(book && opens ? [] : [["color", k.descColor] as [string, string]]),
    ...(book && opens
      ? [
          // Page text: left-aligned ink on the ruled page.
          // display:block (not -webkit-box) so the full text
          // shows even if Janitor strips line-clamp removal.
          ["font-family", c.page.font] as [string, string],
          ["font-size", `${Math.min(13, k.descSize) + 0.5}px`] as [string, string],
          ["font-style", "normal"] as [string, string],
          ["line-height", "1.55"] as [string, string],
          ["text-align", "left"] as [string, string],
          ["margin", "0"] as [string, string],
          ["opacity", "1"] as [string, string],
          ["display", "block"] as [string, string],
          ["-webkit-line-clamp", "unset"] as [string, string],
          ["overflow", "visible"] as [string, string],
          ["max-height", "none"] as [string, string],
          ["color", pageInk] as [string, string],
        ]
      : book
      ? [
          // Cover blurb (lift mode): small, italic, centered.
          ["font-family", c.page.font] as [string, string],
          ["font-size", `${Math.min(13, k.descSize)}px`] as [string, string],
          ["font-style", "italic"] as [string, string],
          ["line-height", "1.5"] as [string, string],
          ["text-align", "center"] as [string, string],
          ["margin", "0"] as [string, string],
          ["opacity", "0.94"] as [string, string],
          ["display", "-webkit-box"] as [string, string],
          ["-webkit-box-orient", "vertical"] as [string, string],
          ["-webkit-line-clamp", "3"] as [string, string],
          ["overflow", "hidden"] as [string, string],
          ["max-height", "4.5em"] as [string, string],
        ]
      : [
          ["font-size", `${k.descSize}px`] as [string, string],
          ["line-height", "1.5"] as [string, string],
          ["margin", "0"] as [string, string],
          ...(centeredCard || polaroid ? [["text-align", "center"] as [string, string]] : []),
          // Typed surfaces set descriptions in mono.
          ...(["dossier", "folder", "window", "vhs"].includes(k.surface)
            ? [["font-family", fontValue("Courier Prime")] as [string, string]]
            : []),
          // Object/design cards clamp the blurb so the object
          // keeps its proportions and one long description
          // cannot stretch the whole row into empty towers
          // (screenshot-vs-name audit 2026-12-27: every preset
          // with an unclamped blurb did exactly that); the full
          // text stays on the character page. Plain solid
          // standard cards (Janitor Dark) keep the full text.
          ...(k.style !== "standard" || k.surface !== "solid"
            ? [
                ["display", "-webkit-box"] as [string, string],
                ["-webkit-box-orient", "vertical"] as [string, string],
                ["-webkit-line-clamp", "4"] as [string, string],
                ["overflow", "hidden"] as [string, string],
                ["max-height", "6em"] as [string, string],
              ]
            : []),
        ]),
  ]);
  add("Bot cards", ".pp-cc-star-line", [
    ...(!book && !polaroid && k.divider !== "stars"
      ? k.divider === "dotted"
        ? [
            ["border-top", `2px dotted ${k.borderColor}`] as [string, string],
            ["color", k.borderColor] as [string, string],
            ["letter-spacing", "6px"] as [string, string],
            ["text-align", "center"] as [string, string],
            ["opacity", "0.9"] as [string, string],
          ]
        : k.divider === "double"
          ? [
              ["border-top", `3px double ${k.borderColor}`] as [string, string],
              ["color", k.borderColor] as [string, string],
              ["letter-spacing", "6px"] as [string, string],
              ["text-align", "center"] as [string, string],
              ["opacity", "0.9"] as [string, string],
            ]
          : k.divider === "hazard"
            ? [
                ["border-top", "none"] as [string, string],
                ["height", "8px"] as [string, string],
                ["background-image", `repeating-linear-gradient(45deg, ${hexToRgba(k.borderColor, 80)} 0 8px, transparent 8px 16px)`] as [string, string],
                ["color", "transparent"] as [string, string],
                ["font-size", "0"] as [string, string],
                ["opacity", "0.9"] as [string, string],
              ]
            : [["border-top", "none"] as [string, string], ["opacity", "0"] as [string, string], ["font-size", "0"] as [string, string]]
      : book
      ? [
          ["order", "4"] as [string, string],
          ["border-top", "none"] as [string, string],
          ["color", gilt] as [string, string],
          ["font-size", "10px"] as [string, string],
          ["letter-spacing", "7px"] as [string, string],
          ["text-align", "center"] as [string, string],
          ["margin", "7px 0 0"] as [string, string],
          ["opacity", "0.85"] as [string, string],
          ["position", "relative"] as [string, string],
          ["z-index", "3"] as [string, string],
          ["transition", `transform ${turn}, opacity 0.35s ease`] as [string, string],
        ]
      : polaroid
        ? [
            // Polaroids keep their star row whatever divider a
            // standard card would wear.
            ["border-top", "none"] as [string, string],
            ["color", "#b09a72"] as [string, string],
            ["letter-spacing", "6px"] as [string, string],
            ["text-align", "center"] as [string, string],
            ["opacity", "0.85"] as [string, string],
          ]
      : headstone
        ? [
            // Wrought-iron divider.
            ["border-top", `3px double ${k.borderColor}`] as [string, string],
            ["color", k.borderColor] as [string, string],
            ["letter-spacing", "6px"] as [string, string],
            ["text-align", "center"] as [string, string],
            ["opacity", "0.9"] as [string, string],
          ]
        : !book && k.surface === "dossier"
          ? [
              // Caution strip divider.
              ["border-top", "none"] as [string, string],
              ["height", "8px"] as [string, string],
              ["background-image", `repeating-linear-gradient(45deg, ${hexToRgba(k.borderColor, 80)} 0 8px, transparent 8px 16px)`] as [string, string],
              ["color", "transparent"] as [string, string],
              ["font-size", "0"] as [string, string],
              ["opacity", "0.9"] as [string, string],
            ]
          : [
              ["border-top", `1px solid ${k.borderColor}`] as [string, string],
              ["opacity", "0.85"] as [string, string],
            ]),
  ]);
  if (!book) {
    add("Bot cards", ".pp-cc-star-line", [
      ["order", "5"],
      ["margin", "10px 0 2px"],
      ...(centeredCard ? [["text-align", "center"] as [string, string]] : []),
    ]);
  }
  // When the star row is repurposed as a hazard/caution bar or
  // hidden outright, the star glyph itself must go too: live it
  // is an <img>, which font-size: 0 and color: transparent do
  // not hide — it would peek out over the striped bar.
  const starRowRepurposed =
    !book &&
    !polaroid &&
    (k.divider === "hazard" ||
      k.divider === "none" ||
      (k.divider === "stars" && k.surface === "dossier"));
  if (starRowRepurposed) {
    add("Bot cards", ".pp-cc-star-line img", [["display", "none"]]);
  }
  if (book) {
    add("Bot cards — book covers", ".pp-cc-tags", [
      ["order", "6"],
      ["display", "flex"],
      ["flex-wrap", "wrap"],
      ["justify-content", "center"],
      ["margin-top", "8px"],
      // Two catalog rows at most; the rest stay on the character page.
      ["max-height", "50px"],
      ["overflow", "hidden"],
      ["position", "relative"],
      ["z-index", "3"],
      ["transition", `max-height 0.5s ease, transform ${turn}, opacity 0.35s ease`],
    ]);
    // Chip spacing (gap is disabled on Janitor; the owl selector's
    // "*" would cut the stylesheet off, so nth-child does the job).
    add("Bot cards — book covers", ".pp-cc-tags > :not(:first-child)", [["margin-left", "6px"]]);
    add("Bot cards — book covers", ".pp-cc-tags > :last-child", [["margin-right", "0"]]);
  } else {
    // Same owl spacing for standard and polaroid cards: the
    // export never relies on Janitor's own gap surviving.
    add("Bot cards", ".pp-cc-tags", [
      ["order", "6"],
      ["display", "flex"],
      ["flex-wrap", "wrap"],
      ...(centeredCard || polaroid ? [["justify-content", "center"] as [string, string]] : []),
      ["margin-top", "10px"],
      // Two tag rows at most on object/design cards, same
      // row-stretch reason as the blurb clamp above.
      ...(k.style !== "standard" || k.surface !== "solid"
        ? [["max-height", "64px"] as [string, string], ["overflow", "hidden"] as [string, string]]
        : []),
    ]);
    add("Bot cards", ".pp-cc-tags > :not(:first-child)", [["margin-left", "6px"]]);
    add("Bot cards", ".pp-cc-tags > :last-child", [["margin-right", "0"]]);
  }
  const patch = !book && k.tagStyle === "patch";
  const tilted = !book && k.tagStyle === "tilted";
  // Dossier cards stamp their tags unless a tag style was chosen.
  const stamped = !book && !patch && !tilted && k.surface === "dossier";
  const capsule = !book && k.tagRadius >= 999;
  add("Bot cards", ".pp-cc-tags-item", [
    ["background-color", imp(book ? hexToRgba(k.tagBg, 55) : k.tagBg)],
    ["color", k.tagText],
    ...(book
      ? [
          // Archive catalog labels: dashed stamp border, aged paper.
          ["border", `1px dashed ${hexToRgba(gilt, 55)}`] as [string, string],
          ["border-radius", "2px"] as [string, string],
          ["padding", "2px 7px"] as [string, string],
          ["font-size", "10px"] as [string, string],
          ["letter-spacing", "0.9px"] as [string, string],
          ["text-transform", "uppercase"] as [string, string],
          ["margin-bottom", "6px"] as [string, string],
          ["opacity", "0.92"] as [string, string],
        ]
      : tilted
        ? [
            ["border", `1px solid ${k.tagBorder}`] as [string, string],
            ["border-left", `3px solid ${k.tagBorder}`] as [string, string],
            ["border-radius", "2px"] as [string, string],
            ["padding", "2px 9px"] as [string, string],
            ["font-size", "11px"] as [string, string],
            ["letter-spacing", "0.8px"] as [string, string],
            ["text-transform", "uppercase"] as [string, string],
            ["transform", "rotate(-2deg)"] as [string, string],
            ["display", "inline-block"] as [string, string],
            ["margin-bottom", "6px"] as [string, string],
          ]
        : patch
          ? [
            // Studded patch: dashed stitching, stamped capitals.
            ["border", `1px dashed ${k.tagBorder}`] as [string, string],
            ["border-radius", "2px"] as [string, string],
            ["padding", "3px 9px"] as [string, string],
            ["font-size", "11px"] as [string, string],
            ["font-weight", "700"] as [string, string],
            ["letter-spacing", "1px"] as [string, string],
            ["text-transform", "uppercase"] as [string, string],
            ["margin-bottom", "6px"] as [string, string],
          ]
        : stamped
          ? [
              // Dossier stamp: dashed border, mono capitals.
              ["border", `1px dashed ${k.tagBorder}`] as [string, string],
              ["border-radius", "2px"] as [string, string],
              ["padding", "2px 8px"] as [string, string],
              ["font-family", fontValue("Courier Prime")] as [string, string],
              ["font-size", "11px"] as [string, string],
              ["letter-spacing", "1px"] as [string, string],
              ["text-transform", "uppercase"] as [string, string],
              ["margin-bottom", "6px"] as [string, string],
            ]
          : [
              ["border", `1px solid ${k.tagBorder}`] as [string, string],
              ["border-radius", `${k.tagRadius}px`] as [string, string],
              // Capsule tags (full radius) get pill padding to match.
              ["padding", capsule ? "3px 12px" : "2px 9px"] as [string, string],
              ["font-size", "12px"] as [string, string],
              ["margin-bottom", "6px"] as [string, string],
            ]),
  ]);
  add("Bot cards", ".pp-tag-limitless", [
    ["background-color", imp(k.limitlessBg)],
    ["color", k.limitlessText],
    ["border-radius", book || patch || stamped ? "2px" : `${k.tagRadius}px`],
    ["padding", book ? "2px 7px" : patch ? "3px 9px" : capsule ? "3px 12px" : "2px 9px"],
    ["font-size", book ? "10px" : patch || stamped ? "11px" : "12px"],
    ["font-weight", "700"],
    ["margin-bottom", "6px"],
    ...(book || patch || stamped
      ? [
          ["letter-spacing", book ? "0.7px" : "1px"] as [string, string],
          ["text-transform", "uppercase"] as [string, string],
          ...(stamped ? [["font-family", fontValue("Courier Prime")] as [string, string]] : []),
        ]
      : [] as Array<[string, string]>),
  ]);
  add("Bot cards", ".pp-cc-tokens-count", [
    ["color", k.tokenColor],
    ...(book
      ? [
          ["order", "7"] as [string, string],
          ["text-align", "center"] as [string, string],
          ["font-size", "10px"] as [string, string],
          ["letter-spacing", "1.2px"] as [string, string],
          ["text-transform", "uppercase"] as [string, string],
          ["margin-top", "7px"] as [string, string],
          // Archive line at the foot, clear of the bottom gilt frame
          // and page block.
          ["padding-bottom", "6px"] as [string, string],
          ["opacity", "0.75"] as [string, string],
          ["position", "relative"] as [string, string],
          ["z-index", "3"] as [string, string],
          ["transition", `transform ${turn}, opacity 0.35s ease`] as [string, string],
        ]
      : [
          ["order", "7"] as [string, string],
          ["font-size", "12px"] as [string, string],
          ["margin-top", "4px"] as [string, string],
          ...(centeredCard || polaroid ? [["text-align", "center"] as [string, string]] : []),
          ...(["window", "folder", "vhs", "ticket"].includes(k.surface)
            ? [["letter-spacing", "0.8px"] as [string, string], ["text-transform", "uppercase"] as [string, string]]
            : []),
        ]),
  ]);
  if (book) {
    // Keep Janitor's diagonal chats ribbon a compact corner tag
    // rather than a banner across the cover.
    add("Bot cards — book covers", ".pp-cc-ribbon", [
      ["top", "18px"],
      ["right", "-24px"],
      ["transform", "rotate(38deg) scale(0.85)"],
      ["transition", `transform ${turn}, opacity 0.3s ease`],
      ["z-index", "6"],
    ]);
  }
  add("Bot cards", ".pp-cc-ribbon-wrap", [
    ["background-color", imp(k.ribbonBg)],
    ["background-image", imp("none")],
    ["color", k.ribbonText],
    ...(book
      ? [
          // Chats ribbon as a wax-sealed archive tag over the corner,
          // kept small so it doesn't compete with the bookmark.
          ["font-size", "9px"] as [string, string],
          ["padding", "1px 12px"] as [string, string],
          ["letter-spacing", "0.8px"] as [string, string],
          ["text-transform", "uppercase"] as [string, string],
          ["border-top", `1px dashed ${hexToRgba(gilt, 70)}`] as [string, string],
          ["border-bottom", `1px dashed ${hexToRgba(gilt, 70)}`] as [string, string],
          ["box-shadow", "0 3px 8px rgba(0, 0, 0, 0.55)"] as [string, string],
          ["opacity", "0.97"] as [string, string],
        ]
      : [] as Array<[string, string]>),
  ]);
  add("Bot cards", ".pp-cc-chats-count", [["color", k.ribbonText], ["font-weight", "700"]]);
  if (polaroid) {
    const ink =
      k.polaroidTone === "black" ? "#f2ede6" : k.polaroidTone === "aged" ? "#33291c" : k.polaroidTone === "spirit" ? "#232a26" : "#2c2623";
    const sub =
      k.polaroidTone === "black" ? "#b8b0a8" : k.polaroidTone === "aged" ? "#6e5636" : k.polaroidTone === "spirit" ? "#55645a" : "#7a4a66";
    add("Bot cards — polaroid", ".pp-cc-name", [
      ["color", ink],
      ["text-align", "center"],
      ["margin", "12px 0 0"],
    ]);
    add("Bot cards — polaroid", ".pp-cc-creator-name", [
      ["color", sub],
      ["text-align", "center"],
      ["font-style", "italic"],
    ]);
    add("Bot cards — polaroid", ".pp-cc-description p", [
      ["color", ink],
      ["text-align", "center"],
      ["font-size", "13px"],
      ["display", "-webkit-box"],
      ["-webkit-box-orient", "vertical"],
      ["-webkit-line-clamp", "3"],
      ["overflow", "hidden"],
      ["max-height", "4.5em"],
    ]);
    add("Bot cards — polaroid", ".pp-cc-tokens-count", [
      ["color", sub],
      ["text-align", "center"],
    ]);
  }

  // ---- Neon glow: one tube color + intensity applied to the
  // username, headings (bot names, selected tab, bio headings),
  // and/or bot cards. Layered text-shadows for type; a
  // drop-shadow filter for cards so the surface's own box-shadow
  // survives. Foil usernames skip the text glow (shadow shows
  // through clipped gradient text).
  const neon = c.neon;
  const neonOn = neon.intensity > 0 && (neon.username || neon.headings || neon.cards);
  if (neonOn) {
    const t = Math.min(100, Math.max(0, neon.intensity)) / 100;
    const blur = Math.round(4 + t * 30);
    const alpha = Math.round(45 + t * 55);
    const tube = (scale: number) =>
      `0 0 ${Math.max(2, Math.round(blur * 0.22 * scale))}px ${hexToRgba(neon.color, Math.min(100, alpha + 15))}, 0 0 ${Math.round(blur * 0.55 * scale)}px ${hexToRgba(neon.color, alpha)}, 0 0 ${Math.round(blur * scale)}px ${hexToRgba(neon.color, Math.round(alpha * 0.65))}, 0 0 ${Math.round(blur * 1.9 * scale)}px ${hexToRgba(neon.color, Math.round(alpha * 0.38))}`;
    if (neon.username && u.effect !== "foil") {
      add("Neon glow", ".pp-uc-title", [["text-shadow", tube(1)]]);
    }
    if (neon.headings) {
      add("Neon glow", ".pp-cc-name", [["text-shadow", tube(0.62)]]);
      add("Neon glow", '.pp-tabs-button[aria-selected="true"]', [["text-shadow", tube(0.55)]]);
      add("Neon glow", ".pp-uc-about-me h1", [["text-shadow", tube(0.62)]]);
      add("Neon glow", ".pp-uc-about-me h2", [["text-shadow", tube(0.62)]]);
      add("Neon glow", ".pp-uc-about-me h3", [["text-shadow", tube(0.62)]]);
    }
    if (neon.cards && !book) {
      // Compose with the surface's own drop-shadow filter
      // (clipped/ticket depth) instead of replacing it.
      const neonRestFilter = `drop-shadow(0 0 ${Math.round(blur * 0.5)}px ${hexToRgba(neon.color, alpha)}) drop-shadow(0 0 ${blur}px ${hexToRgba(neon.color, Math.round(alpha * 0.5))})`;
      const neonHoverFilter = `drop-shadow(0 0 ${Math.round(blur * 0.75)}px ${hexToRgba(neon.color, Math.min(100, alpha + 18))}) drop-shadow(0 0 ${Math.round(blur * 1.5)}px ${hexToRgba(neon.color, Math.round(alpha * 0.65))})`;
      const surfaceHoverFilter = cardHoverFilter || cardRestFilter;
      add("Neon glow", ".pp-cc-wrapper", [
        ["filter", cardRestFilter ? `${cardRestFilter} ${neonRestFilter}` : neonRestFilter],
        ["border-color", imp(neon.color)],
      ]);
      add("Neon glow", ".pp-cc-wrapper.pp-cc-wrapper:hover", [
        ["filter", surfaceHoverFilter ? `${surfaceHoverFilter} ${neonHoverFilter}` : neonHoverFilter],
      ]);
    }
  }

  // ---- Footer (restyled only)
  add("Footer", "footer", [
    ["background-color", c.footer.bg],
    ["color", c.footer.textColor],
    ...(chrome === "window" ? [] : [["border-top", `1px solid ${c.footer.borderColor}`] as [string, string]]),
    ...(chrome === "window"
      ? [
          // Taskbar: bevelled grey bar, Start button label,
          // sunken tray at the right.
          ["background-image", "linear-gradient(180deg, #d8d4cc, #c0c0c0 18%, #b5b1a9)"] as [string, string],
          ["border-top", "2px solid #dfdfdf"] as [string, string],
          ["box-shadow", "inset 0 1px 0 #ffffff, inset 0 -1px 0 #404040"] as [string, string],
          ["font-family", fontValue("VT323")] as [string, string],
          ["font-size", "17px"] as [string, string],
          ["text-align", "left"] as [string, string],
          ["padding", "8px 14px"] as [string, string],
        ]
      : chrome === "neon"
        ? [["box-shadow", `0 -2px 14px ${hexToRgba(c.footer.borderColor, 70)}`] as [string, string]]
        : chrome === "marquee"
          ? [
              ["background-image", "radial-gradient(circle, rgba(255, 214, 130, 0.9) 0 3px, transparent 5px)"] as [string, string],
              ["background-size", "26px 12px"] as [string, string],
              ["background-position", "left top"] as [string, string],
              ["background-repeat", "repeat-x"] as [string, string],
              ["padding-top", "20px"] as [string, string],
            ]
          : chrome === "frosting"
            ? [
                ["background-image", "radial-gradient(circle at 14px 0, #fff6e3 0 11px, transparent 12px)"] as [string, string],
                ["background-size", "28px 14px"] as [string, string],
                ["background-position", "left top"] as [string, string],
                ["background-repeat", "repeat-x"] as [string, string],
                ["padding-top", "22px"] as [string, string],
              ]
            : [] as Array<[string, string]>),
  ]);
  if (chrome === "window") {
    add("Footer", "footer:before", [
      ["content", '"\u25a6 Start   "'],
      ["font-weight", "700"],
      ["border", "2px outset #dfdfdf"],
      ["background-color", "#c0c0c0"],
      ["padding", "1px 10px"],
      ["margin-right", "12px"],
      ["box-shadow", "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040"],
    ]);
    // Taskbar buttons: tabs wear window-button bevels + icons.
    add("Tabs", ".pp-tabs-button", [
      ["border", "2px outset #dfdfdf"],
      ["border-radius", "0"],
      ["box-shadow", "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040"],
    ]);
    add("Tabs", ".pp-tabs-button:before", [
      ["content", '"\u25a6 "'],
    ]);
    add("Character controls", ".pp-fl-filter-button", [
      ["border", "2px outset #dfdfdf"],
      ["border-radius", "0"],
      ["box-shadow", "inset 1px 1px 0 #ffffff, inset -1px -1px 0 #404040"],
    ]);
    add("Character controls", ".pp-fl-search-input", [
      ["border", "2px inset #808080"],
      ["border-radius", "0"],
    ]);
  }

  // ---- Mobile bottom navigation (.pp-mnb-*): Janitor's small-viewport
  // link bar. Janitor flags profiles whose CSS never themes
  // .pp-mnb-container; it wears the header colors so top and bottom
  // chrome match. Navigation: restyled only, never hidden or moved.
  add("Mobile navigation", ".pp-mnb-wrapper, .pp-mnb-container", [
    ["background-image", imp(grad(c.header.angle, c.header.bg1, c.header.bg2))],
    ["background-color", imp(c.header.bg1)],
    ["border-top", `1px solid ${c.header.borderColor}`],
    ["color", c.header.textColor],
  ]);
  add("Mobile navigation", ".pp-mnb-container a, .pp-mnb-item, .pp-mnb-user-menu", [
    ["color", imp(c.header.textColor)],
  ]);
  add("Mobile navigation", ".pp-mnb-container svg", [
    ["color", imp(c.header.textColor)],
  ]);
  add("Mobile navigation", ".pp-mnb-container img", [
    ["border-radius", "50%"],
    ["border", `1px solid ${c.header.borderColor}`],
  ]);

  // ---- Mobile (Janitor's profile breakpoint is max-width: 575.98px)
  add("Mobile", ".pp-uc-title", [["font-size", `${Math.min(30, Math.max(22, Math.round(u.size * 0.72)))}px`], ["letter-spacing", `${Math.min(u.spacing, 12) / 10}px`]], "mobile");
  add("Mobile", ".pp-uc-avatar-container", [
    ["width", `${Math.min(c.avatar.size, 84)}px`],
    ["height", `${Math.min(c.avatar.size, 84)}px`],
  ], "mobile");
  add("Mobile", ".pp-uc-about-me", [
    [
      "padding",
      ["window", "folder", "poster", "messenger", "buddylist", "flower"].includes(c.bio.surface)
        ? `${c.bio.padding + 22}px 14px 14px`
        : c.bio.surface === "ticket"
          ? `18px 44px 18px 20px`
          : ["jukebox", "stained", "greenhouse", "tombstone", "headstone", "cathedral", "arch"].includes(c.bio.surface)
            ? `${c.bio.padding + 14}px 14px 14px`
            : `${Math.max(12, c.bio.padding - 6)}px`,
    ],
    ["font-size", `${Math.max(14, c.bio.size - 1)}px`],
  ], "mobile");
  add("Mobile", ".pp-cc-name", [["font-size", `${Math.max(15, k.nameSize - 2)}px`]], "mobile");
  if (book) {
    // Two full books per row on phones, never a book and a half:
    // the grid is pinned to two minmax(0, 1fr) columns (the 0
    // floor stops long titles/tags blowing a column past half
    // the shelf and clipping its neighbor), each book fills its
    // column exactly, and type/plate/spine/page block all scale
    // down to fit ~160px of cover. Height is content-driven
    // with a floor, not the desktop 2:3 ratio — at 160px wide a
    // true 2:3 book is 240px tall and the cover furniture
    // (title, plate, blurb, catalog tags, author) cannot fit.
    const spineM = Math.max(17, spine - 10);
    const pageWM = k.pageEdges ? 8 : 0;
    const pageHM = k.pageEdges ? 7 : 0;
    const bgM = bookBackground(k.bg1, k.bg2, k.spineColor, spineM, pageWM, pageHM);
    add("Mobile", ".pp-cc-list-container", [
      ["grid-template-columns", imp("repeat(2, minmax(0, 1fr))")],
    ], "mobile");
    add("Mobile", ".pp-cc-wrapper", [
      ["padding", imp(`14px ${pageWM + 10}px ${pageHM + 18}px ${spineM + 10}px`)],
      ["background-image", imp(bgM.image)],
      ["background-size", imp(bgM.size)],
      ["background-position", imp(bgM.position)],
      ["background-repeat", imp(bgM.repeat)],
      ["width", "100%"],
      ["max-width", "100%"],
      ["min-width", "0"],
      ["aspect-ratio", "auto"],
      ["min-height", "326px"],
      ["margin-left", "0"],
      ["margin-right", "0"],
      ...(shelved ? [["margin-bottom", "30px"] as [string, string]] : []),
    ], "mobile");
    if (k.varyCovers) {
      // Image only, same reasoning as desktop: the mobile base rule
      // above already sets the identical size/position/repeat lists.
      leathers.forEach(([cover1, cover2, spineColor], i) => {
        const variant = bookBackground(cover1, cover2, spineColor, spineM, pageWM, pageHM);
        add("Mobile", `.pp-cc-wrapper:nth-child(${nthChild6n(i + 2)})`, [
          ["background-image", imp(variant.image)],
        ], "mobile");
      });
    }
    if (k.tiltVariance) {
      const heightsM = ["326px", "316px", "338px", "320px", "332px", "318px"];
      heightsM.forEach((minHeight, i) => {
        add("Mobile", `.pp-cc-wrapper:nth-child(${nthChild6n(i + 1)})`, [
          ["min-height", minHeight],
          // Desktop tilt variance sets aspect-ratio per position;
          // phones size by content + floor instead.
          ["aspect-ratio", "auto"],
        ], "mobile");
      });
    }
    add("Mobile", ".pp-cc-wrapper:before", [
      ["top", "7px"], ["right", `${pageWM + 6}px`], ["bottom", `${pageHM + 6}px`], ["left", `${spineM + 6}px`],
    ], "mobile");
    add("Mobile", ".pp-cc-wrapper:after", [
      ["top", "11px"], ["right", `${pageWM + 10}px`], ["bottom", `${pageHM + 10}px`], ["left", `${spineM + 10}px`],
    ], "mobile");
    add("Mobile", ".pp-cc-avatar", [["width", imp("76%")], ["margin-top", "10px"], ["padding", "4px"]], "mobile");
    add("Mobile", ".pp-cc-name", [
      ["font-size", "16px"],
      ["letter-spacing", "0.6px"],
      ["padding", "6px 2px"],
      ["margin-top", "0"],
    ], "mobile");
    if (!opens) {
      add("Mobile", ".pp-cc-description", [["max-height", "40px"], ["margin-top", "8px"]], "mobile");
      add("Mobile", ".pp-cc-description p", [["font-size", "11px"], ["line-height", "1.45"]], "mobile");
    }
    add("Mobile", ".pp-cc-star-line", [["font-size", "8px"], ["margin", "5px 0 0"]], "mobile");
    add("Mobile", ".pp-cc-tags", [["max-height", "44px"], ["margin-top", "6px"]], "mobile");
    add("Mobile", ".pp-cc-tags-item", [["font-size", "9px"], ["padding", "1px 5px"], ["margin-bottom", "4px"]], "mobile");
    add("Mobile", ".pp-tag-limitless", [["font-size", "9px"], ["padding", "1px 5px"], ["margin-bottom", "4px"]], "mobile");
    add("Mobile", ".pp-cc-tokens-count", [["font-size", "9px"], ["margin-top", "5px"]], "mobile");
    if (opens) {
      // Opened page on phones: tighter page padding; in spread
      // it fills almost the whole card just like desktop.
      // Hover is unreliable on touch and tap follows the
      // character link live, so this mainly serves
      // keyboard/focus and browsers that apply hover on first
      // tap; the closed book still reads as a book.
      const mobileOpenH = Math.min(openH, 248);
      const mobilePad = openMode === "flip" ? "12px 24px 14px 10px" : "12px 10px 14px 24px";
      const mobilePage: Array<[string, string]> = spread
        ? [
            ["left", `${spineM + 6}px`],
            ["right", `${pageWM + 6}px`],
            ["top", "16px"],
            ["bottom", "16px"],
            ["min-height", "0"],
            ["padding", mobilePad],
          ]
        : [
            ["left", `${spineM + 7}px`],
            ["right", `${pageWM + 7}px`],
            ["bottom", `${pageHM + 10}px`],
            ["min-height", "150px"],
            ["max-height", `${mobileOpenH}px`],
            ["max-height", `min(${mobileOpenH}px, calc(100% - 44px))`],
            ["padding", mobilePad],
          ];
      // Resting page geometry at phone size; the page itself
      // never moves — the cover board swings off it.
      add("Mobile", ".pp-cc-description", mobilePage, "mobile");
      add("Mobile", ".pp-cc-description p", [["font-size", "12px"], ["line-height", "1.5"]], "mobile");
      if (spread) {
        // Board and hinge origins at phone geometry: narrower
        // spine/page block, wider plate (76%), frame closer
        // to the hinge. Full-width contents keep their -10px
        // origin (padding past the spine is unchanged).
        add("Mobile", ".pp-cc-gradient-1", [
          ["left", imp(`${spineM}px`)],
          ["right", imp(`${pageWM}px`)],
          ["bottom", imp(`${pageHM}px`)],
        ], "mobile");
        add("Mobile", ".pp-cc-wrapper .pp-cc-avatar", [["transform-origin", "-27% 50%"]], "mobile");
        add("Mobile", ".pp-cc-wrapper:before", [["transform-origin", "-6px 50%"]], "mobile");
        add("Mobile", ".pp-cc-wrapper:after", [["transform-origin", "-10px 50%"]], "mobile");
      }
    }
    add("Mobile", ".pp-cc-creator-name", [
      ["font-size", "9px"],
      ["letter-spacing", "1.4px"],
      ["padding-top", "8px"],
    ], "mobile");
    if (k.bookmark) {
      // Still fabric at phone size: narrower, shorter, same
      // stitching/sheen/notch (background layers carry over).
      add("Mobile", ".pp-cc-gradient-2", [
        ["width", "22px"],
        ["height", imp("124px")],
        ["right", `${pageWM + 12}px`],
      ], "mobile");
    }
    if (k.pageEdges) {
      add("Mobile", ".pp-cc-gradient-3", [
        ["right", `${pageWM}px`],
        ["bottom", `${pageHM}px`],
        ["width", "17px"],
        ["height", "17px"],
      ], "mobile");
    }
    if (k.shelf) {
      add("Mobile", ".pp-cc-list-container", [["padding", "14px 10px 26px 10px"]], "mobile");
    }
  }
  add("Mobile", ".pp-uc-follow-button", [["padding", "10px 20px"]], "mobile");
  if (!book && !polaroid) {
    // Phone cards: tighter padding, title-strip surfaces keep
    // their head room, ticket stub narrows.
    add("Mobile", ".pp-cc-wrapper", [
      [
        "padding",
        k.surface === "ticket"
          ? "16px 42px 16px 24px"
          : ["window", "folder", "messenger", "buddylist", "flower"].includes(k.surface)
            ? "42px 12px 14px"
            : k.surface === "poster"
              ? "26px 12px 14px"
              : ["jukebox", "stained", "greenhouse", "tombstone", "headstone", "cathedral", "arch"].includes(k.surface)
                ? "34px 12px 14px"
                : "14px",
      ],
    ], "mobile");
    add("Mobile", ".pp-cc-description p", [["font-size", `${Math.max(12, k.descSize - 1)}px`]], "mobile");
    // Card names shrink on phones so two-up cards keep whole
    // words (audit: "CLOCKWO RK" breaks at desktop size).
    add("Mobile", ".pp-cc-name", [
      ["font-size", `${Math.min(17, k.nameSize)}px`],
      ["letter-spacing", "0.4px"],
    ], "mobile");
    if (k.style !== "standard") {
      // Design padding is !important on desktop, so the phone
      // padding above never won and narrow silhouettes
      // (potion/coffin) kept desktop side padding at 360px.
      const designPad: Record<string, string> = {
        potion: "56px 17px 18px",
        coffin: "48px 19px 20px",
        tarot: "28px 14px 16px",
        stainedglass: "30px 14px 16px",
        keyhole: "50px 14px 16px",
        ticketstub: "16px 40px 30px 12px",
        wanted: "48px 14px 16px",
        badge: "48px 14px 16px",
        scroll: "30px 16px",
        plaque: "20px 12px 16px",
        phone: "32px 14px 26px",
        recipe: "46px 14px 30px 44px",
      };
      add("Mobile", ".pp-cc-wrapper.pp-cc-wrapper", [
        ["padding", imp(designPad[k.style] ?? "16px 14px")],
      ], "mobile");
      add("Mobile", ".pp-cc-wrapper.pp-cc-wrapper .pp-cc-name", [
        ["font-size", ["potion", "coffin", "ticketstub"].includes(k.style) ? "14px" : k.style === "recipe" ? "18px" : "15px"],
        ["letter-spacing", "0.4px"],
      ], "mobile");
      if (k.style === "cassette") {
        // Reel window rides the smaller phone art.
        add("Mobile", ".pp-cc-wrapper.pp-cc-wrapper:after", [["top", "42px"]], "mobile");
      }
    }
    if (["window", "messenger", "buddylist", "flower"].includes(k.surface)) {
      add("Mobile", ".pp-cc-name", [["font-size", "18px"]], "mobile");
      add("Mobile", ".pp-cc-name:after", [["content", '"  \u2715"']], "mobile");
      add("Mobile", ".pp-cc-ribbon", [["top", "46px"]], "mobile");
    }
  }
  add("Mobile", ".pp-uc-background", [
    [
      "padding",
      ["jukebox", "stained", "greenhouse", "tombstone", "headstone", "cathedral", "arch"].includes(c.box.surface)
        ? "38px 16px 20px"
        : ["window", "folder", "poster", "messenger", "buddylist", "flower"].includes(c.box.surface)
          ? "44px 16px 20px"
          : "20px 16px",
    ],
  ], "mobile");

  // ---- Cursor, last. Built-in keywords always work; a custom
  // image URL is opt-in and Janitor may strip url() (its
  // disabled list names url()), so the keyword fallback after
  // it is what visitors would get there — the editor says so
  // next to the control. These rules must come after every
  // base rule that sets cursor: pointer (follow, tabs,
  // options, filter) or the pointer wins over the chosen
  // cursor; exportCss places them at the very end of the block.
  const cursorValue = (keyword: string) =>
    c.cursor.customUrl
      ? `url("${c.cursor.customUrl}") ${c.cursor.hotspotX} ${c.cursor.hotspotY}, ${keyword}`
      : keyword;
  if (c.cursor.page !== "auto" || c.cursor.customUrl) {
    add("Cursor", "body", [["cursor", cursorValue(c.cursor.page)]]);
    add("Cursor", ".pp-page-background", [["cursor", cursorValue(c.cursor.page)]]);
  }
  if (c.cursor.interactive !== "pointer" || c.cursor.customUrl) {
    const interactiveCursor = cursorValue(c.cursor.interactive);
    add("Cursor", ".pp-cc-wrapper", [["cursor", interactiveCursor]]);
    add("Cursor", ".pp-cc-wrapper a", [["cursor", interactiveCursor]]);
    add("Cursor", ".pp-uc-about-me a", [["cursor", interactiveCursor]]);
    add("Cursor", ".pp-uc-follow-button", [["cursor", interactiveCursor]]);
    add("Cursor", ".pp-uc-options-menu", [["cursor", interactiveCursor]]);
    add("Cursor", ".pp-tabs-button", [["cursor", interactiveCursor]]);
    add("Cursor", ".pp-fl-filter-button", [["cursor", interactiveCursor]]);
  }

  return mergeDuplicateRules(rules);
}

/** Compact a declaration value for the paste export: spaces after
 *  commas and before !important are dropped (outside quoted strings,
 *  whose text is content and stays exact). Shorter matters — About
 *  Me truncates around 70,000 characters including the bio. */
function compactValue(v: string): string {
  return v
    .split(/("[^"]*"|'[^']*')/g)
    .map((part) =>
      part.startsWith('"') || part.startsWith("'")
        ? part
        : part.replace(/,\s+/g, ",").replace(/\s+!important/g, "!important").replace(/\s+/g, " "),
    )
    .join("");
}

/** One already-written CSS line (keyframes, @media, reduced-motion
 *  rules) compacted to the same shape as ruleText output: no spaces
 *  around braces/colons/semicolons/commas outside quoted strings, so
 *  media and keyframe lines carry no formatting Janitor's Markdown
 *  could read as structure. */
function compactLine(line: string): string {
  return line
    .split(/("[^"]*"|'[^']*')/g)
    .map((part) =>
      part.startsWith('"') || part.startsWith("'")
        ? part
        : part.replace(/\s*([{}:;,])\s*/g, "$1").replace(/\s+/g, " "),
    )
    .join("");
}

function ruleText(rule: CssRule): string {
  const decls = rule.decls.map(([p, v]) => `${p}:${compactValue(v)}`).join(";");
  return `${rule.selector}{${decls};}`;
}

/** Re-emit the user's custom CSS in the same Janitor-safe shape as the
 *  generated rules: comments removed, one rule per line, no blank or
 *  indented lines. Validation (validateCustomCss) runs on the original
 *  text and blocks anything Janitor strips or that touches locked UI. */
function janitorSafeCustomCss(css: string): string[] {
  const { rules } = parseCss(css);
  const collapse = (s: string) => s.replace(/\s*\n\s*/g, " ").trim();
  return rules.map((rule) => {
    const body = collapse(rule.body);
    const core = body
      ? `${collapse(rule.selector)}{${body.endsWith(";") || body.endsWith("}") ? body : `${body};`}}`
      : `${collapse(rule.selector)};`;
    return rule.media ? `${collapse(rule.media)}{${core}}` : core;
  });
}

/** The stylesheet, in the only shape Janitor's About Me renderer
 *  survives: one rule per line, no comments, no blank lines, no
 *  indented lines, and no "*", "~", "/", or "+" characters anywhere
 *  (the custom-cursor URL's "/" at the very end is the one exception).
 *  Janitor
 *  reads About Me as Markdown and cuts the stylesheet off at the
 *  first comment / blank line / indent / "*" / "~", printing the
 *  rest as plain text in the bio (verified live 2026-12-27: a
 *  commented, blank-line-separated export applied only its first
 *  body rule and printed everything from .pp-page-background on;
 *  community templates state the same rules). Theme name and credit
 *  therefore cannot ride in comments — credit belongs in visible
 *  bio text. Compact one-line rules also keep the block shorter,
 *  which matters: About Me truncates around 70,000 characters. */
export function exportCss(c: ProfileConfig): string {
  c = ensureSanitized(c);
  const rules = buildRules(c);
  const lines: string[] = [];
  for (const rule of rules.filter((r) => !r.media && r.section !== "Cursor")) {
    lines.push(ruleText(rule));
  }
  for (const line of animationCss(c).split("\n")) {
    if (line.trim()) lines.push(compactLine(line.trim()));
  }
  const mobile = rules.filter((r) => r.media === "mobile");
  if (mobile.length) {
    lines.push("@media (max-width:575.98px){");
    for (const rule of mobile) lines.push(ruleText(rule));
    lines.push("}");
  }
  if (c.customCss.trim()) lines.push(...janitorSafeCustomCss(c.customCss));
  // Cursor rules at the very end: they must beat every cursor:
  // pointer above, and a custom cursor url("https://...") contains
  // "/" — if Janitor cuts the stylesheet there, only the cursor
  // rules are lost, never the mobile block or custom CSS.
  for (const rule of rules.filter((r) => !r.media && r.section === "Cursor")) {
    lines.push(ruleText(rule));
  }
  return lines.join("\n") + "\n";
}

/** Keyframes + reduced-motion guard for the animated options.
 *  @keyframes is not on Janitor's known disabled list, and the
 *  REC blink is verified live on Janitor (2026-12-27, Sana:
 *  blinking REC works — keyframes are not stripped). The base
 *  rules still sit solid/still without them, so a future strip
 *  would only lose the motion. */
function animationCss(c: ProfileConfig): string {
  c = ensureSanitized(c);
  const parts: string[] = [];
  if (c.username.effect === "foil" && c.username.animate) {
    parts.push("@keyframes profile-name-shine { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }");
  }
  if (c.box.ambient === "flicker") {
    parts.push("@keyframes profile-candle-flicker { 0% { opacity: 1; } 18% { opacity: 0.985; } 24% { opacity: 1; } 52% { opacity: 0.975; } 58% { opacity: 1; } 81% { opacity: 0.99; } 100% { opacity: 1; } }");
  }
  if (c.box.ambient === "blink" || c.box.ambient === "cursor") {
    parts.push("@keyframes profile-rec-blink { 0% { opacity: 1; } 55% { opacity: 1; } 56% { opacity: 0.15; } 100% { opacity: 0.15; } }");
  }
  if (c.box.ambient === "pulse") {
    parts.push("@keyframes profile-glow-pulse { 0% { filter: brightness(1); } 50% { filter: brightness(1.07); } 100% { filter: brightness(1); } }");
  }
  // Keyframed card movements. Rest state is still and readable,
  // so a stripped @keyframes only loses the motion.
  if (c.cards.style !== "book" && c.cards.hover === "swing") {
    parts.push("@keyframes profile-card-swing { 0% { transform: rotate(2.6deg); } 100% { transform: rotate(-2.6deg); } }");
  }
  if (c.cards.style !== "book" && c.cards.hover === "shake") {
    parts.push("@keyframes profile-card-shake { 0% { transform: translate(0, 0) rotate(0deg); } 25% { transform: translate(-3px, 1px) rotate(-0.8deg); } 50% { transform: translate(3px, -1px) rotate(0.8deg); } 75% { transform: translate(-2px, 0) rotate(-0.5deg); } 100% { transform: translate(0, 0) rotate(0deg); } }");
  }
  if (c.cards.style !== "book" && c.cards.hover === "float") {
    parts.push("@keyframes profile-card-float { 0% { transform: translateY(0) rotate(-0.4deg); } 50% { transform: translateY(-8px) rotate(0.4deg); } 100% { transform: translateY(0) rotate(-0.4deg); } }");
  }
  if (c.cards.style !== "book" && c.cards.hover === "pulse") {
    // Preserve the resting signature: clipped/ticket surfaces and
    // wanted/coffin/potion designs carry depth in a drop-shadow
    // filter, and jukebox/neon cards carry inset tube shadows a
    // plain animated box-shadow would wipe. Filter cards pulse the
    // filter; tube cards keep their inset rings inside the pulse.
    const filterCard =
      ["clipped", "ticket"].includes(c.cards.surface) ||
      ["wanted", "coffin", "potion"].includes(c.cards.style);
    if (filterCard) {
      parts.push(`@keyframes profile-card-pulse { 0% { filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45)) drop-shadow(0 0 6px ${hexToRgba(c.cards.borderColor, 35)}); } 50% { filter: drop-shadow(0 14px 22px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 16px ${hexToRgba(c.cards.borderColor, 65)}); } 100% { filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45)) drop-shadow(0 0 6px ${hexToRgba(c.cards.borderColor, 35)}); } }`);
    } else {
      const tube =
        c.cards.surface === "jukebox"
          ? `0 0 0 3px rgba(15, 94, 99, 0.9), inset 0 0 0 2px ${hexToRgba(c.cards.borderColor, 65)}, inset 0 0 34px rgba(0, 0, 0, 0.55), `
          : c.cards.surface === "neon"
            ? `inset 0 0 0 1px ${hexToRgba(c.cards.borderColor, 70)}, inset 0 0 24px ${hexToRgba(c.cards.borderColor, 28)}, `
            : "";
      parts.push(`@keyframes profile-card-pulse { 0% { box-shadow: ${tube}0 0 0 1px ${hexToRgba(c.cards.borderColor, 55)}, 0 0 12px ${hexToRgba(c.cards.borderColor, 35)}; } 50% { box-shadow: ${tube}0 0 0 2px ${hexToRgba(c.cards.borderColor, 85)}, 0 0 30px ${hexToRgba(c.cards.borderColor, 65)}; } 100% { box-shadow: ${tube}0 0 0 1px ${hexToRgba(c.cards.borderColor, 55)}, 0 0 12px ${hexToRgba(c.cards.borderColor, 35)}; } }`);
    }
  }
  if (c.atmosphere.effect !== "none") {
    const fg = atmosphereLayer(c, false);
    parts.push(`@keyframes profile-atmosphere-fg { 0% { background-position: ${fg.from}; } 100% { background-position: ${fg.to}; } }`);
    if (c.atmosphere.depth) {
      const bg = atmosphereLayer(c, true);
      parts.push(`@keyframes profile-atmosphere-bg { 0% { background-position: ${bg.from}; } 100% { background-position: ${bg.to}; } }`);
    }
    if (c.atmosphere.twinkle) {
      const peak = c.atmosphere.opacity / 100;
      const trough = Math.round(peak * 0.35 * 1000) / 1000;
      parts.push(`@keyframes profile-atmosphere-twinkle { 0% { opacity: ${trough}; } 100% { opacity: ${peak}; } }`);
    }
  }
  const still: string[] = [];
  if (c.atmosphere.effect !== "none") {
    // Reduced motion: particles stay, perfectly still.
    still.push("body:before { animation: none; }");
    if (c.atmosphere.depth) still.push("body:after { animation: none; }");
  }
  if (parts.length) still.push(".pp-uc-title { animation: none; }", ".pp-uc-title:after { animation: none; }", ".pp-uc-background { animation: none; }");
  const bookOpens =
    c.cards.style === "book" && c.cards.bookOpenMode !== "lift";
  // The book opening is a hover transition, not keyframes,
  // so there is nothing here for Janitor to strip.
  if (c.cards.hover !== "none" || bookOpens) {
    still.push(".pp-cc-wrapper.pp-cc-wrapper:hover { transform: none; }");
    if (c.cards.style !== "book") {
      // Movements: no animation, no transform on the card or its
      // parts, no transitions; the shine overlay never flashes.
      // Peel/curtain/drawer overlays change instantly like the
      // book page does — state change, not motion.
      still.push(".pp-cc-wrapper.pp-cc-wrapper:focus-within { transform: none; }");
      still.push(".pp-cc-wrapper.pp-cc-wrapper:hover, .pp-cc-wrapper.pp-cc-wrapper:focus-within { animation: none; }");
      still.push(".pp-cc-wrapper, .pp-cc-avatar, .pp-cc-name, .pp-cc-description, .pp-cc-tags, .pp-cc-creator-name, .pp-cc-star-line, .pp-cc-tokens-count, .pp-cc-ribbon, .pp-cc-gradient-2, .pp-cc-gradient-3, .pp-cc-wrapper:before, .pp-cc-wrapper:after { transition: none; }");
      still.push(".pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-name, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-avatar, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-description, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-tags, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-creator-name, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-star-line, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-tokens-count, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-ribbon, .pp-cc-wrapper.pp-cc-wrapper:hover:before, .pp-cc-wrapper.pp-cc-wrapper:hover:after { transform: none; }");
      still.push(".pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-name, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-avatar, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-description, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-tags, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-creator-name, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-star-line, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-tokens-count, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-ribbon, .pp-cc-wrapper.pp-cc-wrapper:focus-within:before, .pp-cc-wrapper.pp-cc-wrapper:focus-within:after { transform: none; }");
      if (c.cards.hover === "shine") {
        still.push(".pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-gradient-3, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-gradient-3 { opacity: 0 !important; }");
      }
    }
    if (c.cards.style === "book") {
      // No flip, bookmark swing, fold growth, sheen sweep, or
      // cover swing. The book still opens on hover/focus,
      // instantly: cover board and contents gone by the hover
      // opacity, page shown, transitions off, and every
      // counter-transform cleared so flip mode can never leave
      // mirrored children behind a wrapper that no longer turns.
      still.push(".pp-cc-wrapper.pp-cc-wrapper:focus-within { transform: none; }");
      still.push(".pp-cc-wrapper, .pp-cc-gradient-1, .pp-cc-gradient-2, .pp-cc-gradient-3, .pp-cc-avatar, .pp-cc-name, .pp-cc-description, .pp-cc-description img, .pp-cc-tags, .pp-cc-creator-name, .pp-cc-star-line, .pp-cc-tokens-count, .pp-cc-ribbon, .pp-cc-wrapper:before, .pp-cc-wrapper:after { transition: none; }");
      still.push(".pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-gradient-3 { width: 22px; height: 22px; }");
      still.push(".pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-name, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-avatar, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-description, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-tags, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-creator-name, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-star-line, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-tokens-count, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-ribbon, .pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-gradient-1, .pp-cc-wrapper.pp-cc-wrapper:hover:before, .pp-cc-wrapper.pp-cc-wrapper:hover:after { transform: none; }");
      still.push(".pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-name, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-avatar, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-description, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-tags, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-creator-name, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-star-line, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-tokens-count, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-ribbon, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-gradient-1, .pp-cc-wrapper.pp-cc-wrapper:focus-within:before, .pp-cc-wrapper.pp-cc-wrapper:focus-within:after { transform: none; }");
      // In spread the bookmark and fold are faded out in the
      // opened state; forcing them back would overlay the page.
      if (c.cards.bookOpenMode !== "spread") {
        still.push(".pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-gradient-2, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-gradient-2 { opacity: 1 !important; }");
        still.push(".pp-cc-wrapper.pp-cc-wrapper:hover .pp-cc-gradient-3, .pp-cc-wrapper.pp-cc-wrapper:focus-within .pp-cc-gradient-3 { opacity: 1 !important; }");
      }
    }
  }
  still.push(".pp-uc-follow-button:hover { transform: none; }");
  // Standalone single-selector rules, one per line, like buildRules:
  // Janitor's checker doesn't recognize selectors inside a list.
  const standalone = still.flatMap((rule) => {
    const brace = rule.indexOf("{");
    if (brace === -1) return [rule];
    const body = rule.slice(brace);
    return splitSelectorList(rule.slice(0, brace).trim()).map(
      (sel) => `${sel} ${body}`,
    );
  });
  parts.push("@media (prefers-reduced-motion: reduce) {");
  parts.push(...standalone);
  parts.push("}");
  return parts.join("\n");
}

/** Atmosphere-only keyframes + reduced-motion guard, for the Chub
 *  generator (client/src/chub.ts), which reuses the same particle
 *  layers on body::before/body::after but none of the Janitor
 *  selectors animationCss stills. Empty when no effect is on. */
export function atmosphereAnimationCss(c: ProfileConfig): string {
  c = ensureSanitized(c);
  if (c.atmosphere.effect === "none") return "";
  const parts: string[] = [];
  const fg = atmosphereLayer(c, false);
  parts.push(`@keyframes profile-atmosphere-fg { 0% { background-position: ${fg.from}; } 100% { background-position: ${fg.to}; } }`);
  if (c.atmosphere.depth) {
    const bg = atmosphereLayer(c, true);
    parts.push(`@keyframes profile-atmosphere-bg { 0% { background-position: ${bg.from}; } 100% { background-position: ${bg.to}; } }`);
  }
  if (c.atmosphere.twinkle) {
    const peak = c.atmosphere.opacity / 100;
    const trough = Math.round(peak * 0.35 * 1000) / 1000;
    parts.push(`@keyframes profile-atmosphere-twinkle { 0% { opacity: ${trough}; } 100% { opacity: ${peak}; } }`);
  }
  parts.push("@media (prefers-reduced-motion: reduce) {");
  parts.push("body:before { animation: none; }");
  if (c.atmosphere.depth) parts.push("body:after { animation: none; }");
  parts.push("}");
  return parts.join("\n");
}

/** The ready-to-paste export: the stylesheet wrapped in a <style> block.
 *  Janitor profile CSS lives inside About Me (verified live 2026-12-27;
 *  there is no separate CSS field), pasted after the bio text via
 *  Profile Settings → About me — the Edit-profile </> source dialog
 *  strips <style> blocks on save. The tags hug the CSS — first rule on
 *  the <style> line, </style> on the last rule's line, no newline or
 *  blank line around either tag and none at the end: the earlier
 *  shape (bio wrapped in <p> paragraphs, then <style> and </style>
 *  each on their own line) dropped the style entirely on Janitor
 *  (observed live 2026-12-29), while plain bio text above a style
 *  block is the format that survived. The block must go in exactly
 *  as copied, no reformatting, or Janitor's Markdown cuts it and
 *  prints the rest. */
export function exportStyleBlock(c: ProfileConfig): string {
  return `<style>${exportCss(c).replace(/\n$/, "")}</style>`;
}

/** Escape plain bio text for the bio + style export. HTML metacharacters
 *  become entities so typed markup shows as text, and the Markdown
 *  characters Janitor's About Me renderer acts on ("*" / "~" cut the
 *  stylesheet; "`", "_", "[ ]" start emphasis/code/links) become
 *  entities too, so the words render exactly as typed instead of being
 *  reinterpreted — or worse, cutting into the style block below. */
function escapeBioText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*/g, "&#42;")
    .replace(/~/g, "&#126;")
    .replace(/`/g, "&#96;")
    .replace(/_/g, "&#95;")
    .replace(/\[/g, "&#91;")
    .replace(/\]/g, "&#93;")
    .replace(/\+/g, "&#43;")
    .replace(/#/g, "&#35;")
    .replace(/\\/g, "&#92;");
}

/** The bio as HTML paragraphs, one per line: a blank line in the field
 *  starts a new <p>, a single line break becomes <br>. No blank or
 *  indented lines anywhere — the same Markdown hazards that cut the
 *  stylesheet would also split this from the style block after it, so
 *  the whole bio + style export stays one unbroken run of lines. */
/** One bio line: safe Markdown links [label](https://...) become real
 *  anchors; everything else is escaped as plain text. Only https
 *  URLs with no quotes, angle brackets, whitespace, or Markdown-cut
 *  characters (* ~) qualify — anything else stays literal text. */
export interface BioSegment {
  text: string;
  href?: string;
}

/** Split one bio line into plain-text and safe-link segments, shared
 *  by the export and the mock preview so both render the same links. */
export function parseBioLine(line: string): BioSegment[] {
  const linkRe = /\[([^\[\]]{1,120})\]\((https:\/\/[^\s"'<>*~+()]{1,500})\)/g;
  const segments: BioSegment[] = [];
  let last = 0;
  for (const m of line.matchAll(linkRe)) {
    if (m.index > last) segments.push({ text: line.slice(last, m.index) });
    segments.push({ text: m[1] ?? "", href: m[2] ?? "" });
    last = m.index + m[0].length;
  }
  if (last < line.length) segments.push({ text: line.slice(last) });
  return segments;
}

function bioLineToHtml(line: string): string {
  return parseBioLine(line)
    .map((seg) =>
      seg.href
        ? `<a href="${seg.href.replace(/&/g, "&amp;")}">${escapeBioText(seg.text)}</a>`
        : escapeBioText(seg.text),
    )
    .join("");
}

// ---------------------------------------------------- HTML in the bio
// The bio field is plain text (blank line = paragraph, [label](url)
// = link). A bio copied from Janitor's About Me or a Chub profile
// page arrives as HTML instead — <p>…<br>…<a href="…">…</a></p> —
// and exporting it as plain text escapes every tag, so the profile
// prints "&lt;p&gt;Bio words…&lt;br&gt;…" as visible text and encodes
// underscores in link URLs (observed live on Chub 2026-12-29). That
// is a copy-over mismatch, not a styling failure: detect it, say so
// plainly, and offer a one-tap conversion to the plain-text form.
// Conversion is never automatic — tags typed on purpose (a bio about
// HTML) stay literal until the person chooses to convert.

const BIO_HTML_STRUCTURAL = new Set([
  "p", "br", "a", "div", "h1", "h2", "h3", "h4", "h5", "h6",
  "ul", "ol", "li", "blockquote", "img", "hr", "table", "style", "script",
  "section", "article",
]);
const BIO_HTML_INLINE = new Set([
  "span", "strong", "b", "em", "i", "u", "s", "small", "code",
  "sub", "sup", "font", "mark",
]);

export interface BioHtmlFinding {
  /** Tag names found, first-seen order, e.g. ["p", "br", "a"]. */
  tags: string[];
  /** The tags arrived entity-escaped (&lt;p&gt;), as copied from a
   *  rendered page's text rather than its source. */
  escaped: boolean;
  /** A whole pasted export: a <style> block rides along with the
   *  words. Conversion drops it — the editor generates its own. */
  hasStyleBlock: boolean;
}

/** HTML tags in the plain-text bio field, or null when the bio is
 *  plain text as expected. One structural tag (<p>, <br>, <a>…)
 *  is enough to call it HTML; inline-only tags (<b>, <i>…) need
 *  two, so a stray "<b>" in ordinary words doesn't nag. */
export function detectBioHtml(bio: string): BioHtmlFinding | null {
  const tags: string[] = [];
  let occurrences = 0;
  let structural = false;
  for (const m of bio.matchAll(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi)) {
    const tag = (m[1] ?? "").toLowerCase();
    if (!BIO_HTML_STRUCTURAL.has(tag) && !BIO_HTML_INLINE.has(tag)) continue;
    occurrences += 1;
    if (BIO_HTML_STRUCTURAL.has(tag)) structural = true;
    if (!tags.includes(tag)) tags.push(tag);
  }
  let escaped = false;
  if (!structural && occurrences < 2) {
    // No real tags: maybe the escaped form copied off a rendered
    // profile, where the tags themselves show as &lt;p&gt; text.
    const escTags: string[] = [];
    for (const m of bio.matchAll(
      /&lt;\/?(p|br|a|div|h[1-6]|ul|ol|li|blockquote|style|script|img|hr|table|section|article)\b/gi,
    )) {
      const tag = (m[1] ?? "").toLowerCase();
      if (!escTags.includes(tag)) escTags.push(tag);
    }
    if (!escTags.length) return null;
    escaped = true;
    tags.length = 0;
    tags.push(...escTags);
  }
  return { tags, escaped, hasStyleBlock: tags.includes("style") };
}

const BIO_ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  copy: "©", reg: "®", trade: "™", hellip: "…", mdash: "—",
  ndash: "–", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
  hearts: "♥", star: "★", middot: "·", bull: "•",
};

function decodeBioEntities(text: string): string {
  return text.replace(
    /&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi,
    (whole, body: string) => {
      if (body.startsWith("#")) {
        const code = body[1] === "x" || body[1] === "X"
          ? parseInt(body.slice(2), 16)
          : parseInt(body.slice(1), 10);
        return Number.isFinite(code) && code > 0 && code <= 0x10ffff
          ? String.fromCodePoint(code)
          : whole;
      }
      return BIO_ENTITIES[body.toLowerCase()] ?? whole;
    },
  );
}

function stripBioTags(html: string): string {
  return decodeBioEntities(html.replace(/<[^>]*>/g, ""));
}

/** Convert an HTML bio (copied from Janitor/Chub) to this editor's
 *  plain-text bio form: <p>/<div>/headings become paragraphs, <br>
 *  stays a line break, list items become "•" lines, and links become
 *  [label](https://…) so the export rebuilds a real anchor with the
 *  URL — underscores included — intact. A pasted <style>/<script>
 *  block is dropped whole; other formatting tags keep their words.
 *  Entities decode (&amp; → &, &#95; → _). The result is what the
 *  bio field, preview, and both exports already understand. */
export function convertBioHtmlToPlainText(bio: string): string {
  let text = bio.replace(/\r\n?/g, "\n");
  // Escaped copy (&lt;p&gt;…): unescape the angle brackets first so
  // the tags below are real tags again. Attribute quotes arrive
  // escaped too (&lt;a href=&quot;https://…&quot;&gt;) — decode
  // those as well, or the href captures literal quotes and the URL
  // fails the https test below and gets dropped.
  if (/&lt;\/?(p|br|a|div|h[1-6]|ul|ol|li|blockquote|style|script|img|hr|table|section|article)\b/i.test(text)) {
    text = text
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;|&#0*34;/gi, '"')
      .replace(/&apos;|&#0*39;/gi, "'");
  }
  text = text
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "");
  // Links first, while the href is still attached to its label.
  text = text.replace(
    /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))[^>]*>([\s\S]*?)<\/a\s*>/gi,
    (_whole, dq: string | undefined, sq: string | undefined, bare: string | undefined, inner: string) => {
      // Strip any surrounding quotes left by a doubly-escaped href.
      const href = decodeBioEntities((dq ?? sq ?? bare ?? "").trim())
        .replace(/^["']+/, "")
        .replace(/["']+$/, "");
      const label = stripBioTags(inner).replace(/\s+/g, " ").trim();
      // Same safety shape parseBioLine accepts, so the converted
      // link round-trips through the export as a real anchor.
      if (/^https:\/\/[^\s"'<>*~+()]+$/.test(href) && label && !/[\[\]]/.test(label)) {
        return `[${label}](${href})`;
      }
      if (/^https?:\/\//.test(href) && label && label !== href) {
        return `${label} (${href})`;
      }
      // Empty label: keep an http(s) URL as plain text; anything
      // else (javascript:, mailto:, …) drops rather than printing
      // the raw href into the bio.
      return label || (/^https?:\/\//.test(href) ? href : "");
    },
  );
  text = text.replace(/<img\b[^>]*>/gi, (tag) => {
    const alt = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    return alt ? stripBioTags(alt[1] ?? alt[2] ?? "").trim() : "";
  });
  text = text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<hr\s*\/?>/gi, "\n\n")
    .replace(/<li\b[^>]*>/gi, "\n• ")
    .replace(/<\/(?:p|div|section|article|blockquote|h[1-6]|ul|ol|table|tr)\s*>/gi, "\n\n")
    .replace(/<(?:p|div|section|article|blockquote|h[1-6])\b[^>]*>/gi, "\n\n");
  text = stripBioTags(text);
  // Normalize to the bio field's shape: no indented lines (Janitor
  // reads those as Markdown code), no runaway blank lines, single
  // spaces inside a line. Line breaks the person typed stay breaks.
  const lines = text
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter((line) => line !== "•");
  return lines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function bioToHtmlParagraphs(bio: string): string {
  const paragraphs = bio
    .split(/\n\s*\n/)
    .map((p) =>
      p
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map(bioLineToHtml)
        .join("<br>"),
    )
    .filter(Boolean);
  return paragraphs.map((p) => `<p>${p}</p>`).join("\n");
}

/** The bio as plain About Me text on one line: a blank line in the
 *  field starts a new paragraph (<br><br>), a single line break stays
 *  a break (<br>), hazards escaped as entities. Deliberately NOT
 *  wrapped in <p> paragraphs: Janitor dropped the style block that
 *  followed </p> + newline + <style> on its own line (observed live
 *  2026-12-29), while plain bio text above a style block is the
 *  format that survived earlier pastes. (Chub keeps the <p> form
 *  inside its .praesidium-bio div via bioToHtmlParagraphs.) */
export function bioToPlainHtml(bio: string): string {
  const html = bio
    .split(/\n\s*\n/)
    .map((p) =>
      p
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map(bioLineToHtml)
        .join("<br>"),
    )
    .filter(Boolean)
    .join("<br><br>");
  // The bio starts the About Me field, so a first line opening with
  // "- " or "1. " / "1) " would read as a Markdown list (and "---"
  // as a rule). Entity-escape just that leading marker — it renders
  // exactly as typed, but no list can form before the style block.
  if (html.startsWith("-")) return `&#45;${html.slice(1)}`;
  return html.replace(/^(\d{1,9})([.)])(?=\s)/, (_m, digits: string, punct: string) =>
    `${digits}${punct === "." ? "&#46;" : "&#41;"}`,
  );
}

/** The whole About Me in one paste: plain bio text immediately
 *  followed by the compact <style> block on the same line — no
 *  blank line or newline between bio and <style>, tags hugging the
 *  CSS, no trailing newline. Replacing the entire About Me with
 *  this is safe for the bio; replacing it with the style block
 *  alone is what eats the bio, so the two copy options are labeled
 *  by which replacement each one is for. An empty bio yields the
 *  style block alone. */
export function exportBioAndStyleBlock(c: ProfileConfig, bio: string): string {
  const text = bioToPlainHtml(bio);
  const style = exportStyleBlock(c);
  return text ? `${text}${style}` : style;
}

export interface PasteCheck {
  issues: ValidationIssue[];
  ruleCount: number;
  length: number;
}

/** Paste simulation: parse the exported block the way Janitor's About
 *  Me renderer does and flag anything that would make it cut the
 *  stylesheet short and print the remainder as bio text — a missing
 *  or duplicated <style> tag, a comment, a blank or indented line,
 *  a "*" or "~" character, a "<" inside the CSS, unparseable rules,
 *  or a block long enough to hit About Me's ~70,000-character
 *  truncation once the bio above it is counted. */
export function validateStyleBlock(block: string): PasteCheck {
  const issues: ValidationIssue[] = [];
  const error = (message: string) => issues.push({ level: "error", message });
  const lines = block.split("\n");
  const opens = [...block.matchAll(/<style\b/gi)].length;
  const closes = [...block.matchAll(/<\/style\s*>/gi)].length;
  // Tags hug the CSS: first rule on the <style> line, </style> on the
  // last rule's line, no newline around either tag or at the end.
  // The own-line shape dropped the style on Janitor (2026-12-29).
  if (opens !== 1 || !lines[0]?.startsWith("<style>") || lines[0] === "<style>") {
    error("Paste check: the block must start with exactly one <style> tag hugging the first rule on the same line (no newline after <style>).");
  }
  const lastLine = lines[lines.length - 1] ?? "";
  if (closes !== 1 || !lastLine.endsWith("</style>") || lastLine === "</style>") {
    error("Paste check: the block must end with exactly one </style> tag hugging the last rule on the same line (no newline before </style> or after it).");
  }
  const firstLineOf = (test: (line: string) => boolean) => {
    const idx = lines.findIndex(test);
    return idx === -1 ? null : idx + 1;
  };
  const blank = firstLineOf((l) => l.trim() === "");
  if (blank !== null) {
    error(`Paste check: blank line at line ${blank} — Janitor cuts the stylesheet there and prints the rest as bio text.`);
  }
  const indented = firstLineOf((l) => /^[ \t]/.test(l));
  if (indented !== null) {
    error(`Paste check: line ${indented} starts with a space or tab — Janitor reads indented lines as Markdown code and prints them.`);
  }
  const inner = block.replace(/^<style>/, "").replace(/<\/style>$/, "");
  if (inner.includes("/*")) {
    error("Paste check: the CSS contains a /* comment — Janitor cuts the stylesheet off at comments.");
  } else if (inner.includes("*")) {
    error('Paste check: the CSS contains a "*" character — Janitor cuts the stylesheet off there (no universal selector; use nth-child or named elements).');
  }
  if (inner.includes("~")) {
    error('Paste check: the CSS contains a "~" character — Janitor cuts the stylesheet off there (no sibling selector).');
  }
  // "/" and "+" cut the stylesheet too. The one tolerated source
  // is a custom cursor url("https://..."), emitted at the very end
  // so a cut there loses only the cursor rules — that warns instead
  // of blocking (a "+" anywhere else is a hard error).
  const withoutCursorUrls = inner.replace(/url\("https:\/\/[^"]*"\)/g, "");
  if (withoutCursorUrls.includes("+")) {
    error('Paste check: the CSS contains a "+" character — a Markdown list marker Janitor may cut the stylesheet at (use :not(:first-child) instead of nth-child(n+2), and 6n-4 style offsets instead of 6n+2).');
  }
  if (withoutCursorUrls.includes("/")) {
    error('Paste check: the CSS contains a "/" character — Janitor cuts the stylesheet off there (no aspect-ratio fractions, elliptical border-radius, or background shorthand with "/").');
  } else if (inner.includes("/")) {
    issues.push({
      level: "warning",
      message:
        `Paste check: the custom cursor URL contains "/"${inner.includes("+") ? ' and "+"' : ""} — Janitor may cut the stylesheet at the cursor rules. They sit at the very end, so the rest of the theme still applies; visitors would get the keyword fallback cursor.`,
    });
  }
  if (inner.includes("<")) {
    error('Paste check: the CSS contains a "<" — it would break out of the <style> block in About Me.');
  }
  const { rules, errors } = parseCss(inner);
  for (const e of errors) error(`Paste check: ${e}`);
  if (!rules.length) error("Paste check: no CSS rules found inside the <style> block.");
  if (block.length > 68_000) {
    issues.push({
      level: "warning",
      message: `Paste check: this block is ${block.length.toLocaleString()} characters. About Me truncates around 70,000 including your bio, so the end of the theme may be cut off — trim custom CSS or simplify the design.`,
    });
  }
  return { issues, ruleCount: rules.length, length: block.length };
}

export interface BioStyleCheck {
  issues: ValidationIssue[];
  paragraphCount: number;
  length: number;
}

/** Paste simulation for the whole-About-Me export (plain bio text +
 *  style block): the bio is plain text (no <p> wrapper — Janitor
 *  dropped the style after </p> paragraphs, 2026-12-29) immediately
 *  followed by <style> on the same line, no blank line or newline
 *  around either tag, tags hugging the CSS; the style part must pass
 *  the same check as the style-only export, and bio + style together
 *  must stay under About Me's ~70,000-character truncation. */
export function validateBioAndStyleBlock(block: string): BioStyleCheck {
  const issues: ValidationIssue[] = [];
  const error = (message: string) => issues.push({ level: "error", message });
  const styleIdx = block.indexOf("<style>");
  if (styleIdx === -1) {
    error("Bio + style check: no <style> block found after the bio text.");
    return { issues, paragraphCount: 0, length: block.length };
  }
  const bioText = block.slice(0, styleIdx);
  if (bioText.includes("\n")) {
    error("Bio + style check: newline between the bio and <style> — Janitor dropped the style in that shape; bio and <style> must sit on the same line with nothing between them.");
  }
  if (/^[ \t]/.test(bioText)) {
    error("Bio + style check: the bio starts with a space or tab — Janitor reads indented lines as Markdown code and prints them.");
  }
  if (/<\/?p[\s>]/.test(bioText)) {
    error("Bio + style check: the bio is wrapped in <p> tags — Janitor dropped the style block after </p> paragraphs; the bio must be plain text.");
  }
  if (/&lt;\/?(p|br|a|div|h[1-6]|ul|ol|li|blockquote|style|script|img|hr|table|section|article)\b/i.test(bioText)) {
    issues.push({
      level: "warning",
      message:
        "Bio + style check: the bio contains escaped HTML tags (&lt;p&gt;…) — the bio field here is plain text, so those tags will print as visible text in About Me. Convert the HTML bio to plain text under Your bio text before copying (style only is unaffected).",
    });
  }
  const styleCheck = validateStyleBlock(block.slice(styleIdx));
  // The style-only length warning counts the block alone; here the bio
  // counts toward the same ceiling, so report the combined length once
  // instead of relaying that warning.
  for (const issue of styleCheck.issues) {
    if (issue.level === "warning" && issue.message.includes("characters")) continue;
    issues.push(issue);
  }
  if (block.length > 68_000) {
    issues.push({
      level: "warning",
      message: `Bio + style check: bio + style together are ${block.length.toLocaleString()} characters. About Me truncates around 70,000, so the end of the theme may be cut off — shorten the bio, trim custom CSS, or simplify the design.`,
    });
  }
  const paragraphCount = bioText
    ? bioText.split("<br><br>").filter(Boolean).length
    : 0;
  return { issues, paragraphCount, length: block.length };
}

/** Scope a selector list under the mock preview root. `body` becomes the
 *  root itself; everything else becomes a descendant. */
export function scopeSelector(selector: string, scope: string): string {
  return selector
    .split(",")
    .map((part) => {
      const s = part.trim();
      if (!s) return s;
      if (s === "body" || s === "html" || s === ":root") return scope;
      if (s.startsWith("body ") || s.startsWith("body>")) return scope + s.slice(4);
      // Atmosphere overlay: body:before/body:after become the mock
      // root's own pseudo-elements (theme.css pins them absolute so
      // they clip to the mock instead of fixing to the editor).
      if (s.startsWith("body:")) return scope + s.slice(4);
      return `${scope} ${s}`;
    })
    .join(", ");
}

/** CSS for the mock preview: the exact exported rules, scoped so they only
 *  style the mock. Mobile rules are applied or dropped to match the chosen
 *  preview width, since the real @media query answers to the window. */
export function previewCss(c: ProfileConfig, scope: string, phone: boolean): string {
  c = ensureSanitized(c);
  const rules = buildRules(c).filter((r) => (phone ? true : !r.media));
  const parts = rules.map((r) =>
    ruleText({ ...r, selector: scopeSelector(r.selector, scope) }),
  );
  // Scope the animation block's regular selectors under the mock root
  // too (@keyframes names stay global); unscoped reduced-motion rules
  // would otherwise still the editor's own UI.
  const scopedAnimation = animationCss(c)
    .split("\n")
    .map((line) => {
      const t = line.trim();
      if (!t || t.startsWith("@")) return line;
      const brace = t.indexOf("{");
      if (brace === -1) return line;
      return `${scopeSelector(t.slice(0, brace).trim(), scope)} ${t.slice(brace)}`;
    })
    .join("\n");
  parts.push(scopedAnimation);
  const custom = scopeCustomCss(c.customCss, scope, phone);
  if (custom) parts.push(custom);
  return parts.join("\n");
}

// ---------------------------------------------------------------- validator
// Custom CSS is checked before it can be exported. Two hard blocks:
//  1. Anything Janitor strips (disabled list) — it would silently not work.
//  2. Anything that hides, obstructs, moves, or relabels locked UI —
//     Janitor's malicious-CSS ban names the block button, disabling
//     standard features, obstructing navigation, and deception. Options
//     (block/report live behind it), header, notifications, and tabs must
//     stay visible, in place, clickable, and honestly labeled.
// The follow button is the one exception: relabeling it is widespread and
// Janitor's Code Collection publishes a snippet, so generated-content
// relabels and hiding Janitor's word are allowed — as long as a replacement
// label is actually shown, the button stays visible and clickable, and the
// new label doesn't impersonate block/report.
// Fragile-but-allowed choices (hashed .css-* selectors, nth-child) warn.

export interface ValidationIssue {
  level: "error" | "warning";
  message: string;
}

const DISABLED_PROPS = new Set([
  "gap", "column-gap", "row-gap", "place-items", "mask-composite",
  "scrollbar-width", "scrollbar-color", "scrollbar-gutter",
  "overflow-clip-margin", "scroll-behavior", "scroll-margin",
  "scroll-margin-top", "scroll-margin-bottom", "scroll-margin-left",
  "scroll-margin-right", "scroll-padding", "scroll-padding-top",
  "scroll-padding-bottom", "scroll-padding-left", "scroll-padding-right",
  "scroll-snap-align", "scroll-snap-stop", "scroll-snap-type",
  "offset-path", "offset-distance", "offset-rotate", "offset-anchor",
  "interpolate-size",
]);

const LOCKED_SELECTOR =
  /(pp-uc-options|chakra-menu|pp-top-bar|profile-top-bar|pp-top-header|pp-mnb|notifications|pp-tabs|profile-tabs|aria-label\s*=\s*["'][^"']*(block|report|notifications|options)|block|report)/i;
const FOLLOW_SELECTOR =
  /(pp-uc-follow-button|profile-uc-follow|aria-label\s*=\s*["'][^"']*follow)/i;

type SelectorKind = "locked" | "follow" | "followText" | "other";

/** Classify one comma-separated selector part. Locked wins over follow, so
 *  a rule that touches both is judged by the stricter standard. */
function selectorKind(part: string): SelectorKind {
  if (LOCKED_SELECTOR.test(part)) return "locked";
  if (/profile-uc-follow-text/i.test(part)) return "followText";
  // Hiding the button's inner span is the same relabel technique.
  if (/pp-uc-follow-button[^,{]*[>+~ ]\s*(span|\*)(?![\w-])/i.test(part)) return "followText";
  if (FOLLOW_SELECTOR.test(part)) return "follow";
  return "other";
}

/** The literal text of a content value, or null when it isn't a plain string. */
function contentText(value: string): string | null {
  const m = /^\s*(["'])((?:\\.|(?!\1)[\s\S])*)\1\s*$/.exec(value.replace(/!important/gi, ""));
  if (!m) return null;
  return (m[2] ?? "").replace(/\\(.)/g, "$1");
}

/** Validation issues for the follow-label controls themselves. */
export function followLabelIssues(c: ProfileConfig): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  for (const [which, label] of [
    ["Follow label", c.buttons.followLabel],
    ["Following label", c.buttons.followingLabel],
  ] as const) {
    if (isDangerousFollowLabel(label)) {
      issues.push({
        level: "error",
        message: `${which} "${cleanFollowLabel(label)}" impersonates a safety action. The follow button can wear a themed label, but never block/report wording — pick something else.`,
      });
    }
  }
  return issues;
}

interface ParsedRule {
  selector: string;
  body: string;
  media?: string;
}

/** Small tolerant CSS rule parser: enough to validate and re-scope the
 *  custom box. Handles @media/@keyframes blocks one level deep. */
export function parseCss(css: string): { rules: ParsedRule[]; errors: string[] } {
  const errors: string[] = [];
  const rules: ParsedRule[] = [];
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0;
  const n = src.length;
  const readBlock = (): string | null => {
    // src[i] === '{'; returns inner text, advancing past matching '}'.
    // Quote-aware: braces inside content: "..." strings (with backslash
    // escapes) don't count toward depth.
    let depth = 0;
    const start = i;
    let quote = "";
    while (i < n) {
      const ch = src[i] ?? "";
      if (quote) {
        if (ch === "\\") i++;
        else if (ch === quote) quote = "";
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) {
          const inner = src.slice(start + 1, i);
          i++;
          return inner;
        }
      }
      i++;
    }
    return null;
  };
  while (i < n) {
    while (i < n && /\s/.test(src[i] ?? "")) i++;
    if (i >= n) break;
    const brace = src.indexOf("{", i);
    const semi = src.indexOf(";", i);
    if (semi !== -1 && (brace === -1 || semi < brace)) {
      const stmt = src.slice(i, semi).trim();
      if (stmt) rules.push({ selector: stmt, body: "" });
      i = semi + 1;
      continue;
    }
    if (brace === -1) {
      const rest = src.slice(i).trim();
      if (rest) errors.push(`Couldn't parse: "${rest.slice(0, 60)}" — missing { } block.`);
      break;
    }
    const prelude = src.slice(i, brace).trim();
    i = brace;
    const inner = readBlock();
    if (inner === null) {
      errors.push(`Unclosed block after "${prelude.slice(0, 60)}".`);
      break;
    }
    if (/^@media\b/i.test(prelude)) {
      const sub = parseCss(inner);
      errors.push(...sub.errors);
      for (const r of sub.rules) rules.push({ ...r, media: prelude });
    } else {
      rules.push({ selector: prelude, body: inner });
    }
  }
  return { rules, errors };
}

function declsOf(body: string): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  for (const part of body.split(";")) {
    const idx = part.indexOf(":");
    if (idx === -1) continue;
    const prop = part.slice(0, idx).trim().toLowerCase();
    const value = part.slice(idx + 1).trim();
    if (prop) out.push([prop, value]);
  }
  return out;
}

export function validateCustomCss(
  css: string,
  opts?: { hasGeneratedFollowLabel?: boolean },
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!css.trim()) return issues;
  if (/<\/?style\b/i.test(css)) {
    issues.push({
      level: "error",
      message:
        "Custom CSS contains a <style> tag. The export adds the <style> wrapper for you — paste only the CSS itself here, or it would break out of the block in your About Me.",
    });
  }
  // Janitor cuts the About Me stylesheet at "*" / "~" and prints the
  // rest as bio text. Comments are removed by the export, so only
  // characters outside comments count.
  const uncommented = css.replace(/\/\*[\s\S]*?\*\//g, "");
  if (uncommented.includes("*")) {
    issues.push({
      level: "error",
      message:
        'Custom CSS contains a "*" — Janitor cuts the stylesheet off there and prints the rest as plain text. Use named elements or :nth-child(...) instead of the universal selector.',
    });
  }
  if (uncommented.includes("/")) {
    issues.push({
      level: "error",
      message:
        'Custom CSS contains a "/" — Janitor cuts the stylesheet off there and prints the rest as plain text. Use decimal aspect-ratio values, pixel border-radius, and separate background longhands instead of "/" shorthand.',
    });
  }
  if (uncommented.includes("~")) {
    issues.push({
      level: "error",
      message:
        'Custom CSS contains a "~" — Janitor cuts the stylesheet off there and prints the rest as plain text. The sibling selector can\'t be used in About Me CSS.',
    });
  }
  if (uncommented.includes("+")) {
    issues.push({
      level: "error",
      message:
        'Custom CSS contains a "+" — a Markdown list marker Janitor may cut the stylesheet off at, printing the rest as plain text. Use :not(:first-child) instead of nth-child(n+2); the adjacent-sibling selector and calc() addition can\'t be used in About Me CSS.',
    });
  }
  const { rules, errors } = parseCss(css);
  for (const e of errors) issues.push({ level: "error", message: e });

  // A replacement follow label must exist before hiding Janitor's word is
  // allowed — in this custom CSS, or from the Follow label controls.
  let hasFollowRelabel = opts?.hasGeneratedFollowLabel === true;
  for (const rule of rules) {
    for (const part of rule.selector.split(",")) {
      const kind = selectorKind(part);
      if ((kind === "follow" || kind === "followText") && /:(before|after)\b/i.test(part)) {
        for (const [prop, value] of declsOf(rule.body)) {
          if (prop !== "content") continue;
          const text = contentText(value);
          if (text && text.trim() && !isDangerousFollowLabel(text)) hasFollowRelabel = true;
        }
      }
    }
  }

  for (const rule of rules) {
    const sel = rule.selector;
    if (/^@(import|container|property|font-face|charset|namespace|supports)\b/i.test(sel)) {
      issues.push({
        level: "error",
        message: `${sel.split(/\s/)[0]} is disabled on Janitor and would be stripped.`,
      });
      continue;
    }
    if (/^@keyframes\b/i.test(sel)) {
      // Validate declarations inside keyframe steps.
      const inner = parseCss(rule.body);
      for (const step of inner.rules) {
        for (const [prop, value] of declsOf(step.body)) {
          checkDecl(sel, prop, value, issues);
        }
      }
      continue;
    }
    if (sel.startsWith("@")) {
      issues.push({ level: "warning", message: `Unrecognized at-rule "${sel.slice(0, 40)}" — Janitor may strip it.` });
      continue;
    }
    if (/\.css-[a-z0-9]+/i.test(sel)) {
      issues.push({
        level: "warning",
        message: `"${sel.slice(0, 60)}" uses a hashed .css-* class. Those change frequently on Janitor and break silently — prefer a .pp-* / .profile-* label.`,
      });
    }
    if (/:nth-(child|of-type)\(/i.test(sel) && !/pp-uc-followers-count/.test(sel)) {
      issues.push({
        level: "warning",
        message: `"${sel.slice(0, 60)}" depends on element order (nth-child), which breaks when Janitor rearranges the page.`,
      });
    }
    if (rule.body.includes("{") || sel.includes("&")) {
      issues.push({ level: "error", message: `CSS nesting in "${sel.slice(0, 60)}" is disabled on Janitor.` });
    }
    for (const [prop, value] of declsOf(rule.body)) {
      checkDecl(sel, prop, value, issues);
      for (const part of sel.split(",")) {
        const kind = selectorKind(part);
        if (kind !== "other") checkSafetyDecl(part.trim(), kind, prop, value, hasFollowRelabel, issues);
      }
    }
  }
  return issues;
}

function checkDecl(sel: string, prop: string, value: string, issues: ValidationIssue[]) {
  const v = value.toLowerCase();
  if (prop.startsWith("--")) {
    issues.push({ level: "error", message: `CSS variables (${prop}) are disabled on Janitor.` });
  }
  if (DISABLED_PROPS.has(prop)) {
    const gapHint = prop.includes("gap")
      ? " Space rows/stacks with margins instead: \".your-row > :not(:first-child) { margin-left: 12px; }\" (margin-top for stacks; the owl selector's \"*\" cuts Janitor's stylesheet off)."
      : "";
    issues.push({
      level: "error",
      message: `${prop} is disabled on Janitor and would be stripped (in "${sel.slice(0, 50)}").${gapHint}`,
    });
  }
  if (/-(inline|block)-(start|end)\b/.test(prop) || /^(margin|padding|inset)-(inline|block)\b/.test(prop)) {
    issues.push({
      level: "error",
      message: `Logical property ${prop} is disabled on Janitor — use top/right/bottom/left instead.`,
    });
  }
  if (v.includes("url(")) {
    issues.push({ level: "error", message: `url() is disabled on Janitor (in "${sel.slice(0, 50)}"). Background images can't be loaded this way.` });
  }
  if (v.includes("var(")) {
    issues.push({ level: "error", message: `var() / CSS variables are disabled on Janitor (in "${sel.slice(0, 50)}"). Use literal values.` });
  }
  if (v.includes("attr(")) {
    issues.push({ level: "error", message: `attr() is disabled on Janitor (in "${sel.slice(0, 50)}").` });
  }
}

function checkSafetyDecl(
  sel: string,
  kind: Exclude<SelectorKind, "other">,
  prop: string,
  value: string,
  hasFollowRelabel: boolean,
  issues: ValidationIssue[],
) {
  const v = value.toLowerCase().replace(/!important/g, "").trim();
  const block = (what: string) =>
    issues.push({
      level: "error",
      message:
        kind === "locked"
          ? `Blocked: ${what} on "${sel.slice(0, 60)}". Options (block/report), header, notifications, and tabs must stay visible, in place, clickable, and honestly labeled — hiding, obstructing, or relabeling them is Janitor's malicious-CSS ban.`
          : `Blocked: ${what} on "${sel.slice(0, 60)}". The follow button may be relabeled, but it must stay visible, in place, and clickable.`,
    });

  // Generated-content relabel: allowed on follow only, and never with
  // block/report wording.
  if (prop === "content" && /:(before|after)\b/.test(sel)) {
    const text = contentText(value);
    if (v === "none" || v === '""' || v === "''") return;
    if (kind === "locked") {
      block("relabeling locked UI with generated content");
    } else if (text !== null && isDangerousFollowLabel(text)) {
      issues.push({
        level: "error",
        message: `Blocked: follow label "${text.trim().slice(0, 40)}" impersonates a safety action. Themed labels are fine; block/report wording on the follow button is deception.`,
      });
    }
    return;
  }

  // Hiding Janitor's follow word is the relabel technique — allowed when a
  // replacement label is shown, blocked when it would leave a blank button.
  // On the button itself only text-level hiding qualifies; anything that
  // also hides the replacement (display, visibility, opacity) stays blocked.
  const hidesText =
    (prop === "display" && v === "none") ||
    (prop === "visibility" && (v === "hidden" || v === "collapse")) ||
    (prop === "opacity" && parseFloat(v) < 0.35) ||
    (prop === "font-size" && parseFloat(v) < 8) ||
    (prop === "color" && (v === "transparent" || /rgba\([^)]*,\s*0(\.0+)?\s*\)/.test(v))) ||
    (prop === "text-indent" && parseFloat(v) < -100) ||
    (prop === "transform" && /scale\(\s*0/.test(v)) ||
    (prop === "clip-path" && /inset\(\s*(5\d|6\d|7\d|8\d|9\d|100)%/.test(v)) ||
    (prop === "filter" && /opacity\(\s*0/.test(v));
  if (hidesText && kind !== "locked") {
    const textLevelOnly =
      kind === "followText" ||
      prop === "font-size" ||
      prop === "color" ||
      prop === "text-indent";
    if (textLevelOnly) {
      if (!hasFollowRelabel) {
        issues.push({
          level: "error",
          message: `Blocked: ${prop}: ${v} on "${sel.slice(0, 60)}" hides Janitor's follow word with no replacement label, leaving a blank button. Add a label in the Follow & options section (or a content rule here), or remove this.`,
        });
      }
      return;
    }
  }

  if (prop === "display" && v === "none") block("display: none");
  if (prop === "visibility" && (v === "hidden" || v === "collapse")) block(`visibility: ${v}`);
  if (prop === "opacity" && parseFloat(v) < 0.35) block(`opacity: ${v}`);
  if (prop === "pointer-events" && v === "none") block("pointer-events: none");
  if (prop === "position" && (v === "absolute" || v === "fixed")) block(`position: ${v} (moving it)`);
  if ((prop === "width" || prop === "height" || prop === "max-width" || prop === "max-height") && /^0(px|em|rem|%)?$/.test(v))
    block(`${prop}: ${v}`);
  if (prop === "font-size" && parseFloat(v) < 8) block(`font-size: ${v} (unreadable label)`);
  if (prop === "color" && (v === "transparent" || /rgba\([^)]*,\s*0(\.0+)?\s*\)/.test(v)))
    block("transparent text");
  if (prop === "text-indent" && parseFloat(v) < -100) block("text-indent pushing the label off-screen");
  if (prop === "transform" && /(scale\(\s*0|translate[xy]?\(\s*-?\d{3,})/.test(v)) block(`transform: ${v}`);
  if (prop === "clip-path" && /inset\(\s*(5\d|6\d|7\d|8\d|9\d|100)%/.test(v)) block(`clip-path: ${v}`);
  if (prop === "filter" && /opacity\(\s*0/.test(v)) block(`filter: ${v}`);
  if ((prop === "top" || prop === "left" || prop === "right" || prop === "bottom") && parseFloat(v) < -50)
    block(`${prop}: ${v} (off-screen)`);
  if (prop === "z-index" && parseInt(v, 10) < 0) block("negative z-index burying it");
}

/** Re-scope custom CSS under the mock root for preview. Rules with
 *  validation errors are still shown if parseable — the Export panel is
 *  where export gets blocked — but the preview must never let a rule
 *  escape the mock: anything that could close the scoped block early
 *  (braces inside a body, a stray "}" in a selector), load an external
 *  resource (url(), @import and friends), or close the <style> element
 *  is dropped here, whatever validateCustomCss says about export. An
 *  imported bundle's custom CSS is untrusted until its owner reads it. */
export function scopeCustomCss(css: string, scope: string, phone: boolean): string {
  if (!css.trim()) return "";
  const { rules } = parseCss(css);
  const parts: string[] = [];
  for (const rule of rules) {
    if (/^@(import|container|property|font-face|charset|namespace|supports)/i.test(rule.selector)) continue;
    if (/[<>]/.test(rule.selector) || /[<>]/.test(rule.body)) continue;
    if (/url\s*\(/i.test(rule.body) || /url\s*\(/i.test(rule.selector)) continue;
    if (/^@keyframes\b/i.test(rule.selector)) {
      // Keyframe steps nest braces legitimately; the name must be a
      // plain identifier so the header can't smuggle a second rule.
      if (!/^@keyframes\s+[a-zA-Z_][\w-]*$/.test(rule.selector.trim())) continue;
      parts.push(`${rule.selector} { ${rule.body} }`);
      continue;
    }
    if (rule.selector.includes("}") || rule.body.includes("{") || rule.body.includes("}")) continue;
    if (rule.selector.startsWith("@")) continue;
    if (rule.media) {
      const isMobile = /max-width:\s*57[0-9]/.test(rule.media);
      if (isMobile && !phone) continue;
      if (!isMobile && phone && /min-width/.test(rule.media)) continue;
    }
    parts.push(`${scopeSelector(rule.selector, scope)} { ${rule.body} }`);
  }
  return parts.join("\n");
}

// ---------------------------------------------------------------- contrast

function luminance(hex: string): number | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1] ?? "000000", 16);
  const chan = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan((n >> 16) & 255) + 0.7152 * chan((n >> 8) & 255) + 0.0722 * chan(n & 255);
}

export function contrastRatio(a: string, b: string): number | null {
  const la = luminance(a);
  const lb = luminance(b);
  if (la === null || lb === null) return null;
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

export interface ContrastCheck {
  label: string;
  ratio: number;
  minimum: number;
}

/** Text/background pairs worth warning about. Gradient pairs check the
 *  worse end. Minimum 4.5 for body text, 3 for large/display text. */
export function contrastChecks(c: ProfileConfig): ContrastCheck[] {
  const pairs: Array<[string, string, string, number]> = [
    ["Page text on page background", c.page.textColor, c.page.bg1, 4.5],
    ["Header text", c.header.textColor, c.header.bg1, 4.5],
    ["Username", c.username.effect === "foil" ? c.username.grad2 : c.username.color, c.box.bg1, 3],
    ["Profile box text", c.box.textColor, c.box.bg1, 4.5],
    ["Follower count text", c.stats.color, c.box.bg1, 4.5],
    ["Member-since text", c.stats.memberColor, c.box.bg1, 4.5],
    ["Bio text", c.bio.textColor, c.bio.bg, 4.5],
    ["Bio links", c.bio.linkColor, c.bio.bg, 4.5],
    ["Follow button text", c.buttons.textColor, c.buttons.followBg2, 4.5],
    ["Options button", c.buttons.optionsText, c.buttons.optionsBg, 3],
    ["Tab text", c.tabs.textColor, c.tabs.bg, 4.5],
    ["Selected tab text", c.tabs.selectedText, c.tabs.selectedBg, 4.5],
    ["Character search text", c.controls.inputText, c.controls.inputBg, 4.5],
    ["Bot card name", ["window", "poster", "folder", "messenger", "buddylist", "flower"].includes(c.cards.surface) ? c.cards.ribbonText : c.cards.nameColor, ["window", "poster", "folder", "messenger", "buddylist", "flower"].includes(c.cards.surface) ? c.cards.ribbonBg : c.cards.bg1, 3],
    ["Bot card description", c.cards.descColor, c.cards.bg2, 4.5],
    // Opened description page ink is derived from the page color
    // (better of archival brown / parchment), so this pair should
    // pass by construction unless the page color is mid-tone.
    ...(c.cards.style === "book" && c.cards.bookOpenMode !== "lift"
      ? [[
          "Opened description page",
          (contrastRatio("#2c1d12", c.cards.pageColor) ?? 0) >=
          (contrastRatio("#f3e5cf", c.cards.pageColor) ?? 0)
            ? "#2c1d12"
            : "#f3e5cf",
          c.cards.pageColor,
          4.5,
        ] as [string, string, string, number]]
      : [] as Array<[string, string, string, number]>),
    ["Bot card creator", c.cards.creatorColor, c.cards.bg1, 4.5],
    ["Tag chips", c.cards.tagText, c.cards.tagBg, 4.5],
    ["Limitless tag", c.cards.limitlessText, c.cards.limitlessBg, 4.5],
    ["Chat ribbon", c.cards.ribbonText, c.cards.ribbonBg, 4.5],
    ["Footer text", c.footer.textColor, c.footer.bg, 4.5],
  ];
  const out: ContrastCheck[] = [];
  for (const [label, fg, bg, minimum] of pairs) {
    const ratio = contrastRatio(fg, bg);
    if (ratio !== null) out.push({ label, ratio, minimum });
  }
  return out;
}
