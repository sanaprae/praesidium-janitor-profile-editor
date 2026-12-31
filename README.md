# Praesidium Profile Editor (Janitor + Chub)

Design a JanitorAI or Chub.ai profile page theme — page background, profile box,
avatar, username, bio panel, follow button, tabs, and bot cards — with a
live mock preview (desktop and phone widths), 43 presets, and an export
shaped to survive Janitor's About Me renderer.

It's a static site: no account, no server, no database. Saved designs,
your in-progress draft, and your preferences live in your browser's
local storage. **Saved → Download backup (JSON)** exports all of it to a
file you can restore in any other browser running this editor.

Not affiliated with JanitorAI or Chub. (The repository name,
`praesidium-janitor-profile-editor`, is kept from the Janitor-only
release so existing links keep working.)

## Using it

1. Pick a preset in **Design** (search, category, ★ favorites, recent)
   or build one with the **Preset wizard**, then adjust each part of
   the page. The mock profile updates live;
   check the **Phone** preview width too — Janitor profiles clip badly
   around 576px.
2. In **Export**, type your real bio text, then choose the copy that
   matches what you're replacing on Janitor:
   - **Copy bio + style** replaces the *whole* About Me (bio included).
   - **Copy style only** pastes over *only* the old `<style>…</style>`
     block. Replacing the whole About Me with style only eats your bio.
   Those two are the paste-ready copies (the buttons repeat at the top
   of Export, in Downloads & other formats, and above the export text
   box, so they're reachable on a phone). **Raw CSS** is advanced only:
   it has no `<style>` wrapper, and pasting it into About Me prints it
   as plain text.
   The bio field is plain text (blank line = new paragraph,
   `[label](https://…)` = link). If you paste a bio copied from a
   profile page and it contains HTML tags, Export warns and offers
   **Convert HTML bio to plain text** — unconverted, the tags print as
   visible text.
3. Paste into **Profile Settings → About me**. Don't use the Edit-profile
   `</>` source dialog — it strips `<style>` blocks on save. Paste
   exactly as copied: no blank line or newline before, inside, or after
   the block (the tags hug the CSS, and the bio sits immediately before
   `<style>` on the same line), and don't reformat it.

### Why the export looks like that

Janitor has no separate profile CSS field — profile CSS lives inside
About Me as a `<style>` block after your bio, and About Me is read as
Markdown. The renderer cuts the stylesheet at comments, blank lines,
indented lines, and `*`, `/`, `~`, and `+` characters, then prints the
rest as plain bio text. So the export is one compact rule per line: no
comments, no blank or indented lines, no `*`/`/`/`~`/`+`, plain bio
text (no `<p>` wrapper — Janitor dropped the style after paragraph
tags), standalone
single-selector rules, and it stays under About Me's ~70,000-character
cap. The Export tab runs a paste check that simulates this before you
copy, and blocks export on anything Janitor would strip or that breaks
its malicious-CSS rules.

Safety rules are built in: the follow button may be relabeled (screen
readers still announce Follow/Following), but block, report, options,
header, notifications, tabs, and the mobile bottom nav are only ever
restyled — never hidden, moved, or relabeled. Custom CSS that tries is
blocked at export.

The **Atmosphere** section (under Page frame) adds a pure-CSS particle
overlay over the whole profile — snow, sparkles, rising embers, petals,
rain, fireflies, or dust motes — with colors, density, speed, drift,
opacity, twinkle, and an optional slower depth layer. It is gradients
and `@keyframes` only (no images), sits on `body:before`/`body:after`
with `pointer-events: none` so buttons, cards, and block/report stay
clickable, and reduced-motion visitors see the particles static. A few
presets ship with it on (Library and Haunted Victorian dust, Vintermyr
and Swamp Winter snow, Rainy Noir rain, Graveyard and Greenhouse Horror
fireflies, Seance Polaroid and Gothic Bone & Gold sparkles, Rocker and
Dive Bar Jukebox embers, Pastel Scrapbook and Soft Rose petals); every
other preset and older saved designs start with it off. Each such preset
row in the preset browser has an **Atmosphere** toggle, remembered per
preset: off applies the same look without the particles, on includes
them. **Reset preset defaults** clears those choices.

The **Preset wizard** (top of the Presets section) builds a combo step
by step — base color theme (any of the 43 presets or one of your own),
card design, movement (book open mode for book covers), atmosphere,
optional follow label — with a live preview and an About Me character
budget meter throughout, plus a Shuffle button for a sensible random
combo. Finish applies it as one undo step (bio, credit line, and custom
CSS kept), and can save it to **My presets**: your own preset library,
separate from saved designs, style only (no bio), up to 50 presets,
with apply/star/edit/delete in the preset browser. My presets ride
along in the JSON backup; older backups without them still restore.

Fonts in the picker are only families Janitor already loads on profile
pages, so nothing needs importing. Selectors are stable `.pp-*` /
`.profile-*` labels; they can still break if Janitor rearranges its
page, but hashed `.css-*` classes break far more often, so none are used.

## Running / hosting it yourself

You need Node 18+ (or Bun) only to *build* it; visitors just open a link.

```sh
bun install      # or: npm install
bun run dev      # local development
bun run build    # typecheck + production build into dist/
bun run preview  # serve the production build locally
```

`dist/` is plain static files with relative asset paths, so it works
from any static host and any subpath without rebuilding:

- **GitHub Pages:** the workflow lives at `.github/workflows/deploy.yml`
  in this folder. If it's missing on GitHub (some GitHub Apps can't push
  workflow files), create it by hand in the web UI — **Add file → Create
  new file**, name it `.github/workflows/deploy.yml`, paste the file's
  contents, and commit. Then set **Settings → Pages → Source: GitHub
  Actions**. The site lands at
  `https://<user>.github.io/praesidium-janitor-profile-editor/`.
  Pages sites are public URLs even when the repo is private — unlisted
  only in the sense that nothing links to it until you share the link.
- **Anywhere else:** upload the contents of `dist/` to any static host.

One caveat for visitors: because saving is browser-local, clearing site
data erases saved designs, each browser/device starts empty, and anyone
using this same browser profile can see saved designs. The
JSON backup in **Saved** is the way to move or keep a copy. Hosted
beside the Praesidium bio editor on the same GitHub Pages origin, the
two editors share one browser storage quota (~5 MB) — their storage
keys are separately prefixed so neither touches the other's data, but
a full store can be either editor's doing; the editor says so when a
save hits the limit instead of failing silently. A single
design can also move as a bundle: **Export → Copy/Download design bundle
(JSON)**, restored via **Export → Import a design bundle**.


## Chub mode

Use the **Janitor / Chub** toggle in the header. Draft, bio, custom CSS,
and saved designs are kept separately per platform; presets, the preset
wizard, My presets, and atmosphere (snow, sparkles, embers, petals,
rain, fireflies, dust) are shared.

Chub has two different CSS surfaces — don't mix them up:

- **Visitor-visible profile:** **Copy bio + style** / **Copy style
  only** in Export, pasted into your profile bio on **chub.ai** (the
  deprecated characterhub.org prints the style block as text). The CSS
  inside `<style>` is one line, as Chub's bio field expects. Follow and
  Block this user share one button class, so both are restyled together
  and neither is ever hidden or relabeled; follow labels are
  Janitor-only. Object card designs simplify to their colors on Chub
  cards.
- **Your own view only:** **Download User Theme .css** in Export, for
  Chub profile → Edit Theme → Custom CSS Enabled → Upload Custom CSS,
  plus suggested panel color values. Profile visitors never see this.

First live paste (2026-12-29): the style block landed in the bio; a bio
copied over from Janitor as HTML printed as escaped plain text, which
is why Export now detects HTML in the bio field and offers conversion.
Still unverified: Chub's bio length limit (not publicly documented).
After pasting, reload
your profile signed-out and confirm the theme applies with Follow/Block
visible. Selector reference: Kazra's community guide,
https://kkazra.github.io/CSS-Profile-Customization-Help-CHUB.AI/
(inspiration only, no code copied), verified against live profiles
2026-12-28.

## Credits & terms

Full credits in [CREDITS.md](CREDITS.md) and in the editor's footer.
In short: the JAI Page Breakdown selector map by Puppy / PuppyWasTaken
(referenced with
permission), Tigerfonts' Janitor font catalog, 333Faerieology's bio
tutorial workflow (Tezavrus, her teacher), the JanitorAI Code Collection
contributors, Temani Afif's CSS Generators, and Google Fonts for preview
rendering. The Vintermyr Winter preset comes from Sana Praesidium's
Vintermyr project, which spawned these editors.
Support Sana Praesidium on [Ko-fi](https://ko-fi.com/sanaprae).

- **Code:** MIT — see [LICENSE](LICENSE). Use it, modify it, sell it;
  keep the copyright notice.
- **Presets:** free to use on your own profiles, bios, and character
  cards. Credit Sana Praesidium / Praesidium Profile Editor where the
  design appears. Please don't resell the presets themselves, use them
  for paid commissions, or claim them as your own work.
- If a design builds on someone else's template, Janitor requires their
  permission and credit — Export has a credit-line field for that; put
  the credit in your visible bio text, since comments cut Janitor's
  stylesheet.
