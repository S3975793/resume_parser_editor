
import { describe, expect, it } from "vitest";
import { parseProjects } from "@/lib/parser/parse-projects";

describe("parseProjects", () => {
    it("extracts project names and descriptions", () => {
        const result = parseProjects([
            "Resume Parser",
            "• Developed a CV parsing application.",
            "Technologies: TypeScript, Next.js",
        ]);

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Resume Parser");

        expect(result[0].description).toContain(
            "Developed a CV parsing application."
        );
    });

    it("extracts project technologies", () => {
        const result = parseProjects([
            "Resume Parser",
            "Technologies: TypeScript, Next.js, React",
        ]);

        expect(result).toHaveLength(1);

        expect(result[0].technologies).toEqual([
            "TypeScript",
            "Next.js",
            "React",
        ]);
    });

    it("extracts a project repository link", () => {
        const result = parseProjects([
            "Resume Parser",
            "https://github.com/example/resume-parser",
        ]);

        expect(result).toHaveLength(1);

        expect(result[0].link).toBe(
            "https://github.com/example/resume-parser"
        );
    });

    it("assigns an identifier to each project", () => {
        const result = parseProjects([
            "Resume Parser",
            "• Developed a web application.",
        ]);

        expect(result).toHaveLength(1);
        expect(result[0].id).toBeTruthy();
    });

    it("returns an empty array for empty input", () => {
        expect(parseProjects([])).toEqual([]);
    });
});
