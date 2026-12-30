
import { describe, expect, it } from "vitest";
import { parseEducation } from "@/lib/parser/parse-education";

describe("parseEducation", () => {
    it("extracts an education entry", () => {
        const result = parseEducation([
            "RMIT University",
            "Bachelor of Software Engineering",
            "2025 - 2027",
        ]);

        expect(result).toHaveLength(1);

        expect(result[0]).toMatchObject({
            institution: "RMIT University",
            startDate: "2025",
            endDate: "2027",
        });

        expect(result[0].degree).toContain("Bachelor");
    });

    it("assigns an identifier to each education entry", () => {
        const result = parseEducation([
            "RMIT University",
            "Bachelor of Software Engineering",
            "2025 - 2027",
        ]);

        expect(result).toHaveLength(1);
        expect(result[0].id).toBeTruthy();
    });

    it("preserves Vietnamese institution names", () => {
        const result = parseEducation([
            "Đại học Bách khoa",
            "Cử nhân Công nghệ thông tin",
            "2020 - 2024",
        ]);

        expect(result).toHaveLength(1);
        expect(result[0].institution).toBe(
            "Đại học Bách khoa"
        );
    });

    it("returns an empty array for empty input", () => {
        expect(parseEducation([])).toEqual([]);
    });
});
