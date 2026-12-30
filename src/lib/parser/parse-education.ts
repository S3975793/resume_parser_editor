
import type { Education } from "@/schemas/cv.schema";
import { extractDateRange, removeDateRange } from "./parse-dates";

const INSTITUTION_PATTERN =
    /\b(?:university|college|institute|school|academy|polytechnic)\b|đại học|cao đẳng|học viện/i;

const DEGREE_PATTERN =
    /\b(?:bachelor|master|doctorate|diploma|certificate|phd|bsc|msc|beng|meng|associate)\b|cử nhân|kỹ sư|thạc sĩ|tiến sĩ/i;

function createEducation(): Education {
    return {
        id: crypto.randomUUID(),
        institution: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
    };
}

function appendDescription(
    education: Education,
    line: string
): void {
    education.description = [
        education.description,
        line,
    ].filter(Boolean).join("\n");
}

function extractFieldOfStudy(degree: string): string {
    const match = degree.match(
        /^(?:bachelor|master|doctor)\s+(?:of|in)\s+(.+)$/i
    );

    return match?.[1]?.trim() ?? "";
}

export function parseEducation(lines: string[]): Education[] {
    const educationEntries: Education[] = [];

    let current = createEducation();

    function hasContent(entry: Education): boolean {
        return Boolean(
            entry.institution ||
            entry.degree ||
            entry.fieldOfStudy ||
            entry.startDate ||
            entry.endDate ||
            entry.description
        );
    }

    function saveCurrent(): void {
        if (hasContent(current)) {
            educationEntries.push(current);
        }

        current = createEducation();
    }

    for (const rawLine of lines) {
        const line = rawLine.trim();

        if (!line) {
            continue;
        }

        // preserve bullet points as descriptions
        if (/^[•●▪◦‣*-]\s*/.test(line)) {
            appendDescription(current, line);
            continue;
        }

        const dates = extractDateRange(line);
        const content = dates ? removeDateRange(line) : line;

        if (content) {
            if (INSTITUTION_PATTERN.test(content)) {
                // a new institution may indicate a new entry
                if (current.institution) {
                    saveCurrent();
                }

                current.institution = content;
            } else if (DEGREE_PATTERN.test(content)) {
                // a second qualification may indicate a new entry
                if (current.degree) {
                    saveCurrent();
                }

                current.degree = content;
                current.fieldOfStudy = extractFieldOfStudy(content);
            } else if (
                /^(?:field of study|major|specialisation|specialization|chuyên ngành)\s*:/i.test(content)
            ) {
                current.fieldOfStudy = content
                    .replace(/^[^:]+:\s*/, "")
                    .trim();
            } else {
                appendDescription(current, content);
            }
        }

        if (dates) {
            current.startDate = dates.startDate;
            current.endDate = dates.endDate;
        }
    }

    // save the final education entry
    if (hasContent(current)) {
        educationEntries.push(current);
    }

    return educationEntries;
}
