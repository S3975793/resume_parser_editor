
import { describe, expect, it } from "vitest";
import { normalizeText } from "@/lib/parser/normalize-text";

describe("normalizeText", () => {
    it("removes unnecessary whitespace", () => {
        const input = "  Software    Engineering   Student  ";

        expect(normalizeText(input)).toBe(
            "Software Engineering Student"
        );
    });

    it("normalizes Windows and Unix line endings", () => {
        const input = "Name\r\nSummary\rSkills\nProjects";

        expect(normalizeText(input)).toBe(
            "Name\nSummary\nSkills\nProjects"
        );
    });

    it("removes empty lines", () => {
        const input = "Summary\n\n\nSkills\n   \nProjects";

        expect(normalizeText(input)).toBe(
            "Summary\nSkills\nProjects"
        );
    });

    it("normalizes different bullet characters", () => {
        const input = "● Java\n▪ Python\n◦ React\n‣ TypeScript";

        expect(normalizeText(input)).toBe(
            "• Java\n• Python\n• React\n• TypeScript"
        );
    });

    it("preserves Vietnamese characters", () => {
        const input = "Nguyễn Văn An\nKỹ sư phần mềm";

        expect(normalizeText(input)).toBe(
            "Nguyễn Văn An\nKỹ sư phần mềm"
        );
    });

    it("normalizes decomposed Unicode characters", () => {
        const input = "Nguyễn Văn An".normalize("NFD");

        expect(normalizeText(input)).toBe("Nguyễn Văn An");
    });

    it("removes invisible characters", () => {
        const input = "\uFEFFNguyễn\u200B Văn\u00A0An";

        expect(normalizeText(input)).toBe("Nguyễn Văn An");
    });

    it("returns an empty string for empty input", () => {
        expect(normalizeText("")).toBe("");
    });

    it("returns an empty string for whitespace-only input", () => {
        expect(normalizeText("   \n\t\n  ")).toBe("");
    });
});
