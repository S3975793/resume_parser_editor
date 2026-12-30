
export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export class PDFValidationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "PDFValidationError";
    }
}

export async function validatePDF(file: File): Promise<void> {
    // check whether the file is empty
    if (file.size === 0) {
        throw new PDFValidationError(
            "The uploaded file is empty."
        );
    }

    // check the maximum file size
    if (file.size > MAX_FILE_SIZE) {
        throw new PDFValidationError(
            "The PDF exceeds the maximum file size of 5 MB."
        );
    }

    // check the file extension and MIME type
    const hasPDFExtension = file.name.toLowerCase().endsWith(".pdf");

    const hasValidMimeType =
        file.type === "application/pdf" || file.type === "";

    if (!hasPDFExtension || !hasValidMimeType) {
        throw new PDFValidationError(
            "Invalid file type. Please upload a PDF document."
        );
    }

    // verify the PDF file signature
    const header = await file.slice(0, 5).arrayBuffer();

    const signature = new TextDecoder().decode(header);

    if (signature !== "%PDF-") {
        throw new PDFValidationError(
            "The uploaded file is not a valid PDF document."
        );
    }
}
