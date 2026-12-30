
import { cvSchema, type CV } from "@/schemas/cv.schema";
import { detectSections } from "./detect-sections";
import { parseContact } from "./parse-contact";
import { parseExperience } from "./parse-experience";
import { parseEducation } from "./parse-education";
import { parseSkills } from "./parse-skills";
import { parseProjects } from "./parse-projects";

export function parseCV(text: string): CV {
    // identify individual CV sections
    const sections = detectSections(text);

    // convert each section into structured data
    const cv: CV = {
        contact: parseContact(sections.contact),
        summary: sections.summary.join("\n").trim(),
        experience: parseExperience(sections.experience),
        education: parseEducation(sections.education),
        skills: parseSkills(sections.skills),
        projects: parseProjects(sections.projects),
    };

    // validate the complete CV structure
    return cvSchema.parse(cv);
}
