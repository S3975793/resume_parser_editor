
import { extractText } from "unpdf";

export class PDFExtractionError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "PDFExtractionError";
    }
}

export async function extractPDFText(file: File): Promise<string> {
    let text: string;

    try {
        // convert the uploaded file into binary data
        const buffer = await file.arrayBuffer();
        const data = new Uint8Array(buffer);

        // extract text from all PDF pages
        const result = await extractText(data, {
            mergePages: true,
        });

        text = result.text.trim();
    } catch {
        throw new PDFExtractionError(
            "Unable to read the PDF. It may be damaged or password-protected."
        );
    }

    // detect PDFs without extractable text
    if (!text) {
        throw new PDFExtractionError(
            "No readable text was found. Please upload a text-based PDF instead of a scanned document."
        );
    }

    return text;
}
