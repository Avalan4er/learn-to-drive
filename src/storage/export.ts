import type {
  ItemId,
  ItemProgress,
  Progress,
  Timestamp,
} from "../domain/types";
import { isRecord, parseProgress, SCHEMA_VERSION } from "./progress";

export type ExportEnvelope = {
  app: "learntodrive";
  schemaVersion: 1;
  exportedAt: string;
  contentVersion: string;
  progress: Progress;
};

export type ImportError = "not-json" | "not-app" | "bad-shape";
export type ImportResult = { progress: Progress } | { error: ImportError };

export function exportJson(progress: Progress, now: Timestamp): string {
  const envelope: ExportEnvelope = {
    app: "learntodrive",
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date(now).toISOString(),
    contentVersion: progress.contentVersion,
    progress,
  };
  return JSON.stringify(envelope, null, 2);
}

/** Validates before anything is replaced; unknown item ids are dropped. */
export function parseImport(
  raw: string,
  knownItemIds: readonly ItemId[],
): ImportResult {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { error: "not-json" };
  }
  if (!isRecord(value) || value.app !== "learntodrive")
    return { error: "not-app" };

  const progress = parseProgress(value.progress);
  if (!progress) return { error: "bad-shape" };

  const known = new Set(knownItemIds);
  const items: Record<ItemId, ItemProgress> = {};
  for (const [itemId, item] of Object.entries(progress.items)) {
    if (known.has(itemId)) items[itemId] = item;
  }
  return { progress: { ...progress, items } };
}
