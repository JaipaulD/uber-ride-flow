import { describe, expect, it } from "vitest";
import { splitFare } from "./data";

describe("splitFare", () => {
  it("splits a CA$45.12 UberX three ways at CA$15.04 each", () => {
    expect(splitFare(45.12, ["waiting", "waiting"]).share).toBe(15.04);
  });

  it("organizer could pay up to CA$30.08 when one of two friends has accepted", () => {
    expect(splitFare(45.12, ["accepted", "waiting"]).maxCharge).toBe(30.08);
  });

  it("organizer pays only their share once everyone accepts", () => {
    expect(splitFare(45.12, ["accepted", "accepted"]).maxCharge).toBe(15.04);
  });

  it("organizer covers a declined friend's share", () => {
    expect(splitFare(45.12, ["accepted", "declined"]).maxCharge).toBe(30.08);
  });

  it("organizer pays the full fare with no co-payers", () => {
    expect(splitFare(45.12, []).maxCharge).toBe(45.12);
  });
});
