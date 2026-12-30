
export interface DateRange {
    startDate: string;
    endDate: string;
}

const MONTH_PATTERN =
    "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";

const DATE_PATTERN =
    `(?:${MONTH_PATTERN}\\s+\\d{4}|\\d{1,2}[/.]\\d{4}|\\d{4})`;

const DATE_RANGE_PATTERN = new RegExp(
    `(${DATE_PATTERN})\\s*(?:[-–—]|\\bto\\b|đến)\\s*(${DATE_PATTERN}|Present|Current|Now|Hiện tại|Nay)`,
    "i"
);

export function extractDateRange(text: string): DateRange | null {
    const match = text.match(DATE_RANGE_PATTERN);

    if (!match) {
        return null;
    }

    return {
        startDate: match[1].trim(),
        endDate: match[2].trim(),
    };
}

export function removeDateRange(text: string): string {
    return text
        .replace(DATE_RANGE_PATTERN, "")
        .replace(/^[\s,|–—-]+|[\s,|–—-]+$/g, "")
        .trim();
}
