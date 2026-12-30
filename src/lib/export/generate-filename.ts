export function generatePDFFilename(fullName: string): string {
    const safeName = fullName
        .normalize("NFC")
        .trim()
        .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
        .replace(/\s+/g, "_")
        .replace(/^[._]+|[._]+$/g, "")
        .slice(0, 100);

    return `${safeName || "Resume"}_CV.pdf`;
}
