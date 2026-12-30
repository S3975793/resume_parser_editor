
export function normalizeText(text: string): string {
    return text
        // preserve consistent Unicode characters
        .normalize("NFC")

        // standardise line endings
        .replace(/\r\n?/g, "\n")

        // replace non-breaking spaces
        .replace(/\u00A0/g, " ")

        // remove invisible formatting characters
        .replace(/[\u200B\uFEFF]/g, "")

        // standardise common bullet characters
        .replace(/[•●▪◦‣]/g, "•")

        // clean individual lines
        .split("\n")
        .map((line) => line.replace(/[ \t]+/g, " ").trim())

        // Remove unnecessary blank lines
        .filter((line) => line.length > 0)

        // Reconstruct the cleaned text
        .join("\n");
}
