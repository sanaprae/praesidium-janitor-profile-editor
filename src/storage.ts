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

interface PlaceFile {
  draft: string | null;
  uiState: string | null;
  updated_at: string | null;
}

const DESIGNS_KEY = "praesidium-janitor-profile-editor:designs:v1";
const PLACE_KEY = "praesidium-janitor-profile-editor:place:v1";

export const BACKUP_KIND = "praesidium-janitor-profile-editor-backup";
export const BACKUP_VERSION = 1;

const MAX_PAYLOAD = 200_000;
const MAX_UI_STATE = 20_000;

function storage(): Storage | null {
  try {
    const s = globalThis.localStorage;
    if (!s) return null;
    // Some browsers expose localStorage but throw on write (private
    // mode, blocked cookies/storage). Probe with a real write.
    const probe = "praesidium-janitor-profile-editor:probe";
    s.setItem(probe, "1");
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

export function storageAvailable(): boolean {
  return storage() !== null;
}

function readJson<T>(key: string): T | null {
  const s = storage();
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
  const s = storage();
  if (!s) {
    throw new Error(
      "This browser is blocking local storage, so nothing could be saved. Copy a design bundle from Export to keep your work.",
    );
  }
  try {
    s.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error(
      "This browser's local storage is full or blocked, so that wasn't saved. Download a JSON backup from Saved, then delete a design or two and try again.",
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

  async getPlace(_args: Record<string, never>): Promise<{
    canSave: boolean;
    cacheKey: string | null;
    uiState: string | null;
    draft: string | null;
    updated_at: string | null;
  }> {
    const place = readPlace();
    return {
      canSave: storageAvailable(),
      // No separate browser cache in the static build: localStorage is
      // the record, so there is no cache namespace to hand out.
      cacheKey: null,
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
      place: readPlace(),
    },
    null,
    2,
  );
}

/** Replace everything in this browser with a backup's contents.
 *  Validates the whole document before writing anything, so a bad
 *  file changes nothing. Throws a readable Error on any problem. */
export function importBackupJson(text: string): { designCount: number } {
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
  const designs: SavedDesign[] = [];
  for (const entry of designList) {
    if (typeof entry !== "object" || entry === null) {
      throw new Error("That backup contains a design that couldn't be read, so nothing was restored.");
    }
    const d = entry as Record<string, unknown>;
    if (
      typeof d.id !== "number" ||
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
  const placeRaw =
    typeof root.place === "object" && root.place !== null
      ? (root.place as Record<string, unknown>)
      : {};
  const place: PlaceFile = {
    draft: typeof placeRaw.draft === "string" ? placeRaw.draft : null,
    uiState: typeof placeRaw.uiState === "string" ? placeRaw.uiState : null,
    updated_at: new Date().toISOString(),
  };
  if (place.draft !== null) assertJsonObject(place.draft, "draft");
  if (place.uiState !== null) assertJsonObject(place.uiState, "interface state");
  writeJson(DESIGNS_KEY, { nextId, designs } satisfies DesignsFile);
  writeJson(PLACE_KEY, place);
  return { designCount: designs.length };
}
