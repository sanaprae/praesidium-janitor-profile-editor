// Chub.ai profile mode: the same ProfileConfig (presets, wizard, My
// presets, atmosphere) rendered to Chub's profile DOM instead of
// Janitor's.
//
// Two distinct Chub surfaces, documented in the Export tab:
//  1. Visitor-visible profile styling: HTML + a <style> block inside
//     the profile bio/description field. Verified live 2026-12-28 on
//     chub.ai (a styled public profile renders its bio <style>;
//     characterhub.org is deprecated and prints it as text). The
//     community guide (Kazra, checked 2025-09-26) says the finished
//     CSS goes in <style> tags all on one line, with !important when
//     a rule doesn't take. Selectors below are the guide's, confirmed
//     against live profiles the same day; no guide code is copied.
//  2. Own-view User Theme: Edit Theme panel (Custom CSS Enabled,
//     Show Background Image, font/line/card/avatar sizes, Text /
//     Emphasis / Quote / Link / Chat Background / Message Background /
//     Site Background / Menu / Sub Menu colors, Theme Presets) with
//     an "Upload Custom CSS" .css file. That themes your own view of
//     chat + site; visitors never see it. chubThemeCss() emits that
//     file (plain CSS, no <style> wrapper) and
//     chubThemePanelValues() maps the theme onto the panel fields.
//
// Safety, same rule as Janitor mode: Follow and "Block this user"
// share one class on Chub (.ant-btn-variant-outlined), so they are
// restyled together and can never be hidden, moved, made
// unclickable, or relabeled — the follow-label controls therefore
// do nothing on Chub (there is no separate follow selector to
// relabel without also relabeling Block). Navigation, tabs, and the
// NSFW flame tag (.ant-tag.ant-tag-error) are likewise never hidden
// or made transparent; the flame stays readable as the NSFW signal.
// Atmosphere layers are pointer-events: none.
//
// First live paste 2026-12-29: the panel div and one-line <style>
// landed in the bio DOM; the bio words printed as escaped plain
// text because the editor's bio field held Janitor HTML (<p>…<br>…
// <a href>) that the plain-text export escaped — detectBioHtml /
// convertBioHtmlToPlainText in profile.ts now warn and convert.
// Known unverifieds (flagged in the UI): Chub's bio character limit
// is not publicly documented; .chub-css-override (mutual-follower
// tag) and the card
// list containers couldn't be confirmed signed-out; display fonts
// only render where Chub or the visitor's device provides them
// (generic fallbacks ride along); object card designs (book,
// polaroid, tarot…) simplify to their colors/surface on Chub cards,
// whose structure can't become those objects.

import {
  atmosphereAnimationCss,
  bioToHtmlParagraphs,
  buildRules,
  hexToRgba,
  isDangerousFollowLabel,
  parseCss,
  sanitizeConfig,
  scopeCustomCss,
  scopeSelector,
  type ProfileConfig,
  type ValidationIssue,
} from "./profile";

export type Platform = "janitor" | "chub";

export interface ChubRule {
  selector: string;
  decls: Array<[string, string]>;
  media?: "mobile";
}

const imp = (v: string) => (v.endsWith("!important") ? v : `${v} !important`);
const grad = (angle: number, a: string, b: string) =>
  `linear-gradient(${angle}deg, ${a}, ${b})`;

/** Card hover movement, simplified to what a Chub .ant-card can do.
 *  The Janitor object movements (flip/open/peel…) become lift/tilt
 *  here; the card itself is a whole-card link, so nothing may cover
 *  it or swallow its click. */
function chubHoverTransform(hover: string): string | null {
  switch (hover) {
    case "none":
      return null;
    case "tilt":
    case "swing":
    case "shake":
      return "translateY(-4px) rotate(-0.6deg)";
    case "zoom":
    case "pulse":
    case "glow":
    case "shine":
      return "translateY(-3px) scale(1.015)";
    default:
      return "translateY(-5px)";
  }
}

export function chubRules(raw: ProfileConfig): ChubRule[] {
  const c = sanitizeConfig(raw);
  const rules: ChubRule[] = [];
  const add = (selector: string, decls: Array<[string, string]>, media?: "mobile") => {
    const clean = decls.filter(([, v]) => v !== "");
    if (clean.length) rules.push({ selector, decls: clean, media });
  };

  // Page background + atmosphere reuse the Janitor generator's body
  // and body:before/after rules verbatim (same patterns, same
  // particles): on Chub the background lives on body itself so the
  // pseudo-elements stay free for snow/sparkles/embers/petals/rain/
  // fireflies/dust. !important because Ant Design's own styles win
  // over plain rules (the guide's standing advice).
  const janitorRules = buildRules(c);
  for (const rule of janitorRules) {
    if (rule.selector === "body" && rule.section === "Page background") {
      add("body", rule.decls.map(([p, v]) => [p, imp(v)] as [string, string]));
    }
    if (rule.section === "Atmosphere") {
      // body:before -> body::before (both work; :: is what Chub
      // guides use). z-index is lowered from Janitor's 9998/9999 so
      // particles drift over the page but under Chub's menus;
      // pointer-events: none already guarantees clicks pass through.
      add(rule.selector.replace("body:", "body::"), [
        ...rule.decls.filter(([p]) => p !== "z-index"),
        ["z-index", rule.selector.includes("after") ? "1" : "2"],
      ]);
    }
  }
  add("a", [["color", imp(c.page.linkColor)]]);

  // Profile column text (the left ~25% column: avatar, name, counts,
  // bio, Follow/Block). No verified container class exists, so the
  // column is themed through its verified children + our own bio
  // wrapper class below — never through guessed layout classes.
  // .ant-col-lg-6 full-width overrides were observed NOT taking
  // effect live, so layout is left exactly as Chub ships it.

  // Avatar: square ~100px by default, size capped around 115px live.
  const avatarRadius =
    c.avatar.shape === "circle" ? "50%" : c.avatar.shape === "square" ? "6px" : "18px";
  add(".ant-avatar.ant-avatar-square.ant-avatar-image", [
    ["width", imp(`${Math.min(c.avatar.size, 115)}px`)],
    ["height", imp(`${Math.min(c.avatar.size, 115)}px`)],
    ["border-radius", imp(avatarRadius)],
    [
      "border",
      imp(`${c.avatar.borderWidth}px ${c.avatar.borderStyle} ${c.avatar.borderColor}`),
    ],
    [
      "box-shadow",
      imp(
        `0 0 ${c.avatar.glowBlur}px ${hexToRgba(c.avatar.glowColor, 55)}, 0 ${c.box.shadowY}px ${c.box.shadowBlur}px ${hexToRgba(c.box.shadowColor, c.box.shadowOpacity)}`,
      ),
    ],
    ...(c.avatar.imageFilter !== "none"
      ? ([["filter", imp(
          c.avatar.imageFilter === "grayscale"
            ? "grayscale(1)"
            : c.avatar.imageFilter === "sepia"
              ? "sepia(0.65) contrast(1.05)"
              : c.avatar.imageFilter === "contrast"
                ? "contrast(1.25) saturate(1.15)"
                : "grayscale(0.85) contrast(1.2) brightness(0.92)",
        )]] as Array<[string, string]>)
      : []),
  ]);

  // Username heading (h5 / div.ant-typography-h5, "@name").
  const usernameDecls: Array<[string, string]> = [
    ["font-family", imp(c.username.font)],
    ["font-size", imp(`${Math.min(c.username.size, 34)}px`)],
    ["font-weight", imp(String(c.username.weight))],
    ["letter-spacing", imp(`${c.username.spacing / 10}px`)],
    ["text-transform", imp(c.username.transform)],
    ["font-style", imp(c.username.italic ? "italic" : "normal")],
  ];
  if (c.username.colorMode === "gradient" || c.username.effect === "foil") {
    usernameDecls.push(
      ["background-image", imp(
        `linear-gradient(${c.username.gradAngle}deg, ${c.username.grad1}, ${c.username.grad2}${c.username.useGrad3 ? `, ${c.username.grad3}` : ""})`,
      )],
      ["-webkit-background-clip", imp("text")],
      ["background-clip", imp("text")],
      ["color", imp("transparent")],
    );
  } else {
    usernameDecls.push(["color", imp(c.username.color)]);
  }
  if (c.username.glowBlur > 0 || c.neon.username) {
    const glow = c.neon.username ? c.neon.color : c.username.glowColor;
    const blur = c.neon.username ? Math.round(c.neon.intensity / 4) : c.username.glowBlur;
    usernameDecls.push(["text-shadow", imp(`0 0 ${blur}px ${hexToRgba(glow, 70)}`)]);
  }
  if (c.username.bottomRule) {
    usernameDecls.push([
      "border-bottom",
      imp(`${c.username.ruleStyle === "double" ? 3 : 1}px ${c.username.ruleStyle} ${c.username.ruleColor}`),
    ]);
    usernameDecls.push(["padding-bottom", imp("6px")]);
  }
  add("h5.ant-typography", usernameDecls);
  add("div.ant-typography-h5", usernameDecls);

  // Follower / following counts.
  add(".mr-4", [
    ["color", imp(c.stats.color)],
    ["font-family", imp(c.stats.font)],
    ["font-size", imp(`${c.stats.size}px`)],
  ]);

  // Follow + Block: one shared class, restyled together, always
  // visible/clickable/honestly labeled. No relabel on Chub.
  add(".ant-btn-variant-outlined", [
    ["background", imp(grad(c.buttons.angle, c.buttons.followBg1, c.buttons.followBg2))],
    ["color", imp(c.buttons.textColor)],
    ["border", imp(`${c.buttons.borderWidth}px solid ${c.buttons.borderColor}`)],
    ["border-radius", imp(`${c.buttons.radius}px`)],
    ["font-family", imp(c.buttons.font)],
    ["font-size", imp(`${c.buttons.size}px`)],
    ["font-weight", imp(String(c.buttons.weight))],
    ["letter-spacing", imp(`${c.buttons.spacing / 10}px`)],
    ["text-transform", imp(c.buttons.transform)],
    ["height", imp("auto")],
    ["padding", imp("4px 14px")],
    ...(c.buttons.gloss
      ? ([["box-shadow", imp("inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -8px 14px rgba(0,0,0,0.25)")]] as Array<[string, string]>)
      : []),
  ]);
  if (c.buttons.hoverLift) {
    add(".ant-btn-variant-outlined:hover", [
      ["transform", "translateY(-1px)"],
      ["color", imp(c.buttons.textColor)],
      ["border-color", imp(c.buttons.borderColor)],
    ]);
  }

  // Bio panel: our own wrapper class in the exported bio HTML, so
  // the panel styles exactly the words we export and nothing else.
  add(".praesidium-bio", [
    ["background", imp(hexToRgba(c.bio.bg, c.bio.bgOpacity))],
    ["color", imp(c.bio.textColor)],
    ["border", imp(`${c.bio.borderWidth}px solid ${c.bio.borderColor}`)],
    ["border-radius", imp(`${c.bio.radius}px`)],
    ["padding", imp(`${c.bio.padding}px`)],
    ["font-family", imp(c.bio.font)],
    ["font-size", imp(`${c.bio.size}px`)],
    ["line-height", imp(String(c.bio.lineHeight / 100))],
    ["box-shadow", imp(`0 ${c.box.shadowY}px ${c.box.shadowBlur}px ${hexToRgba(c.box.shadowColor, c.box.shadowOpacity)}`)],
  ]);
  add(".praesidium-bio a", [["color", imp(c.bio.linkColor)]]);
  add(".praesidium-bio p", [["margin", imp("0 0 0.8em")]]);
  if (c.bio.dropCap) {
    add(".praesidium-bio p:first-of-type::first-letter", [
      ["font-family", imp(c.bio.dropCapFont)],
      ["font-size", imp(`${c.bio.dropCapSize}px`)],
      ["color", imp(c.bio.dropCapColor)],
      ["float", imp("left")],
      ["line-height", imp("0.85")],
      ["padding-right", imp("8px")],
    ]);
  }

  // Character cards. Object designs simplify to colors/surface;
  // movement simplifies to lift/tilt/glow (see chubHoverTransform).
  const cardShadow = `0 ${c.cards.shadowY}px ${c.cards.shadowBlur}px ${hexToRgba(c.cards.shadowColor, c.cards.shadowOpacity)}`;
  const cardDecls: Array<[string, string]> = [
    ["background", imp(grad(c.cards.angle, c.cards.bg1, c.cards.bg2))],
    ["color", imp(c.cards.descColor)],
    ["border", imp(`${c.cards.borderWidth}px solid ${c.cards.borderColor}`)],
    ["border-radius", imp(`${c.cards.radius}px`)],
    [
      "box-shadow",
      imp(
        c.neon.cards
          ? `${cardShadow}, 0 0 ${Math.round(c.neon.intensity / 3)}px ${hexToRgba(c.neon.color, 55)}`
          : cardShadow,
      ),
    ],
    ["font-family", imp(c.page.font)],
    ["overflow", imp("hidden")],
    ["transition", "transform 0.25s ease, box-shadow 0.25s ease"],
  ];
  add(".ant-card", cardDecls);
  add(".ant-card-bordered", cardDecls);
  const hoverTransform = chubHoverTransform(c.cards.hover);
  if (hoverTransform) {
    const hoverDecls: Array<[string, string]> = [
      ["transform", hoverTransform],
      [
        "box-shadow",
        imp(
          `0 ${c.cards.shadowY + 8}px ${c.cards.shadowBlur + 14}px ${hexToRgba(c.cards.shadowColor, Math.min(100, c.cards.shadowOpacity + 15))}, 0 0 18px ${hexToRgba(c.cards.borderColor, 45)}`,
        ),
      ],
    ];
    add(".ant-card:hover", hoverDecls);
    add(".ant-card-bordered:hover", hoverDecls);
  }
  // Card head bar + title row (title left, chat count right).
  add(".ant-card-head", [
    ["background", imp(grad(c.header.angle, c.header.bg1, c.header.bg2))],
    ["color", imp(c.header.textColor)],
    ["border-bottom", imp(`1px solid ${c.header.borderColor}`)],
  ]);
  add(".ant-row.card-title-row", [
    ["color", imp(c.cards.nameColor)],
    ["font-family", imp(c.cards.nameFont)],
    ["font-size", imp(`${Math.min(c.cards.nameSize, 22)}px`)],
    ["text-transform", imp(c.cards.nameTransform)],
    ...(c.neon.headings
      ? ([["text-shadow", imp(`0 0 ${Math.round(c.neon.intensity / 4)}px ${hexToRgba(c.neon.color, 70)}`)]] as Array<[string, string]>)
      : []),
  ]);
  // Tagline / quote.
  add(".quote-color", [
    ["color", imp(c.cards.descColor)],
    ["font-size", imp(`${c.cards.descSize + 2}px`)],
    ["font-style", imp("italic")],
  ]);
  // Genre tags + mutual-follower tag (same family on Chub).
  const tagDecls: Array<[string, string]> = [
    ["background", imp(c.cards.tagBg)],
    ["color", imp(c.cards.tagText)],
    ["border", imp(`1px solid ${c.cards.tagBorder}`)],
    ["border-radius", imp(`${c.cards.tagRadius}px`)],
    ...(c.cards.tagStyle === "tilted" ? [["transform", "rotate(-1.5deg)"] as [string, string]] : []),
  ];
  add(".ant-tag", tagDecls);
  add(".chub-css-override", tagDecls);
  // NSFW flame tag: tinted, never hidden or transparent — it is the
  // NSFW signal and stays readable.
  add(".ant-tag.ant-tag-error", [
    ["background", imp(c.cards.limitlessBg)],
    ["color", imp(c.cards.limitlessText)],
    ["border", imp(`1px solid ${c.cards.limitlessText}`)],
    ["border-radius", imp(`${c.cards.tagRadius}px`)],
  ]);
  // Favorites / downloads / tokens ribbon over the cover + heart.
  add(".fake-ribbon", [
    ["background", imp(hexToRgba(c.cards.ribbonBg, 88))],
    ["color", imp(c.cards.ribbonText)],
    ["border-radius", imp(`${Math.min(c.cards.tagRadius, 8)}px`)],
    ["padding", imp("2px 8px")],
  ]);
  add(".anticon-heart", [["color", imp(c.cards.ribbonText)]]);

  if (c.page.selection) {
    const sel: Array<[string, string]> = [
      ["background-color", c.page.selectionBg],
      ["color", c.page.selectionText],
    ];
    add(".ant-card ::selection", sel);
    add(".praesidium-bio ::selection", sel);
  }
  if (c.page.scrollbar) {
    add("::-webkit-scrollbar", [["width", "10px"], ["height", "10px"]]);
    add("::-webkit-scrollbar-track", [["background-color", c.page.scrollbarTrack]]);
    add("::-webkit-scrollbar-thumb", [
      ["background-color", c.page.scrollbarThumb],
      ["border-radius", "5px"],
    ]);
  }
  // Cursors: url() is allowed on Chub (background images use it), so
  // a custom cursor can actually work here, unlike Janitor.
  const cursorValue = (keyword: string) =>
    c.cursor.customUrl.trim()
      ? `url("${c.cursor.customUrl.trim()}") ${c.cursor.hotspotX} ${c.cursor.hotspotY}, ${keyword}`
      : keyword;
  if (c.cursor.page !== "auto" || c.cursor.customUrl.trim()) {
    add("body", [["cursor", cursorValue(c.cursor.page)]]);
  }
  if (c.cursor.interactive !== "pointer" || c.cursor.customUrl.trim()) {
    add(".ant-card", [["cursor", cursorValue(c.cursor.interactive)]]);
    add("a", [["cursor", cursorValue(c.cursor.interactive)]]);
  }

  // Phone: Chub stacks the profile column above the cards at the
  // Ant lg breakpoint (inferred from the grid; not live-verified at
  // phone width). Keep the name/avatar from crowding that stack.
  add(
    "h5.ant-typography",
    [["font-size", imp(`${Math.min(c.username.size, 26)}px`)]],
    "mobile",
  );
  add(
    ".ant-avatar.ant-avatar-square.ant-avatar-image",
    [["width", imp("88px")], ["height", imp("88px")]],
    "mobile",
  );
  return rules;
}

function chubRuleText(rule: ChubRule): string {
  return `${rule.selector}{${rule.decls.map(([p, v]) => `${p}:${v}`).join(";")};}`;
}

/** The Chub stylesheet as one line of CSS (no <style> tags), the
 *  shape the community guide says Chub's bio field accepts whole.
 *  Custom CSS is appended collapsed to one line; validation runs
 *  separately (validateChubCustomCss) and blocks export on errors. */
export function chubCss(raw: ProfileConfig): string {
  const c = sanitizeConfig(raw);
  const rules = chubRules(c);
  const parts: string[] = [];
  for (const rule of rules.filter((r) => !r.media)) parts.push(chubRuleText(rule));
  const atmosphere = atmosphereAnimationCss(c);
  if (atmosphere) parts.push(atmosphere.replace(/\s*\n\s*/g, ""));
  const mobile = rules.filter((r) => r.media === "mobile");
  if (mobile.length) {
    parts.push(`@media (max-width:991.98px){${mobile.map(chubRuleText).join("")}}`);
  }
  if (c.customCss.trim()) {
    const { rules: custom } = parseCss(c.customCss);
    for (const rule of custom) {
      const body = rule.body.replace(/\s+/g, " ").trim();
      const core = `${rule.selector.replace(/\s+/g, " ").trim()}{${body.endsWith(";") || body.endsWith("}") ? body : `${body};`}}`;
      parts.push(rule.media ? `${rule.media.replace(/\s+/g, " ")}{${core}}` : core);
    }
  }
  return parts.join("");
}

export function exportChubStyleBlock(c: ProfileConfig): string {
  return `<style>${chubCss(c)}</style>\n`;
}

/** Bio + style for Chub: bio paragraphs wrapped in our panel class,
 *  then the one-line <style> block. Replacing the whole bio field
 *  with this keeps the words; style-only replaces just the old
 *  <style> block (and the wrapper div stays, so the panel keeps
 *  working). */
export function exportChubBioAndStyle(c: ProfileConfig, bio: string): string {
  const paragraphs = bioToHtmlParagraphs(bio);
  const wrapped = paragraphs
    ? `<div class="praesidium-bio">\n${paragraphs}\n</div>`
    : "";
  const style = exportChubStyleBlock(c);
  return wrapped ? `${wrapped}\n\n${style}` : style;
}

/** The User Theme panel fields (own view only), mapped from the
 *  theme so the panel and the uploaded CSS agree. Values are hex;
 *  Chat/Message backgrounds carry the panel's alpha suffix form. */
export function chubThemePanelValues(raw: ProfileConfig): Array<[string, string]> {
  const c = sanitizeConfig(raw);
  return [
    ["Text Color", c.page.textColor.toUpperCase()],
    ["Emphasis Color", c.stats.color.toUpperCase()],
    ["Quote Color", c.cards.descColor.toUpperCase()],
    ["Link Color", c.page.linkColor.toUpperCase()],
    ["Chat Background Color", `${c.box.bg1.toUpperCase()},94%`],
    ["Message Background Color", `${c.bio.bg.toUpperCase()},94%`],
    ["Site Background Color", c.page.bg1.toUpperCase()],
    ["Menu Color", c.header.bg1.toUpperCase()],
    ["Sub Menu Color", c.header.bg2.toUpperCase()],
  ];
}

/** Plain .css file for Chub's User Theme → Upload Custom CSS.
 *  Own-view only: this themes your chat + site, visitors to your
 *  profile never see it. Pretty-printed with a header comment
 *  (a file upload, not the bio field, so comments are safe here);
 *  the panel color values ride in the comment for reference. */
export function chubThemeCss(raw: ProfileConfig): string {
  const c = sanitizeConfig(raw);
  const panel = chubThemePanelValues(c)
    .map(([k, v]) => `   ${k}: ${v}`)
    .join("\n");
  // Naive pretty-printer: it splits on every { ; } — including any
  // inside quoted content: "..." strings in custom CSS, which would
  // break that one declaration in the downloaded file (the bio
  // style block export is unaffected; it stays one line).
  const pretty = chubCss(c)
    .replace(/\{/g, " {\n  ")
    .replace(/;/g, ";\n  ")
    .replace(/\}/g, "\n}\n");
  // A theme name containing */ must not close the header comment.
  const themeName = (c.name || "Untitled theme").replace(/\*\//g, "* /");
  return `/* Praesidium Profile Editor — Chub User Theme CSS: ${themeName}
   Upload via Chub profile -> Edit Theme -> Upload Custom CSS
   (Custom CSS Enabled on). This themes YOUR OWN view of chat and
   site only; profile visitors do not see it. For visitor-visible
   profile styling, paste bio + style into your profile bio instead.
   Suggested User Theme panel colors to match this theme:
${panel}
   Not affiliated with Chub. Follow/Block/navigation are restyled
   only, never hidden or relabeled. */

${pretty}`;
}

/** CSS for the Chub mock preview: the exported rules scoped under
 *  the mock root. body::before/after particles pin to the mock. */
export function chubPreviewCss(raw: ProfileConfig, scope: string, phone: boolean): string {
  const c = sanitizeConfig(raw);
  const parts = chubRules(c)
    .filter((r) => (phone ? true : !r.media))
    .map((r) => `${scopeSelector(r.selector, scope)}{${r.decls.map(([p, v]) => `${p}:${v}`).join(";")};}`);
  const atmosphere = atmosphereAnimationCss(c);
  if (atmosphere) {
    parts.push(
      atmosphere
        .split("\n")
        .map((line) => {
          const t = line.trim();
          if (!t || t.startsWith("@") || t === "}") return line;
          const brace = t.indexOf("{");
          if (brace === -1) return line;
          return `${scopeSelector(t.slice(0, brace).trim(), scope)} ${t.slice(brace)}`;
        })
        .join("\n"),
    );
  }
  const custom = scopeCustomCss(c.customCss, scope, phone);
  if (custom) parts.push(custom);
  return parts.join("\n");
}

// ------------------------------------------------------------- validator
// Chub allows far more CSS than Janitor (url(), variables, gap, *,
// ~, / all work in the bio style block per live profiles), so the
// Chub validator blocks only what breaks the field or the safety
// rule: closing the <style> block early, script-ish values, and
// hiding/obstructing/relabeling Follow, Block, navigation, tabs, or
// the NSFW flame. Everything else warns at most.

const CHUB_LOCKED =
  /(?:ant-btn-variant-outlined|ant-layout-header|ant-menu|ant-tabs|ant-pagination|ant-tag-error|aria-label\s*=\s*["'][^"']*(?:block|report|follow)|(?:^|[\s>+~,])(?:header|nav|footer)(?:$|[\s>+~:.,#[\]])|block|report)/i;

function chubDecls(body: string): Array<[string, string]> {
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

export function validateChubCustomCss(css: string): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!css.trim()) return issues;
  if (/<\/?style\b/i.test(css)) {
    issues.push({
      level: "error",
      message:
        "Custom CSS contains a <style> tag. The export adds the wrapper for you — paste only the CSS itself here, or it would break out of the block in your bio.",
    });
  }
  if (/javascript\s*:|expression\s*\(/i.test(css)) {
    issues.push({
      level: "error",
      message: "Custom CSS contains a script-ish value (javascript: / expression()). That never belongs in a profile theme.",
    });
  }
  const { rules, errors } = parseCss(css);
  for (const e of errors) issues.push({ level: "error", message: e });
  for (const rule of rules) {
    const sel = rule.selector;
    if (/^@import\b/i.test(sel)) {
      issues.push({
        level: "warning",
        message:
          "@import is unverified in Chub's bio field and may be stripped; the rest of the theme still applies if it is.",
      });
      continue;
    }
    if (/^@keyframes\b/i.test(sel)) continue;
    if (/\.css-[a-z0-9]+/i.test(sel)) {
      issues.push({
        level: "warning",
        message: `"${sel.slice(0, 60)}" uses a hashed .css-* class. Those change when Chub updates and break silently — prefer the .ant-* / named selectors the editor uses.`,
      });
    }
    if (/body::?(before|after)\b/i.test(sel)) {
      issues.push({
        level: "warning",
        message:
          "body::before/body::after carry the page background and the atmosphere particles in this editor's export — a custom rule there overrides whichever layer it touches.",
      });
    }
    if (/\.ant-col-lg-6\b/.test(sel)) {
      issues.push({
        level: "warning",
        message:
          ".ant-col-lg-6 layout overrides were observed not taking effect on live Chub profiles (2026-12-28); the profile column stays where Chub puts it.",
      });
    }
    for (const part of sel.split(",")) {
      if (!CHUB_LOCKED.test(part)) continue;
      for (const [prop, value] of chubDecls(rule.body)) {
        const v = value.toLowerCase().replace(/!important/g, "").trim();
        const block = (what: string) =>
          issues.push({
            level: "error",
            message: `Blocked: ${what} on "${part.trim().slice(0, 60)}". On Chub, Follow and Block share .ant-btn-variant-outlined, and navigation/tabs/the NSFW flame must stay visible, in place, clickable, and honestly labeled.`,
          });
        if (prop === "content" && /::?(before|after)\b/i.test(part) && v !== "none" && v !== '""' && v !== "''") {
          block("relabeling locked UI with generated content");
        }
        if (prop === "display" && v === "none") block("display: none");
        if (prop === "visibility" && (v === "hidden" || v === "collapse")) block(`visibility: ${v}`);
        if (prop === "opacity" && parseFloat(v) < 0.35) block(`opacity: ${v}`);
        if (prop === "pointer-events" && v === "none") block("pointer-events: none");
        if (prop === "position" && (v === "absolute" || v === "fixed")) block(`position: ${v} (moving it)`);
        if ((prop === "width" || prop === "height" || prop === "max-width" || prop === "max-height") && /^0(px|em|rem|%)?$/.test(v)) block(`${prop}: ${v}`);
        if (prop === "font-size" && parseFloat(v) < 8) block(`font-size: ${v} (unreadable label)`);
        if (prop === "color" && (v === "transparent" || /rgba\([^)]*,\s*0(\.0+)?\s*\)/.test(v))) block("transparent text");
        if (prop === "text-indent" && parseFloat(v) < -100) block("text-indent pushing the label off-screen");
        if (prop === "transform" && /(scale\(\s*0|translate[xy]?\(\s*-?\d{3,})/.test(v)) block(`transform: ${v}`);
        if (prop === "clip-path" && /inset\(\s*(5\d|6\d|7\d|8\d|9\d|100)%/.test(v)) block(`clip-path: ${v}`);
        if (prop === "filter" && /opacity\(\s*0/.test(v)) block(`filter: ${v}`);
        if ((prop === "top" || prop === "left" || prop === "right" || prop === "bottom") && parseFloat(v) < -50) block(`${prop}: ${v} (off-screen)`);
        if (prop === "z-index" && parseInt(v, 10) < 0) block("negative z-index burying it");
      }
    }
  }
  return issues;
}

export interface ChubCheck {
  issues: ValidationIssue[];
  ruleCount: number;
  length: number;
}

/** Paste simulation for the Chub bio export: exactly one <style>
 *  block, CSS on one line inside it (the community guide's rule),
 *  parseable rules, and no locked-UI hiding anywhere in the whole
 *  export (generated + custom). Chub's bio length limit is not
 *  publicly documented, so length is reported, never blocked. */
export function validateChubStyleBlock(block: string): ChubCheck {
  const issues: ValidationIssue[] = [];
  const error = (message: string) => issues.push({ level: "error", message });
  const opens = [...block.matchAll(/<style\b/gi)].length;
  const closes = [...block.matchAll(/<\/style\s*>/gi)].length;
  if (opens !== 1 || closes !== 1) {
    error("Chub paste check: the export must contain exactly one <style>…</style> block.");
    return { issues, ruleCount: 0, length: block.length };
  }
  const inner = block.slice(block.indexOf(">") + 1, block.lastIndexOf("</style>"));
  if (inner.includes("\n")) {
    error("Chub paste check: the CSS inside <style> must be all on one line — Chub's bio field drops or prints multi-line styles (community guide rule).");
  }
  if (inner.includes("<")) {
    error('Chub paste check: the CSS contains a "<" — it would break out of the <style> block in your bio.');
  }
  const { rules, errors } = parseCss(inner);
  for (const e of errors) error(`Chub paste check: ${e}`);
  if (!rules.length) error("Chub paste check: no CSS rules found inside the <style> block.");
  // Safety scan over the whole export, generated rules included.
  for (const issue of validateChubCustomCss(inner)) {
    if (issue.level === "error" && !issue.message.includes("<style> tag")) issues.push(issue);
  }
  return { issues, ruleCount: rules.length, length: block.length };
}

export function validateChubBioAndStyle(block: string): ChubCheck {
  const issues: ValidationIssue[] = [];
  const styleStart = block.indexOf("<style>");
  if (styleStart === -1) {
    return {
      issues: [{ level: "error", message: "Chub bio + style check: no <style> block found after the bio." }],
      ruleCount: 0,
      length: block.length,
    };
  }
  const bioPart = block.slice(0, styleStart);
  // Escaped tags inside the panel mean the bio field itself held
  // HTML (copied from Janitor): the plain-text export escaped it, so
  // Chub prints "&lt;p&gt;…" as visible text (observed live
  // 2026-12-29). Warn, don't block — literal tags can be intended.
  if (/&lt;\/?(p|br|a|div|h[1-6]|ul|ol|li|blockquote|style|script|img|hr|table|section|article)\b/i.test(bioPart)) {
    issues.push({
      level: "warning",
      message:
        "Chub bio + style check: the bio contains escaped HTML tags (&lt;p&gt;…) — the bio field here is plain text, so those tags will print as visible text on your Chub profile. Convert the HTML bio to plain text under Your bio text before copying (style only is unaffected).",
    });
  }
  if (bioPart.trim() && !bioPart.includes('class="praesidium-bio"')) {
    issues.push({
      level: "warning",
      message:
        'Chub bio + style check: the bio is not wrapped in the praesidium-bio panel div, so the bio panel styling will not apply to it.',
    });
  }
  const check = validateChubStyleBlock(block.slice(styleStart));
  return { issues: [...issues, ...check.issues], ruleCount: check.ruleCount, length: block.length };
}

/** Follow labels are Janitor-only; on Chub they would relabel Block
 *  too, so they are never exported. Kept as a named check so the UI
 *  can say so plainly instead of silently dropping them. */
export function chubFollowLabelNote(c: ProfileConfig): string | null {
  const labels = [c.buttons.followLabel, c.buttons.followingLabel].filter((l) => l.trim());
  if (!labels.length) return null;
  if (labels.some((l) => isDangerousFollowLabel(l))) {
    return "A follow label here impersonates a safety action. It is never exported on either platform — pick something else.";
  }
  return "Follow labels are Janitor-only: on Chub, Follow and Block share one button class, so relabeling would rename Block too. Chub keeps its own Follow / Block this user wording.";
}
