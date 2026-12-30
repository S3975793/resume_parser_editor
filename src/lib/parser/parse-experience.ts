
import type { Experience } from "@/schemas/cv.schema";
import { extractDateRange, removeDateRange } from "./parse-dates";

function createExperience(): Experience {
    return {
        id: crypto.randomUUID(),
        company: "",
        position: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
    };
}

function isBullet(line: string): boolean {
    return /^[•●▪◦‣*-]\s*/.test(line);
}

function isLocation(line: string): boolean {
    return /^(?:location|address|địa chỉ)\s*:/i.test(line);
}

function appendDescription(
    experience: Experience,
    line: string
): void {
    experience.description = [
        experience.description,
        line,
    ].filter(Boolean).join("\n");
}

function assignHeader(
    experience: Experience,
    lines: string[]
): void {
    const header = lines.filter(Boolean);

    experience.position = header[0] ?? "";
    experience.company = header[1] ?? "";

    for (const line of header.slice(2)) {
        appendDescription(experience, line);
    }
}

export function parseExperience(lines: string[]): Experience[] {
    const experiences: Experience[] = [];

    let current: Experience | null = null;
    let pendingLines: string[] = [];

    for (const rawLine of lines) {
        const line = rawLine.trim();

        if (!line) {
            continue;
        }

        const dates = extractDateRange(line);

        if (dates && !isBullet(line)) {
            // save the previous experience
            if (current) {
                const headerStart = Math.max(
                    0,
                    pendingLines.length - 2
                );

                for (const previousLine of pendingLines.slice(0, headerStart)) {
                    appendDescription(current, previousLine);
                }

                pendingLines = pendingLines.slice(headerStart);
                experiences.push(current);
            }

            // start a new experience
            current = createExperience();

            current.startDate = dates.startDate;
            current.endDate = dates.endDate;

            const remainingText = removeDateRange(line);

            if (remainingText) {
                pendingLines.push(remainingText);
            }

            assignHeader(current, pendingLines);
            pendingLines = [];

            continue;
        }

        if (current && isLocation(line)) {
            current.location = line
                .replace(/^[^:]+:\s*/, "")
                .trim();

            continue;
        }

        if (current && isBullet(line)) {
            for (const pendingLine of pendingLines) {
                appendDescription(current, pendingLine);
            }

            pendingLines = [];

            appendDescription(current, line);
            continue;
        }

        pendingLines.push(line);
    }

    // save the final experience
    if (current) {
        for (const line of pendingLines) {
            appendDescription(current, line);
        }

        experiences.push(current);
    } else if (pendingLines.length > 0) {
        // preserve content when no date range is recognised
        const experience = createExperience();

        assignHeader(experience, pendingLines);
        experiences.push(experience);
    }

    return experiences;
}
