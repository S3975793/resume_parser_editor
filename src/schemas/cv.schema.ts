
import { z } from "zod";

// contact details
export const contactSchema = z.object({
    fullName: z.string(),
    email: z.string(),
    phone: z.string(),
    location: z.string(),
    linkedIn: z.string(),
    website: z.string(),
});

// work experience
export const experienceSchema = z.object({
    id: z.string(),
    company: z.string(),
    position: z.string(),
    location: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    description: z.string(),
});

// education
export const educationSchema = z.object({
    id: z.string(),
    institution: z.string(),
    degree: z.string(),
    fieldOfStudy: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    description: z.string(),
});

// projects
export const projectSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    link: z.string(),
});

// complete CV structure
export const cvSchema = z.object({
    contact: contactSchema,
    summary: z.string(),
    experience: z.array(experienceSchema),
    education: z.array(educationSchema),
    skills: z.array(z.string()),
    projects: z.array(projectSchema),
});

// TypeScript types inferred from Zod schemas
export type Contact = z.infer<typeof contactSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Project = z.infer<typeof projectSchema>;
export type CV = z.infer<typeof cvSchema>;

// create an empty CV for initialisation
export function createEmptyCV(): CV {
    return {
        contact: {
            fullName: "",
            email: "",
            phone: "",
            location: "",
            linkedIn: "",
            website: "",
        },
        summary: "",
        experience: [],
        education: [],
        skills: [],
        projects: [],
    };
}
