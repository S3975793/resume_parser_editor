
export function parseSkills(lines: string[]): string[] {
    const skills: string[] = [];
    const seen = new Set<string>();

    for (const line of lines) {
        // remove leading bullet characters
        const cleanedLine = line
            .replace(/^[•●▪◦‣*-]\s*/, "")
            .trim();

        // remove common skill category labels
        const content = cleanedLine.replace(
            /^(?:programming languages|languages|frameworks|libraries|tools|technologies|databases|technical skills|soft skills|ngôn ngữ lập trình|công cụ|kỹ năng mềm)\s*:\s*/i,
            ""
        );

        // split multiple skills on the same line
        const items = content.split(/[,;|•]/);

        for (const item of items) {
            const skill = item.trim();

            if (!skill) {
                continue;
            }

            // use lowercase for duplicate detection
            const key = skill.toLowerCase();

            if (!seen.has(key)) {
                seen.add(key);
                skills.push(skill);
            }
        }
    }

    return skills;
}
