import { describe, it, expect } from "vitest";

describe("CI branch protection verification", () => {
    it("intentionally fails to verify merge protection", () => {
        expect(true).toBe(false);
    });
});
