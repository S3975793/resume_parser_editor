
import { describe, expect, it } from "vitest";
import { parseCV } from "@/lib/parser/parse-cv";
import { cvSchema, createEmptyCV } from "@/schemas/cv.schema";

const sampleCV = [
    "Nguyễn Văn An",
    "an@example.com",
    "+61 412 345 678",
    "Location: Melbourne, Australia",
    "",
    "PROFESSIONAL SUMMARY",
    "Software engineering student.",
    "",
    "WORK EXPERIENCE",
    "Software Engineer",
    "ABC Technology",
    "Jan 2023 - Present",
    "• Developed REST APIs.",
    "",
    "EDUCATION",
    "RMIT University",
    "Bachelor of Software Engineering",
    "2025 - 2027",
    "",
    "SKILLS",
    "TypeScript, React, Node.js",
    "",
    "PROJECTS",
    "Resume Parser",
    "• Developed a CV parsing application.",
    "Technologies: TypeScript, Next.js",
].join("\n");

describe("parseCV", () => {
    it("parses a complete CV", () => {
        const result = parseCV(sampleCV);

        expect(result.contact.fullName).toBe("Nguyễn Văn An");
        expect(result.contact.email).toBe("an@example.com");

        expect(result.summary).toBe(
            "Software engineering student."
        );

        expect(result.experience).toHaveLength(1);
        expect(result.education).toHaveLength(1);
        expect(result.projects).toHaveLength(1);

        expect(result.skills).toEqual([
            "TypeScript",
            "React",
            "Node.js",
        ]);
    });

    it("returns a valid CV schema", () => {
        const result = parseCV(sampleCV);

        expect(cvSchema.safeParse(result).success).toBe(true);
    });

    it("handles empty input", () => {
        expect(parseCV("")).toEqual(createEmptyCV());
    });

    it("handles missing CV sections", () => {
        const result = parseCV(
            "Nguyễn Văn An\nan@example.com"
        );

        expect(result.contact.fullName).toBe("Nguyễn Văn An");
        expect(result.contact.email).toBe("an@example.com");
        expect(result.summary).toBe("");
        expect(result.experience).toEqual([]);
        expect(result.education).toEqual([]);
        expect(result.skills).toEqual([]);
        expect(result.projects).toEqual([]);
    });

    it("preserves Vietnamese content throughout parsing", () => {
        const input = [
            "Nguyễn Văn An",
            "GIỚI THIỆU",
            "Sinh viên kỹ thuật phần mềm.",
            "KỸ NĂNG",
            "Giao tiếp, Làm việc nhóm",
        ].join("\n");

        const result = parseCV(input);

        expect(result.contact.fullName).toBe("Nguyễn Văn An");

        expect(result.summary).toBe(
            "Sinh viên kỹ thuật phần mềm."
        );

        expect(result.skills).toEqual([
            "Giao tiếp",
            "Làm việc nhóm",
        ]);
    });
});
