import { describe, expect, it } from "vitest";

import {
    generatePDFFilename,
} from "@/lib/export/generate-filename";

describe("generatePDFFilename", () => {
    it("generates a filename from an English name", () => {
        expect(
            generatePDFFilename("Alex Smith")
        ).toBe("Alex_Smith_CV.pdf");
    });

    it("preserves Vietnamese characters", () => {
        expect(
            generatePDFFilename("Nguyễn Hoàng Minh")
        ).toBe("Nguyễn_Hoàng_Minh_CV.pdf");
    });

    it("normalizes decomposed Unicode characters", () => {
        const name = "Nguyễn Hoàng Minh".normalize("NFD");

        expect(
            generatePDFFilename(name)
        ).toBe("Nguyễn_Hoàng_Minh_CV.pdf");
    });

    it("removes leading and trailing whitespace", () => {
        expect(
            generatePDFFilename("  Alex Smith  ")
        ).toBe("Alex_Smith_CV.pdf");
    });

    it("replaces repeated whitespace with one underscore", () => {
        expect(
            generatePDFFilename("Alex   Smith")
        ).toBe("Alex_Smith_CV.pdf");
    });

    it("removes invalid filename characters", () => {
        expect(
            generatePDFFilename('Alex<>:"/\\|?* Smith')
        ).toBe("Alex_Smith_CV.pdf");
    });

    it("removes control characters", () => {
        expect(
            generatePDFFilename("Alex\u0000 Smith")
        ).toBe("Alex_Smith_CV.pdf");
    });

    it("removes leading and trailing dots and underscores", () => {
        expect(
            generatePDFFilename(".._Alex Smith_..")
        ).toBe("Alex_Smith_CV.pdf");
    });

    it("uses a fallback when the name is empty", () => {
        expect(
            generatePDFFilename("")
        ).toBe("Resume_CV.pdf");
    });

    it("uses a fallback for whitespace-only names", () => {
        expect(
            generatePDFFilename("   ")
        ).toBe("Resume_CV.pdf");
    });

    it("uses a fallback when all characters are invalid", () => {
        expect(
            generatePDFFilename('<>:"/\\|?*')
        ).toBe("Resume_CV.pdf");
    });

    it("limits excessively long filenames", () => {
        const longName = "A".repeat(200);

        expect(
            generatePDFFilename(longName)
        ).toBe(`${"A".repeat(100)}_CV.pdf`);
    });
});
