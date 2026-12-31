// Browser-local storage for the static (hosted) build.
//
// The editor UI was written against a small async storage interface
// (listDesigns / saveDesign / deleteDesign / getPlace / savePlace).
// This module implements that same interface over localStorage, so the
// hosted version needs no server, account, or database: saved designs,
// the in-progress draft, and interface preferences live in this browser
// only. The JSON backup below is how they move between browsers.
//
// Everything is namespaced and versioned so a future format change can
// migrate instead of colliding. Payloads are validated as JSON objects
// before they are stored, matching the server build's checks.
//
// Shared-origin note: hosted beside the bio editor on GitHub Pages
// (sanaprae.github.io/praesidium-css-editor/ and
// …/praesidium-janitor-profile-editor/), both apps share one browser
// origin, so they share one localStorage quota (~5 MB) and one key
// space. Every key here carries this app's full name as its prefix —
// the bio editor's keys start "praesidium-css-editor-" — so neither
// app can read, overwrite, or delete the other's entries. The quota
// is still shared, though: a full store may be the other editor's
// doing, which the quota error message below says out loud.

export interface SavedDesign {
  id: number;
  name: string;
  payload: string;
  updated_at: string;
}

interface DesignsFile {
  nextId: number;
  designs: SavedDesign[];
}

export interface CustomPresetRecord {
  id: number;
  name: string;
  category: "My presets";
  blurb: string;
  configJson: string;
  updated_at: string;
}

interface CustomPresetsFile {
  nextId: number;
  presets: CustomPresetRecord[];
}

interface PlaceFile {
  draft: string | null;
  uiState: string | null;
  updated_at: string | null;
}

const STORAGE_PREFIX = "praesidium-janitor-profile-editor:";
const DESIGNS_KEY = `${STORAGE_PREFIX}designs:v1`;
// Own presets from the wizard, kept apart from saved designs: style
// only, never a bio, capped so the shared quota stays manageable.
export const CUSTOM_PRESETS_KEY = "praesidium-janitor-profile-editor:custom-presets:v1";
export const MAX_CUSTOM_PRESETS = 50;
const PLACE_KEY = `${STORAGE_PREFIX}place:v1`;
const PROBE_KEY = `${STORAGE_PREFIX}probe`;

export const BACKUP_KIND = "praesidium-janitor-profile-editor-backup";
export const BACKUP_VERSION = 1;

const MAX_PAYLOAD = 200_000;
const MAX_UI_STATE = 20_000;

/** True for the browser's storage-full errors, across engines:
 *  QuotaExceededError (code 22) in Chrome/Safari, and Firefox's
 *  NS_ERROR_DOM_QUOTA_REACHED (code 1014). */
function isQuotaError(e: unknown): boolean {
  if (typeof e !== "object" || e === null) return false;
  const err = e as { name?: unknown; code?: unknown };
  return (
    err.name === "QuotaExceededError" ||
    err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    err.code === 22 ||
    err.code === 1014
  );
}

/** localStorage if it can be read at all, else null. Reading must not
 *  require a successful write: when the shared quota is full, a write
 *  probe throws, and gating reads on it would make the saved-designs
 *  library look empty — and undeletable, so the user couldn't free
 *  space from inside the editor either. */
function readableStorage(): Storage | null {
  try {
    const s = globalThis.localStorage;
    if (!s) return null;
    s.getItem(PROBE_KEY);
    return s;
  } catch {
    return null;
  }
}

export function storageAvailable(): boolean {
  const s = readableStorage();
  if (!s) return false;
  try {
    // Some browsers expose localStorage but throw on write (private
    // mode, blocked cookies/storage). Probe with a real write — but a
    // quota failure still counts as available: the library can be
    // read and pruned, and each save reports the full store itself
    // instead of the editor claiming storage is blocked outright.
    s.setItem(PROBE_KEY, "1");
    s.removeItem(PROBE_KEY);
    return true;
  } catch (e) {
    return isQuotaError(e);
  }
}

function readJson<T>(key: string): T | null {
  const s = readableStorage();
  if (!s) return null;
  try {
    const raw = s.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return null;
    return parsed as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  const s = readableStorage();
  if (!s) {
    throw new Error(
      "This browser is blocking local storage, so nothing could be saved. Copy a design bundle from Export to keep your work.",
    );
  }
  try {
    s.setItem(key, JSON.stringify(value));
  } catch (e) {
    if (isQuotaError(e)) {
      throw new Error(
        "This site's browser storage is full, so that wasn't saved. Both Praesidium editors on this site share one storage quota, so the space may be taken by saved work in either. Download a JSON backup from Saved, then delete a design or two here or in the other editor and try again.",
      );
    }
    throw new Error(
      "This browser is blocking local storage, so that wasn't saved. Copy a design bundle from Export to keep your work.",
    );
  }
}

/** Payloads must parse as a plain JSON object (not an array, string,
 *  or number) before they are stored. */
function assertJsonObject(value: string, field: string): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    throw new Error(`That ${field} isn't valid JSON, so it wasn't saved.`);
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(`That ${field} isn't a design object, so it wasn't saved.`);
  }
}

function readDesigns(): DesignsFile {
  const file = readJson<Partial<DesignsFile>>(DESIGNS_KEY);
  const designs = Array.isArray(file?.designs)
    ? file.designs.filter(
        (d): d is SavedDesign =>
          typeof d === "object" &&
          d !== null &&
          typeof d.id === "number" &&
          typeof d.name === "string" &&
          typeof d.payload === "string" &&
          typeof d.updated_at === "string",
      )
    : [];
  const maxId = designs.reduce((m, d) => Math.max(m, d.id), 0);
  const nextId =
    typeof file?.nextId === "number" && file.nextId > maxId ? file.nextId : maxId + 1;
  return { nextId, designs };
}

function readCustomPresets(): CustomPresetsFile {
  const file = readJson<Partial<CustomPresetsFile>>(CUSTOM_PRESETS_KEY);
  const presets = Array.isArray(file?.presets)
    ? file.presets.filter(
        (preset): preset is CustomPresetRecord =>
          typeof preset === "object" &&
          preset !== null &&
          typeof preset.id === "number" &&
          typeof preset.name === "string" &&
          typeof preset.configJson === "string" &&
          typeof preset.updated_at === "string",
      ).map((preset) => ({
        ...preset,
        category: "My presets" as const,
        blurb: typeof preset.blurb === "string" ? preset.blurb : "",
      }))
    : [];
  const maxId = presets.reduce((m, preset) => Math.max(m, preset.id), 0);
  const nextId =
    typeof file?.nextId === "number" && file.nextId > maxId ? file.nextId : maxId + 1;
  return { nextId, presets };
}

function readPlace(): PlaceFile {
  const file = readJson<Partial<PlaceFile>>(PLACE_KEY);
  return {
    draft: typeof file?.draft === "string" ? file.draft : null,
    uiState: typeof file?.uiState === "string" ? file.uiState : null,
    updated_at: typeof file?.updated_at === "string" ? file.updated_at : null,
  };
}

// The async interface the editor UI consumes. Methods are async to keep
// the UI's loading/hydration flow identical to the server build; the
// work itself is synchronous localStorage.

export const api = {
  async listDesigns(_args: Record<string, never>): Promise<{
    designs: SavedDesign[];
    canSave: boolean;
  }> {
    const { designs } = readDesigns();
    return {
      designs: [...designs].sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
      canSave: storageAvailable(),
    };
  },

  async saveDesign(args: {
    id?: number;
    name: string;
    payload: string;
  }): Promise<{ design: SavedDesign }> {
    const name = args.name.trim();
    if (!name) throw new Error("Give the design a name first.");
    if (name.length > 120) throw new Error("That design name is too long (120 characters max).");
    if (args.payload.length > MAX_PAYLOAD) {
      throw new Error("That design is too large to save in this browser.");
    }
    assertJsonObject(args.payload, "design");
    const file = readDesigns();
    const now = new Date().toISOString();
    if (args.id) {
      const existing = file.designs.find((d) => d.id === args.id);
      if (existing) {
        existing.name = name;
        existing.payload = args.payload;
        existing.updated_at = now;
        writeJson(DESIGNS_KEY, file);
        return { design: existing };
      }
      // Id not in this browser's library: save as new rather than
      // resurrecting a pointer to a design that isn't here.
    }
    const design: SavedDesign = {
      id: file.nextId,
      name,
      payload: args.payload,
      updated_at: now,
    };
    file.nextId += 1;
    file.designs.push(design);
    writeJson(DESIGNS_KEY, file);
    return { design };
  },

  async deleteDesign(args: { id: number }): Promise<{ ok: boolean }> {
    const file = readDesigns();
    const before = file.designs.length;
    file.designs = file.designs.filter((d) => d.id !== args.id);
    if (file.designs.length === before) return { ok: false };
    writeJson(DESIGNS_KEY, file);
    return { ok: true };
  },

  async listCustomPresets(_args: Record<string, never>): Promise<{
    presets: CustomPresetRecord[];
    canSave: boolean;
  }> {
    const { presets } = readCustomPresets();
    return {
      presets: [...presets].sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
      canSave: storageAvailable(),
    };
  },

  async saveCustomPreset(args: {
    id?: number;
    name: string;
    blurb: string;
    configJson: string;
  }): Promise<{ preset: CustomPresetRecord }> {
    const name = args.name.trim();
    if (!name) throw new Error("Give the preset a name first.");
    if (name.length > 120) throw new Error("That preset name is too long (120 characters max).");
    if (args.blurb.length > 400) throw new Error("That preset description is too long (400 characters max).");
    if (args.configJson.length > MAX_PAYLOAD) {
      throw new Error("That preset is too large to save in this browser.");
    }
    assertJsonObject(args.configJson, "preset");
    const file = readCustomPresets();
    const clash = file.presets.find(
      (preset) => preset.id !== args.id && preset.name.toLowerCase() === name.toLowerCase(),
    );
    if (clash) {
      throw new Error(
        `You already have a preset named “${clash.name}”. Rename this one, or save it as “${name} custom”.`,
      );
    }
    const now = new Date().toISOString();
    if (args.id) {
      const existing = file.presets.find((preset) => preset.id === args.id);
      if (existing) {
        existing.name = name;
        existing.blurb = args.blurb;
        existing.configJson = args.configJson;
        existing.updated_at = now;
        writeJson(CUSTOM_PRESETS_KEY, file);
        return { preset: existing };
      }
      // Id not in this browser's presets: save as new.
    }
    if (file.presets.length >= MAX_CUSTOM_PRESETS) {
      throw new Error(
        `My presets holds ${MAX_CUSTOM_PRESETS} presets at most. Delete one before saving another.`,
      );
    }
    const preset: CustomPresetRecord = {
      id: file.nextId,
      name,
      category: "My presets",
      blurb: args.blurb,
      configJson: args.configJson,
      updated_at: now,
    };
    file.nextId += 1;
    file.presets.push(preset);
    writeJson(CUSTOM_PRESETS_KEY, file);
    return { preset };
  },

  async deleteCustomPreset(args: { id: number }): Promise<{ ok: boolean }> {
    const file = readCustomPresets();
    const before = file.presets.length;
    file.presets = file.presets.filter((preset) => preset.id !== args.id);
    if (file.presets.length === before) return { ok: false };
    writeJson(CUSTOM_PRESETS_KEY, file);
    return { ok: true };
  },

  async getPlace(_args: Record<string, never>): Promise<{
    canSave: boolean;
    uiState: string | null;
    draft: string | null;
    updated_at: string | null;
  }> {
    const place = readPlace();
    return {
      canSave: storageAvailable(),
      uiState: place.uiState,
      draft: place.draft,
      updated_at: place.updated_at,
    };
  },

  async savePlace(args: {
    uiState?: string;
    draft?: string;
  }): Promise<{ ok: boolean; updated_at: string }> {
    if (args.uiState !== undefined) {
      if (args.uiState.length > MAX_UI_STATE) throw new Error("Interface state is too large.");
      assertJsonObject(args.uiState, "interface state");
    }
    if (args.draft !== undefined) {
      if (args.draft.length > MAX_PAYLOAD) throw new Error("That draft is too large to save.");
      assertJsonObject(args.draft, "draft");
    }
    const place = readPlace();
    if (args.uiState !== undefined) place.uiState = args.uiState;
    if (args.draft !== undefined) place.draft = args.draft;
    place.updated_at = new Date().toISOString();
    writeJson(PLACE_KEY, place);
    return { ok: true, updated_at: place.updated_at };
  },
};

// The pagehide flush in the UI picks a keepalive client for small
// payloads; localStorage writes are synchronous and survive pagehide,
// so the same client serves both.
export const keepaliveApi = api;

// ------------------------------------------------------------ JSON backup

/** Everything this browser holds — saved designs, draft, preferences —
 *  as one portable JSON document. */
export function exportBackupJson(): string {
  return JSON.stringify(
    {
      kind: BACKUP_KIND,
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      designs: readDesigns(),
      customPresets: readCustomPresets(),
      place: readPlace(),
    },
    null,
    2,
  );
}

/** Replace everything in this browser with a backup's contents.
 *  Validates the whole document before writing anything, so a bad
 *  file changes nothing. Throws a readable Error on any problem. */
export function importBackupJson(text: string): { designCount: number; presetCount: number } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("That file isn't valid JSON, so nothing was restored.");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("That file isn't a backup from this editor, so nothing was restored.");
  }
  const root = parsed as Record<string, unknown>;
  if (root.kind !== BACKUP_KIND) {
    throw new Error(
      "That file isn't a backup from this editor (a single design bundle goes in Export → Import instead), so nothing was restored.",
    );
  }
  if (typeof root.version === "number" && root.version > BACKUP_VERSION) {
    throw new Error("That backup was made by a newer version of this editor, so nothing was restored.");
  }
  const designsRaw =
    typeof root.designs === "object" && root.designs !== null
      ? (root.designs as Record<string, unknown>)
      : null;
  const designList = Array.isArray(designsRaw?.designs) ? designsRaw.designs : null;
  if (!designList) {
    throw new Error("That backup has no saved-designs list, so nothing was restored.");
  }
  if (designList.length > 200) {
    throw new Error("That backup holds more than 200 designs, so nothing was restored.");
  }
  const designs: SavedDesign[] = [];
  for (const entry of designList) {
    if (typeof entry !== "object" || entry === null) {
      throw new Error("That backup contains a design that couldn't be read, so nothing was restored.");
    }
    const d = entry as Record<string, unknown>;
    if (
      typeof d.id !== "number" ||
      !Number.isInteger(d.id) ||
      d.id <= 0 ||
      typeof d.name !== "string" ||
      typeof d.payload !== "string" ||
      d.payload.length > MAX_PAYLOAD
    ) {
      throw new Error("That backup contains a design that couldn't be read, so nothing was restored.");
    }
    assertJsonObject(d.payload, "design");
    designs.push({
      id: d.id,
      name: d.name.slice(0, 120),
      payload: d.payload,
      updated_at: typeof d.updated_at === "string" ? d.updated_at : new Date().toISOString(),
    });
  }
  // Ids must stay unique and never be reused after a restore.
  const seen = new Set<number>();
  let nextId = 1;
  for (const d of designs) {
    if (seen.has(d.id)) d.id = nextId;
    seen.add(d.id);
    nextId = Math.max(nextId, d.id + 1);
  }
  if (typeof designsRaw?.nextId === "number" && designsRaw.nextId > nextId) {
    nextId = designsRaw.nextId;
  }
  // Custom presets are optional in a backup: backups from before the
  // wizard have none, and restoring one leaves My presets empty rather
  // than failing. When present they validate like designs do.
  const presetsRaw =
    typeof root.customPresets === "object" && root.customPresets !== null
      ? (root.customPresets as Record<string, unknown>)
      : null;
  const presetList = Array.isArray(presetsRaw?.presets) ? presetsRaw.presets : [];
  if (presetList.length > MAX_CUSTOM_PRESETS) {
    throw new Error(
      `That backup holds more than ${MAX_CUSTOM_PRESETS} custom presets, so nothing was restored.`,
    );
  }
  const presets: CustomPresetRecord[] = [];
  for (const entry of presetList) {
    if (typeof entry !== "object" || entry === null) {
      throw new Error("That backup contains a preset that couldn't be read, so nothing was restored.");
    }
    const preset = entry as Record<string, unknown>;
    if (
      typeof preset.id !== "number" ||
      !Number.isInteger(preset.id) ||
      preset.id <= 0 ||
      typeof preset.name !== "string" ||
      typeof preset.configJson !== "string" ||
      preset.configJson.length > MAX_PAYLOAD
    ) {
      throw new Error("That backup contains a preset that couldn't be read, so nothing was restored.");
    }
    assertJsonObject(preset.configJson, "preset");
    presets.push({
      id: preset.id,
      name: preset.name.slice(0, 120),
      category: "My presets",
      blurb: typeof preset.blurb === "string" ? preset.blurb.slice(0, 400) : "",
      configJson: preset.configJson,
      updated_at:
        typeof preset.updated_at === "string" ? preset.updated_at : new Date().toISOString(),
    });
  }
  const seenPresetIds = new Set<number>();
  let nextPresetId = 1;
  for (const preset of presets) {
    if (seenPresetIds.has(preset.id)) preset.id = nextPresetId;
    seenPresetIds.add(preset.id);
    nextPresetId = Math.max(nextPresetId, preset.id + 1);
  }
  if (typeof presetsRaw?.nextId === "number" && presetsRaw.nextId > nextPresetId) {
    nextPresetId = presetsRaw.nextId;
  }
  const placeRaw =
    typeof root.place === "object" && root.place !== null
      ? (root.place as Record<string, unknown>)
      : {};
  const place: PlaceFile = {
    draft: typeof placeRaw.draft === "string" ? placeRaw.draft : null,
    uiState: typeof placeRaw.uiState === "string" ? placeRaw.uiState : null,
    updated_at: new Date().toISOString(),
  };
  if (place.draft !== null && place.draft.length > MAX_PAYLOAD) {
    throw new Error("That backup's draft is too large, so nothing was restored.");
  }
  if (place.uiState !== null && place.uiState.length > MAX_UI_STATE) {
    throw new Error("That backup's preferences are too large, so nothing was restored.");
  }
  if (place.draft !== null) assertJsonObject(place.draft, "draft");
  if (place.uiState !== null) assertJsonObject(place.uiState, "interface state");
  // Two writes, one restore: if the second hits the quota, the first
  // must not stand alone (new designs over the old draft, with an
  // error claiming nothing was saved). Keep the raw previous values
  // and put them back on any failure. Restoring them can't need more
  // room than they already took once the half-written replacements
  // are removed first.
  const s = readableStorage();
  const previousDesigns = s?.getItem(DESIGNS_KEY) ?? null;
  const previousPresets = s?.getItem(CUSTOM_PRESETS_KEY) ?? null;
  const previousPlace = s?.getItem(PLACE_KEY) ?? null;
  try {
    writeJson(DESIGNS_KEY, { nextId, designs } satisfies DesignsFile);
    writeJson(CUSTOM_PRESETS_KEY, {
      nextId: nextPresetId,
      presets,
    } satisfies CustomPresetsFile);
    writeJson(PLACE_KEY, place);
  } catch (e) {
    // No readable storage means the first write never landed either.
    let rolledBack = !s;
    try {
      if (s) {
        s.removeItem(DESIGNS_KEY);
        s.removeItem(CUSTOM_PRESETS_KEY);
        s.removeItem(PLACE_KEY);
        if (previousDesigns !== null) s.setItem(DESIGNS_KEY, previousDesigns);
        if (previousPresets !== null) s.setItem(CUSTOM_PRESETS_KEY, previousPresets);
        if (previousPlace !== null) s.setItem(PLACE_KEY, previousPlace);
        rolledBack = true;
      }
    } catch {
      // fall through: the message below says so plainly
    }
    const reason = e instanceof Error ? e.message : "That backup couldn't be restored.";
    throw new Error(
      rolledBack
        ? `${reason} Nothing was restored — your previous designs and draft are as they were.`
        : `${reason} The restore also couldn't put your previous designs and draft back, so download a backup from Saved before changing anything else.`,
    );
  }
  return { designCount: designs.length, presetCount: presets.length };
}
