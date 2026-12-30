
import type { Contact } from "@/schemas/cv.schema";

const EMAIL_PATTERN =
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

const PHONE_PATTERN =
    /(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]?\d{3,4}[\s.-]?\d{3,4}/;

const LINKEDIN_PATTERN =
    /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[\w%-]+\/?/i;

const WEBSITE_PATTERN =
    /(?:https?:\/\/|www\.)[^\s<>,;|]+/gi;

function extractName(lines: string[]): string {
    for (const line of lines) {
        const candidate = line
            .replace(/^(?:full name|name|họ và tên|họ tên)\s*:\s*/i, "")
            .trim();

        // Ignore contact details and URLs
        if (/[@\d/:|]/.test(candidate)) {
            continue;
        }

        const words = candidate.split(/\s+/);

        // A plausible name contains between 2 and 6 words
        if (words.length < 2 || words.length > 6) {
            continue;
        }

        // Support Unicode letters, including Vietnamese names
        if (/^[\p{L}\p{M}\s.'’-]+$/u.test(candidate)) {
            return candidate;
        }
    }

    return "";
}

export function parseContact(lines: string[]): Contact {
    const text = lines.join("\n");

    const email = text.match(EMAIL_PATTERN)?.[0] ?? "";

    const linkedIn = text.match(LINKEDIN_PATTERN)?.[0] ?? "";

    // Remove email addresses and URLs before searching for a phone
    const phoneText = text
        .replace(new RegExp(EMAIL_PATTERN.source, "gi"), "")
        .replace(new RegExp(LINKEDIN_PATTERN.source, "gi"), "")
        .replace(WEBSITE_PATTERN, "");

    const phone = phoneText.match(PHONE_PATTERN)?.[0] ?? "";

    const urls = text.match(WEBSITE_PATTERN) ?? [];

    const website =
        urls.find((url) => !/linkedin\.com/i.test(url)) ?? "";

    const locationLine = lines.find((line) =>
        /^(?:location|address|địa chỉ|nơi ở)\s*:/i.test(line)
    );

    const location = locationLine
        ? locationLine.replace(/^[^:]+:\s*/, "").trim()
        : "";

    return {
        fullName: extractName(lines),
        email,
        phone: phone.trim(),
        location,
        linkedIn,
        website,
    };
}
