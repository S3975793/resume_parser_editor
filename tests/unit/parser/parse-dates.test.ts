
import { describe, expect, it } from "vitest";
import {
    extractDateRange,
    removeDateRange,
} from "@/lib/parser/parse-dates";

describe("extractDateRange", () => {
    it("extracts a month and year date range", () => {
        expect(extractDateRange("Jan 2023 - Dec 2025"))
            .toMatchObject({
                startDate: "Jan 2023",
                endDate: "Dec 2025",
            });
    });

    it("supports ongoing employment", () => {
        expect(extractDateRange("Jan 2025 - Present"))
            .toMatchObject({
                startDate: "Jan 2025",
                endDate: "Present",
            });
    });

    it("supports year-only date ranges", () => {
        expect(extractDateRange("2020 - 2024"))
            .toMatchObject({
                startDate: "2020",
                endDate: "2024",
            });
    });

    it("supports en dash separators", () => {
        expect(extractDateRange("2020 – 2024"))
            .toMatchObject({
                startDate: "2020",
                endDate: "2024",
            });
    });

    it("rejects text without a date range", () => {
        expect(extractDateRange("Software Engineer")).toBeNull();
    });

    it("handles empty input", () => {
        expect(extractDateRange("")).toBeNull();
    });
});

describe("removeDateRange", () => {
    it("removes dates while preserving other information", () => {
        expect(
            removeDateRange("Software Engineer | 2023 - 2025")
        ).toBe("Software Engineer");
    });

    it("preserves text without a date range", () => {
        expect(
            removeDateRange("Software Engineer")
        ).toBe("Software Engineer");
    });
});
