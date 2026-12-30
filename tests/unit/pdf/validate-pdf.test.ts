
import { describe, expect, it } from "vitest";
import {
    validatePDF,
    PDFValidationError,
    MAX_FILE_SIZE,
} from "@/lib/pdf/validate-pdf";

describe("validatePDF", () => {
    it("accepts a PDF with a valid file signature", async () => {
        const file = new File(
            ["%PDF-1.7\nSample PDF content"],
            "resume.pdf",
            { type: "application/pdf" }
        );

        await expect(validatePDF(file))
            .resolves.toBeUndefined();
    });

    it("rejects an empty PDF file", async () => {
        const file = new File(
            [],
            "resume.pdf",
            { type: "application/pdf" }
        );

        await expect(validatePDF(file))
            .rejects.toBeInstanceOf(PDFValidationError);
    });

    it("rejects a file larger than 5 MB", async () => {
        const content = new Uint8Array(MAX_FILE_SIZE + 1);

        content.set(
            new TextEncoder().encode("%PDF-1.7")
        );

        const file = new File(
            [content],
            "large-resume.pdf",
            { type: "application/pdf" }
        );

        await expect(validatePDF(file))
            .rejects.toBeInstanceOf(PDFValidationError);
    });

    it("accepts a file exactly at the size limit", async () => {
        const content = new Uint8Array(MAX_FILE_SIZE);

        content.set(
            new TextEncoder().encode("%PDF-1.7")
        );

        const file = new File(
            [content],
            "resume.pdf",
            { type: "application/pdf" }
        );

        await expect(validatePDF(file))
            .resolves.toBeUndefined();
    });

    it("rejects an unsupported file extension", async () => {
        const file = new File(
            ["Sample resume"],
            "resume.txt",
            { type: "text/plain" }
        );

        await expect(validatePDF(file))
            .rejects.toBeInstanceOf(PDFValidationError);
    });

    it("rejects an invalid MIME type", async () => {
        const file = new File(
            ["%PDF-1.7"],
            "resume.pdf",
            { type: "image/png" }
        );

        await expect(validatePDF(file))
            .rejects.toBeInstanceOf(PDFValidationError);
    });

    it("rejects a fake PDF with an invalid signature", async () => {
        const file = new File(
            ["This is not a PDF document"],
            "fake.pdf",
            { type: "application/pdf" }
        );

        await expect(validatePDF(file))
            .rejects.toBeInstanceOf(PDFValidationError);
    });

    it("accepts a PDF when the MIME type is unavailable", async () => {
        const file = new File(
            ["%PDF-1.7\nSample content"],
            "resume.pdf",
            { type: "" }
        );

        await expect(validatePDF(file))
            .resolves.toBeUndefined();
    });
});
