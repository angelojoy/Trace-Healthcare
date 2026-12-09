import { describe, expect, it } from "vitest";
import { followUpIcs } from "./ics";
import { spotsOf, severityWord, type Entry } from "./entries";

describe("spotsOf", () => {
  it("falls back to the single area for older logs", () => {
    const e = { id: "1", area: "Chest", severity: 4 } as Entry;
    expect(spotsOf(e)).toEqual([{ area: "Chest", severity: 4 }]);
  });
  it("uses spots when present", () => {
    const e = { id: "1", area: "Chest", severity: 4, spots: [{ area: "Knee", severity: 6 }, { area: "Hand", severity: 2 }] } as Entry;
    expect(spotsOf(e)).toHaveLength(2);
  });
});

describe("severityWord", () => {
  it("bands 1-3, 4-7, 8-10", () => {
    expect([severityWord(3), severityWord(4), severityWord(7), severityWord(8)]).toEqual(["mild", "moderate", "moderate", "severe"]);
  });
});

describe("followUpIcs", () => {
  it("is an all-day event with no symptom details", async () => {
    const text = await followUpIcs("abc", "2026-12-30").text();
    expect(text).toContain("DTSTART;VALUE=DATE:20261230");
    expect(text).toContain("UID:abc@trace");
    expect(text).not.toMatch(/chest|pain|severity/i);
  });
});
