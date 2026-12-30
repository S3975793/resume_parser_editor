import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
    extractPDFText,
    PDFExtractionError,
} from "@/lib/pdf/extract-text";

async function loadFixture(filename: string): Promise<File> {
    const path = resolve(
        process.cwd(),
        "tests",
        "fixtures",
        filename
    );

    const content = await readFile(path);

    return new File(
        [new Uint8Array(content)],
        filename,
        { type: "application/pdf" }
    );
}

describe("extractPDFText", () => {
    it("extracts readable text from an English CV", async () => {
        const file = await loadFixture("english-cv.pdf");
        const text = await extractPDFText(file);

        expect(text).toContain("Alex Morgan");
        expect(text).toContain("alex@example.com");
        expect(text).toContain("TypeScript");
    });

    it("preserves Vietnamese Unicode characters", async () => {
        const file = await loadFixture("vietnamese-cv.pdf");
        const text = await extractPDFText(file);

        expect(text.normalize("NFC")).toContain(
            "Nguyễn Văn An"
        );

        expect(text.normalize("NFC")).toContain(
            "Đại học Bách khoa"
        );
    });

    it("extracts text from a minimal CV", async () => {
        const file = await loadFixture("minimal-cv.pdf");
        const text = await extractPDFText(file);

        expect(text).toContain("Jamie Taylor");
        expect(text).toContain("jamie@example.com");
    });

    it("preserves section headings on separate lines", async () => {
        const file = await loadFixture("english-cv.pdf");
        const text = await extractPDFText(file);

        const lines = text
            .split(/\r?\n/)
            .map((line) => line.trim());

        expect(lines).toContain("WORK EXPERIENCE");
        expect(lines).toContain("EDUCATION");
        expect(lines).toContain("SKILLS");
    });

    it("rejects an unreadable PDF document", async () => {
        const file = new File(
            ["%PDF-1.7\nInvalid PDF content"],
            "corrupted.pdf",
            { type: "application/pdf" }
        );

        await expect(extractPDFText(file))
            .rejects.toBeInstanceOf(PDFExtractionError);
    });
});
