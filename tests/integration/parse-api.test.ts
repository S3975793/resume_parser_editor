import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { POST } from "@/app/api/parse/route";
import { validatePDF } from "@/lib/pdf/validate-pdf";
import { extractPDFText } from "@/lib/pdf/extract-text";
import { cvSchema } from "@/schemas/cv.schema";

function createRequest(
    body: unknown,
    contentType = "application/json"
): Request {
    return new Request("http://localhost/api/parse", {
        method: "POST",
        headers: {
            "Content-Type": contentType,
        },
        body: JSON.stringify(body),
    });
}

describe("POST /api/parse", () => {
    it("parses valid CV text successfully", async () => {
        const request = createRequest({
            text: "Alex Morgan\nalex@example.com\nSKILLS\nTypeScript, React, Git",
        });

        const response = await POST(request);
        const body = await response.json();

        expect(response.status).toBe(200);
        expect(body.success).toBe(true);
        expect(body.data.contact.fullName).toBe("Alex Morgan");
        expect(body.data.contact.email).toBe("alex@example.com");
        expect(body.data.skills).toEqual([
            "TypeScript",
            "React",
            "Git",
        ]);
        expect(cvSchema.safeParse(body.data).success).toBe(true);
    });

    it("processes an actual Vietnamese PDF through the API", async () => {
        const content = await readFile(
            resolve(
                process.cwd(),
                "tests",
                "fixtures",
                "vietnamese-cv.pdf"
            )
        );

        const file = new File(
            [new Uint8Array(content)],
            "vietnamese-cv.pdf",
            { type: "application/pdf" }
        );

        await validatePDF(file);
        const text = await extractPDFText(file);

        const response = await POST(createRequest({ text }));
        const body = await response.json();

        expect(response.status).toBe(200);
        expect(body.success).toBe(true);
        expect(body.data.contact.fullName).toBe("Nguyễn Văn An");
        expect(body.data.contact.email).toBe("an@example.com");
        expect(body.data.experience).toHaveLength(1);
        expect(body.data.education).toHaveLength(1);
        expect(body.data.projects).toHaveLength(1);
        expect(cvSchema.safeParse(body.data).success).toBe(true);
    });

    it("rejects empty CV text", async () => {
        const response = await POST(createRequest({ text: "" }));
        const body = await response.json();

        expect(response.status).toBe(400);
        expect(body.success).toBe(false);
    });

    it("rejects whitespace-only CV text", async () => {
        const response = await POST(createRequest({ text: "   " }));

        expect(response.status).toBe(400);
    });

    it("rejects a missing text field", async () => {
        const response = await POST(createRequest({}));

        expect(response.status).toBe(400);
    });

    it("rejects non-string CV text", async () => {
        const response = await POST(createRequest({ text: 123 }));

        expect(response.status).toBe(400);
    });

    it("rejects malformed JSON", async () => {
        const request = new Request("http://localhost/api/parse", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: "{invalid-json",
        });

        const response = await POST(request);

        expect(response.status).toBe(400);
    });

    it("rejects text exceeding the maximum length", async () => {
        const response = await POST(
            createRequest({ text: "a".repeat(200001) })
        );

        const body = await response.json();

        expect(response.status).toBe(413);
        expect(body.success).toBe(false);
    });

    it("rejects unsupported content types", async () => {
        const response = await POST(
            createRequest({ text: "Example CV" }, "text/plain")
        );

        expect(response.status).toBe(415);
    });
});
