
import { describe, expect, it } from "vitest";
import { parseExperience } from "@/lib/parser/parse-experience";

describe("parseExperience", () => {
    it("extracts a work experience entry", () => {
        const result = parseExperience([
            "Software Engineer",
            "ABC Technology",
            "Jan 2023 - Present",
            "• Developed REST APIs.",
            "• Maintained web applications.",
        ]);

        expect(result).toHaveLength(1);

        expect(result[0]).toMatchObject({
            position: "Software Engineer",
            company: "ABC Technology",
            startDate: "Jan 2023",
            endDate: "Present",
        });

        expect(result[0].description).toContain(
            "Developed REST APIs."
        );

        expect(result[0].description).toContain(
            "Maintained web applications."
        );
    });

    it("assigns an identifier to each experience", () => {
        const result = parseExperience([
            "Software Engineer",
            "ABC Technology",
            "2023 - 2025",
        ]);

        expect(result).toHaveLength(1);
        expect(result[0].id).toBeTruthy();
    });

    it("preserves Vietnamese experience descriptions", () => {
        const result = parseExperience([
            "Kỹ sư phần mềm",
            "ABC Technology",
            "2023 - 2025",
            "• Phát triển ứng dụng web.",
        ]);

        expect(result).toHaveLength(1);
        expect(result[0].description).toContain(
            "Phát triển ứng dụng web."
        );
    });

    it("returns an empty array for empty input", () => {
        expect(parseExperience([])).toEqual([]);
    });
});
