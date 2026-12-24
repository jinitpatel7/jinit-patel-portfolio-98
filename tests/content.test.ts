import { describe, expect, it } from "vitest";
import { teams, work } from "@/data/experience";
import { photos } from "@/data/gallery";
import { projects } from "@/data/projects";

describe("content", () => {
  it("gives every project a unique, URL-safe id", () => {
    const ids = projects.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/));
  });

  it("links roles only to projects that exist", () => {
    const ids = new Set(projects.map(({ id }) => id));
    [...work, ...teams].forEach(({ projectId }) => projectId && expect(ids).toContain(projectId));
  });

  it("keeps all 45 photos, each with a caption and description", () => {
    expect(new Set(photos.map(({ id }) => id)).size).toBe(45);
    photos.forEach(({ caption, alt }) => {
      expect(caption).not.toBe("");
      expect(alt.length).toBeGreaterThan(15);
    });
  });
});
