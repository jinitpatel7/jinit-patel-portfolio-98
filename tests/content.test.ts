import { describe, expect, it } from "vitest";
import { roles, statusOf } from "@/data/experience";
import { filters, personal, photos } from "@/data/gallery";
import { projects } from "@/data/projects";
import { replay } from "@/data/replay";

describe("content", () => {
  it("gives every project a unique, URL-safe id", () => {
    const ids = projects.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/));
  });

  it("links roles and the replay only to projects that exist", () => {
    const ids = new Set(projects.map(({ id }) => id));
    expect(ids).toContain(replay.projectId);
    roles.forEach(({ projectId }) => projectId && expect(ids).toContain(projectId));
  });

  it("keeps all 45 personal photos, each with a caption and description", () => {
    expect(personal).toHaveLength(45);
    expect(new Set(photos.map(({ id }) => id)).size).toBe(photos.length);
    photos.forEach(({ caption, alt }) => {
      expect(caption).not.toBe("");
      expect(alt.length).toBeGreaterThan(15);
    });
  });

  it("has at least one photo behind every gallery filter", () => {
    Object.keys(filters).forEach((name) => expect(photos.some(({ filter }) => filter === name), name).toBe(true));
  });

  it("lists roles newest first and works out their status", () => {
    expect(roles.map(({ id }) => id)).toEqual(["honda", "vertiv", "sigma-gamma-tau", "buckeye-vertical", "osu-arc", "bsli"]);
    const now = Date.UTC(2026, 7, 15);
    expect(statusOf("May 2026 – August 2026", now)).toBe("Current");
    expect(statusOf("December 2024 – Present", now)).toBe("Current");
    expect(statusOf("May 2025 – September 2025", now)).toBe("Past");
    expect(statusOf("June 2027 – Present", now)).toBe("Upcoming");
  });
});
