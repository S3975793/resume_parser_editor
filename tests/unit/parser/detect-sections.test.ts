
import { describe, expect, it } from "vitest";
import { detectSections } from "@/lib/parser/detect-sections";

describe("detectSections", () => {
    it("assigns text before the first heading to contact", () => {
        const result = detectSections(
            "Nguyễn Văn An\nan@example.com\nSUMMARY\nSoftware developer"
        );

        expect(result.contact).toEqual([
            "Nguyễn Văn An",
            "an@example.com",
        ]);
        expect(result.summary).toEqual(["Software developer"]);
    });

    it("detects all supported CV sections", () => {
        const input = [
            "Nguyễn Văn An",
            "SUMMARY",
            "Software engineering student",
            "WORK EXPERIENCE",
            "Software Developer",
            "EDUCATION",
            "RMIT University",
            "SKILLS",
            "TypeScript",
            "PROJECTS",
            "Resume Parser",
        ].join("\n");

        expect(detectSections(input)).toEqual({
            contact: ["Nguyễn Văn An"],
            summary: ["Software engineering student"],
            experience: ["Software Developer"],
            education: ["RMIT University"],
            skills: ["TypeScript"],
            projects: ["Resume Parser"],
        });
    });

    it("recognizes headings regardless of capitalization", () => {
        expect(
            detectSections("sKiLlS\nJava\nPython").skills
        ).toEqual(["Java", "Python"]);
    });

    it("recognizes headings with trailing colons", () => {
        expect(
            detectSections("Education:\nRMIT University").education
        ).toEqual(["RMIT University"]);
    });

    it("recognizes Vietnamese section headings", () => {
        const input = [
            "Nguyễn Văn An",
            "Kinh nghiệm làm việc",
            "Kỹ sư phần mềm",
            "Học vấn",
            "Đại học Bách khoa",
            "Kỹ năng",
            "JavaScript",
            "Dự án",
            "Ứng dụng quản lý",
        ].join("\n");

        const result = detectSections(input);

        expect(result.experience).toEqual(["Kỹ sư phần mềm"]);
        expect(result.education).toEqual(["Đại học Bách khoa"]);
        expect(result.skills).toEqual(["JavaScript"]);
        expect(result.projects).toEqual(["Ứng dụng quản lý"]);
    });

    it("preserves content across repeated section headings", () => {
        const result = detectSections(
            "SKILLS\nJava\nEDUCATION\nRMIT University\nSKILLS\nPython"
        );

        expect(result.skills).toEqual(["Java", "Python"]);
    });

    it("does not treat sentences containing keywords as headings", () => {
        const result = detectSections(
            "SUMMARY\nMy skills include Java and Python."
        );

        expect(result.summary).toEqual([
            "My skills include Java and Python.",
        ]);
        expect(result.skills).toEqual([]);
    });

    it("returns empty sections for empty input", () => {
        expect(detectSections("")).toEqual({
            contact: [],
            summary: [],
            experience: [],
            education: [],
            skills: [],
            projects: [],
        });
    });
});
