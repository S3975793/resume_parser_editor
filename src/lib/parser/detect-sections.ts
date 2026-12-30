
import { normalizeText } from "./normalize-text";

export type CVSection =
    | "contact"
    | "summary"
    | "experience"
    | "education"
    | "skills"
    | "projects";

export type CVSections = Record<CVSection, string[]>;

const SECTION_HEADINGS: Record<CVSection, string[]> = {
    contact: [
        "contact",
        "contact details",
        "contact information",
        "personal information",
        "thông tin cá nhân",
        "thông tin liên hệ",
    ],
    summary: [
        "summary",
        "professional summary",
        "career summary",
        "profile",
        "professional profile",
        "about me",
        "objective",
        "career objective",
        "giới thiệu",
        "mục tiêu nghề nghiệp",
    ],
    experience: [
        "experience",
        "work experience",
        "professional experience",
        "employment history",
        "work history",
        "employment",
        "kinh nghiệm",
        "kinh nghiệm làm việc",
    ],
    education: [
        "education",
        "academic background",
        "academic qualifications",
        "qualifications",
        "học vấn",
        "trình độ học vấn",
    ],
    skills: [
        "skills",
        "technical skills",
        "professional skills",
        "core competencies",
        "kỹ năng",
        "kỹ năng chuyên môn",
    ],
    projects: [
        "projects",
        "personal projects",
        "academic projects",
        "professional projects",
        "selected projects",
        "dự án",
        "dự án cá nhân",
    ],
};

export function detectHeading(line: string): CVSection | null {
    const heading = line
        .normalize("NFC")
        .toLowerCase()
        .trim()
        .replace(/[:：]\s*$/, "")
        .trim();

    for (const section of Object.keys(
        SECTION_HEADINGS
    ) as CVSection[]) {
        if (SECTION_HEADINGS[section].includes(heading)) {
            return section;
        }
    }

    return null;
}

export function detectSections(text: string): CVSections {
    const sections: CVSections = {
        contact: [],
        summary: [],
        experience: [],
        education: [],
        skills: [],
        projects: [],
    };

    const normalized = normalizeText(text);

    let currentSection: CVSection = "contact";

    for (const line of normalized.split("\n")) {
        if (!line) {
            continue;
        }

        const heading = detectHeading(line);

        if (heading) {
            currentSection = heading;
        } else {
            sections[currentSection].push(line);
        }
    }

    return sections;
}
