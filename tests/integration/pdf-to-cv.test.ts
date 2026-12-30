import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validatePDF } from "@/lib/pdf/validate-pdf";
import { extractPDFText } from "@/lib/pdf/extract-text";
import { parseCV } from "@/lib/parser/parse-cv";
import { cvSchema } from "@/schemas/cv.schema";

async function parseFixture(filename: string) {
    const path = resolve(
        process.cwd(),
        "tests",
        "fixtures",
        filename
    );

    const content = await readFile(path);

    const file = new File(
        [new Uint8Array(content)],
        filename,
        { type: "application/pdf" }
    );

    await validatePDF(file);

    const text = await extractPDFText(file);

    return parseCV(text);
}

describe("PDF-to-CV pipeline", () => {
    it("parses all sections from an English CV", async () => {
        const cv = await parseFixture("english-cv.pdf");

        expect(cv.contact.fullName).toBe("Alex Morgan");
        expect(cv.contact.email).toBe("alex@example.com");

        expect(cv.summary).toContain(
            "Software engineering student"
        );

        expect(cv.experience).toHaveLength(1);
        expect(cv.experience[0].position).toBe(
            "Software Developer Intern"
        );
        expect(cv.experience[0].company).toBe(
            "Example Technology"
        );
        expect(cv.experience[0].endDate).toBe("Present");

        expect(cv.education).toHaveLength(1);
        expect(cv.education[0].institution).toBe(
            "Example University"
        );

        expect(cv.skills).toEqual([
            "TypeScript",
            "React",
            "Node.js",
            "Git",
        ]);

        expect(cv.projects).toHaveLength(1);
        expect(cv.projects[0].name).toBe(
            "Task Management Application"
        );

        expect(cvSchema.safeParse(cv).success).toBe(true);
    });

    it("parses Vietnamese CV content correctly", async () => {
        const cv = await parseFixture("vietnamese-cv.pdf");

        expect(cv.contact.fullName).toBe("Nguyễn Văn An");
        expect(cv.contact.email).toBe("an@example.com");

        expect(cv.contact.location).toBe(
            "Thành phố Hồ Chí Minh"
        );

        expect(cv.summary).toContain(
            "Sinh viên kỹ thuật phần mềm"
        );

        expect(cv.experience).toHaveLength(1);
        expect(cv.experience[0].position).toBe(
            "Kỹ sư phần mềm"
        );

        expect(cv.education).toHaveLength(1);
        expect(cv.education[0].institution).toBe(
            "Đại học Bách khoa"
        );

        expect(cv.skills).toEqual([
            "Java",
            "Python",
            "Giao tiếp",
            "Làm việc nhóm",
        ]);

        expect(cv.projects).toHaveLength(1);
        expect(cv.projects[0].name).toBe(
            "Ứng dụng quản lý công việc"
        );

        expect(cvSchema.safeParse(cv).success).toBe(true);
    });

    it("handles missing sections without inventing data", async () => {
        const cv = await parseFixture("minimal-cv.pdf");

        expect(cv.contact.fullName).toBe("Jamie Taylor");
        expect(cv.contact.email).toBe("jamie@example.com");
        expect(cv.contact.phone).toBe("");
        expect(cv.contact.location).toBe("");

        expect(cv.summary).toContain(
            "Motivated software engineering student"
        );

        expect(cv.experience).toEqual([]);
        expect(cv.projects).toEqual([]);

        expect(cv.education).toHaveLength(1);

        expect(cv.skills).toEqual([
            "Python",
            "Java",
            "Git",
        ]);

        expect(cvSchema.safeParse(cv).success).toBe(true);
    });
});
