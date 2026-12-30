import { describe, expect, it } from "vitest";
import { validateCVDate } from "@/lib/validation/validate-date";

describe("validateCVDate", () => {
    describe("valid date formats", () => {
        it.each([
            "2025",
            "Jan 2025",
            "January 2025",
            "Sept 2025",
            "September 2025",
            "01/2025",
            "12/2025",
            "1/2025",
            "06.2025",
            "jan 2025",
            "  Jan 2025  ",
        ])("accepts %s", (value) => {
            expect(validateCVDate(value)).toBeUndefined();
        });
    });

    describe("invalid date formats", () => {
        it.each([
            "13/2025",
            "00/2025",
            "January",
            "202",
            "20255",
            "Invalid date",
            "2025-01-15",
            "32/2025",
        ])("rejects %s", (value) => {
            expect(validateCVDate(value)).toBeDefined();
        });
    });

    describe("ongoing dates", () => {
        it.each([
            "Present",
            "Current",
            "Now",
            "Hiện tại",
            "Nay",
            "present",
        ])("accepts %s as an end date", (value) => {
            expect(validateCVDate(value, true)).toBeUndefined();
        });

        it.each([
            "Present",
            "Current",
            "Now",
            "Hiện tại",
            "Nay",
        ])("rejects %s as a start date", (value) => {
            expect(validateCVDate(value, false)).toBeDefined();
        });
    });

    describe("optional dates", () => {
        it("accepts an empty date", () => {
            expect(validateCVDate("")).toBeUndefined();
        });

        it("accepts whitespace-only input", () => {
            expect(validateCVDate("   ")).toBeUndefined();
        });
    });

    describe("validation messages", () => {
        it("provides guidance for invalid start dates", () => {
            expect(validateCVDate("invalid", false)).toBe(
                "Use Jan 2025, 01/2025 or 2025."
            );
        });

        it("provides guidance for invalid end dates", () => {
            expect(validateCVDate("invalid", true)).toBe(
                "Use Jan 2025, 01/2025, 2025 or Present."
            );
        });
    });
});
