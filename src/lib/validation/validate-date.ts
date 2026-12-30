const months =
    "Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?";

const monthYearPattern = new RegExp(
    `^(?:${months})\\s+\\d{4}$`,
    "i"
);

export function validateCVDate(
    value: string,
    allowPresent = false
): string | undefined {
    const date = value.trim();

    if (!date) return undefined;

    if (
        allowPresent &&
        /^(present|current|now|hiện tại|nay)$/i.test(date)
    ) {
        return undefined;
    }

    if (/^\d{4}$/.test(date)) {
        return undefined;
    }

    if (/^(0?[1-9]|1[0-2])[/.]\d{4}$/.test(date)) {
        return undefined;
    }

    if (monthYearPattern.test(date)) {
        return undefined;
    }

    return allowPresent
        ? "Use Jan 2025, 01/2025, 2025 or Present."
        : "Use Jan 2025, 01/2025 or 2025.";
}
