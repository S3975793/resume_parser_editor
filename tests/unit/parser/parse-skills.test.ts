
import { describe, expect, it } from "vitest";
import { parseSkills } from "@/lib/parser/parse-skills";

describe("parseSkills", () => {
    it("extracts comma-separated skills", () => {
        expect(
            parseSkills(["JavaScript, TypeScript, React"])
        ).toEqual(["JavaScript", "TypeScript", "React"]);
    });

    it("supports different skill separators", () => {
        expect(
            parseSkills(["Java; Python | React • Node.js"])
        ).toEqual(["Java", "Python", "React", "Node.js"]);
    });

    it("removes leading bullet characters", () => {
        expect(
            parseSkills(["• Java", "● Python", "- React"])
        ).toEqual(["Java", "Python", "React"]);
    });

    it("removes recognized category labels", () => {
        expect(
            parseSkills([
                "Languages: Java, Python",
                "Frameworks: React, Next.js",
                "Tools: Git, Docker",
            ])
        ).toEqual([
            "Java",
            "Python",
            "React",
            "Next.js",
            "Git",
            "Docker",
        ]);
    });

    it("removes duplicates regardless of capitalization", () => {
        expect(
            parseSkills(["React, react, REACT, TypeScript"])
        ).toEqual(["React", "TypeScript"]);
    });

    it("preserves special characters in technology names", () => {
        expect(
            parseSkills(["C++, C#, Node.js, CI/CD"])
        ).toEqual(["C++", "C#", "Node.js", "CI/CD"]);
    });

    it("preserves multi-word skills", () => {
        expect(
            parseSkills([
                "Machine Learning, IntelliJ IDEA, Software Testing",
            ])
        ).toEqual([
            "Machine Learning",
            "IntelliJ IDEA",
            "Software Testing",
        ]);
    });

    it("supports Vietnamese skill categories", () => {
        expect(
            parseSkills([
                "Ngôn ngữ lập trình: Java, Python",
                "Kỹ năng mềm: Giao tiếp, Làm việc nhóm",
            ])
        ).toEqual([
            "Java",
            "Python",
            "Giao tiếp",
            "Làm việc nhóm",
        ]);
    });

    it("ignores empty skill values", () => {
        expect(
            parseSkills(["Java, , Python", "", "   "])
        ).toEqual(["Java", "Python"]);
    });

    it("returns an empty array for empty input", () => {
        expect(parseSkills([])).toEqual([]);
    });
});
