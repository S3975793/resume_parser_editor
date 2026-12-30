
import type { Project } from "@/schemas/cv.schema";
import { parseSkills } from "./parse-skills";

const TECHNOLOGY_PATTERN =
    /^(?:technologies|technology|tech stack|stack|tools|built with|công nghệ|công cụ)\s*:\s*/i;

const URL_PATTERN =
    /(?:https?:\/\/|www\.)[^\s<>,;|]+/i;

const BULLET_PATTERN =
    /^[•●▪◦‣*-]\s*/;

function createProject(): Project {
    return {
        id: crypto.randomUUID(),
        name: "",
        description: "",
        technologies: [],
        link: "",
    };
}

function appendDescription(
    project: Project,
    line: string
): void {
    project.description = [
        project.description,
        line,
    ].filter(Boolean).join("\n");
}

function isProjectHeading(line: string): boolean {
    if (
        BULLET_PATTERN.test(line) ||
        TECHNOLOGY_PATTERN.test(line) ||
        URL_PATTERN.test(line)
    ) {
        return false;
    }

    const words = line.split(/\s+/);

    return (
        words.length <= 10 &&
        line.length <= 100 &&
        !/[.!?]$/.test(line) &&
        !/^(?:description|overview|summary|mô tả)\s*:/i.test(line)
    );
}

export function parseProjects(lines: string[]): Project[] {
    const projects: Project[] = [];

    let current: Project | null = null;

    for (const rawLine of lines) {
        const line = rawLine.trim();

        if (!line) {
            continue;
        }

        const content = line.replace(BULLET_PATTERN, "");

        // extract technologies
        if (TECHNOLOGY_PATTERN.test(content)) {
            current ??= createProject();

            const technologies = content.replace(
                TECHNOLOGY_PATTERN,
                ""
            );

            current.technologies = parseSkills([
                ...current.technologies,
                technologies,
            ]);

            continue;
        }

        // extract project links
        const url = content.match(URL_PATTERN)?.[0];

        if (url) {
            current ??= createProject();

            if (!current.link) {
                current.link = url;
            } else {
                appendDescription(current, line);
                continue;
            }

            const remainingText = content
                .replace(url, "")
                .replace(/^(?:github|link|demo|website|repository)\s*:\s*/i, "")
                .trim();

            if (remainingText) {
                appendDescription(current, remainingText);
            }

            continue;
        }

        // identify a new project heading
        if (isProjectHeading(line)) {
            if (current?.name) {
                projects.push(current);
                current = createProject();
            }

            current ??= createProject();

            current.name = line.replace(
                /^(?:project|dự án)\s*:\s*/i,
                ""
            );

            continue;
        }

        // preserve remaining content as a description
        current ??= createProject();

        appendDescription(current, line);
    }

    // save the final project
    if (current) {
        projects.push(current);
    }

    return projects;
}
