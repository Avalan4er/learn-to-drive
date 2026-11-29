import { beforeEach, describe, expect, test } from "vitest";
import type { Progress } from "../../src/domain/types";
import { exportJson, parseImport } from "../../src/storage/export";
import {
  corruptKeys,
  emptyProgress,
  loadProgress,
  PROGRESS_KEY,
  saveProgress,
} from "../../src/storage/progress";

const NOW = 1_700_000_000_000;

function progressFixture(): Progress {
  return {
    schemaVersion: 1,
    contentVersion: "2026.11",
    items: {
      "sign.3.1": {
        itemId: "sign.3.1",
        step: 2,
        dueAt: NOW + 3 * 86_400_000,
        lapses: 1,
        passes: { "sign.3.1.meaning": NOW, "sign.3.1.pick": NOW + 86_400_000 },
      },
    },
    streak: { current: 4, lastStudyDate: "2026-11-28" },
    xp: 37,
    sessionsCompleted: 6,
  };
}

beforeEach(() => localStorage.clear());

describe("load and save", () => {
  test("an empty store loads nothing and is not corrupted", () => {
    expect(loadProgress()).toEqual({ progress: null, corrupted: false });
  });

  test("round trip keeps progress identical", () => {
    const progress = progressFixture();
    saveProgress(progress);
    expect(loadProgress()).toEqual({ progress, corrupted: false });
  });

  test("corrupt JSON is backed up and never silently wiped", () => {
    localStorage.setItem(PROGRESS_KEY, "{not json");
    const result = loadProgress();
    expect(result).toEqual({ progress: null, corrupted: true });
    expect(localStorage.getItem(PROGRESS_KEY)).toBeNull();
    const backups = corruptKeys();
    expect(backups.length).toBe(1);
    expect(localStorage.getItem(backups[0] ?? "")).toBe("{not json");
  });

  test("a wrong schema version is treated as corrupt", () => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ ...progressFixture(), schemaVersion: 2 }),
    );
    expect(loadProgress().corrupted).toBe(true);
    expect(corruptKeys().length).toBe(1);
  });

  test("an item whose id does not match its key is rejected", () => {
    const bad = {
      ...progressFixture(),
      items: {
        "sign.9.9": {
          ...progressFixture().items["sign.3.1"],
          itemId: "sign.3.1",
        },
      },
    };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(bad));
    expect(loadProgress()).toEqual({ progress: null, corrupted: true });
  });

  test("non-integer counters are rejected", () => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ ...progressFixture(), xp: 1.5 }),
    );
    expect(loadProgress().corrupted).toBe(true);
  });

  test("malformed item, streak and envelope fields are rejected", () => {
    const base = progressFixture();
    const item = base.items["sign.3.1"];
    const broken: Record<string, unknown>[] = [
      { ...base, items: { "sign.3.1": { ...item, step: 1.5 } } },
      { ...base, items: { "sign.3.1": { ...item, lapses: -0.5 } } },
      { ...base, items: { "sign.3.1": { ...item, passes: { a: "now" } } } },
      { ...base, items: "not a record" },
      { ...base, contentVersion: 7 },
      { ...base, sessionsCompleted: 6.5 },
      { ...base, streak: { current: 4.5, lastStudyDate: "2026-11-28" } },
      { ...base, streak: { current: 4 } },
    ];
    for (const value of broken) {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(value));
      expect(loadProgress()).toEqual({ progress: null, corrupted: true });
    }
    // Backup keys share Date.now(), so one backup per millisecond is enough.
    expect(corruptKeys().length).toBeGreaterThanOrEqual(1);
  });
});

describe("export and import", () => {
  test("export then import restores progress exactly", () => {
    const progress = progressFixture();
    const raw = exportJson(progress, NOW);
    const result = parseImport(raw, ["sign.3.1"]);
    expect(result).toEqual({ progress });
  });

  test("the envelope carries app, version, date and content version", () => {
    const envelope = JSON.parse(exportJson(progressFixture(), NOW)) as Record<
      string,
      unknown
    >;
    expect(envelope.app).toBe("learntodrive");
    expect(envelope.schemaVersion).toBe(1);
    expect(envelope.contentVersion).toBe("2026.11");
    expect(envelope.exportedAt).toBe(new Date(NOW).toISOString());
  });

  test("import drops item ids that are not in the shipped content", () => {
    const raw = exportJson(progressFixture(), NOW);
    const result = parseImport(raw, []);
    expect(result).toEqual({
      progress: { ...progressFixture(), items: {} },
    });
  });

  test("invalid files are rejected with a code and change nothing", () => {
    expect(parseImport("plain text", ["sign.3.1"])).toEqual({
      error: "not-json",
    });
    expect(parseImport(JSON.stringify({ app: "other" }), ["sign.3.1"])).toEqual(
      {
        error: "not-app",
      },
    );
    expect(
      parseImport(
        JSON.stringify({ app: "learntodrive", progress: { schemaVersion: 9 } }),
        ["sign.3.1"],
      ),
    ).toEqual({ error: "bad-shape" });
  });

  test("a fresh install starts empty and with no streak", () => {
    const fresh = emptyProgress("2026.11");
    expect(fresh.items).toEqual({});
    expect(fresh.xp).toBe(0);
    expect(fresh.streak.current).toBe(0);
    expect(fresh.streak.lastStudyDate).toBe("");
    saveProgress(fresh);
    expect(loadProgress().progress).toEqual(fresh);
  });
});
