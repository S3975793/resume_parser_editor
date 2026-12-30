import {
    beforeAll,
    describe,
    expect,
    it,
} from "vitest";

import { resolve } from "node:path";

import { renderToBuffer } from "@react-pdf/renderer";

import { extractText } from "unpdf";

import {
    CVPDFDocument,
} from "@/components/export/cv-pdf-document";

import {
    registerPDFFonts,
} from "@/lib/export/register-fonts";

import {
    createEmptyCV,
    type CV,
    type Experience,
} from "@/schemas/cv.schema";

function createSampleCV(): CV {
    const cv = createEmptyCV();

    cv.contact = {
        fullName: "Alex Smith",
        email: "alex.smith@example.com",
        phone: "+61 412 345 678",
        location: "Melbourne, Australia",
        linkedIn: "https://linkedin.com/in/alexsmith",
        website: "https://example.com",
    };

    cv.summary =
        "Software engineering student developing web applications.";

    cv.experience = [
        {
            id: "experience-1",
            position: "Software Developer Intern",
            company: "Example Technology",
            location: "Melbourne",
            startDate: "Jan 2025",
            endDate: "Present",
            description: "Developed REST APIs.",
        },
    ];

    cv.education = [
        {
            id: "education-1",
            institution: "Example University",
            degree: "Bachelor of Engineering",
            fieldOfStudy: "Software Engineering",
            startDate: "2024",
            endDate: "2027",
            description: "Completed software development projects.",
        },
    ];

    cv.skills = [
        "TypeScript",
        "React",
        "Node.js",
        "Git",
    ];

    cv.projects = [
        {
            id: "project-1",
            name: "Task Management Application",
            description: "Developed a task management application.",
            technologies: ["TypeScript", "Next.js"],
            link: "https://example.com/project",
        },
    ];

    return cv;
}

async function generatePDF(cv: CV) {
    const document = CVPDFDocument({ cv });

    const buffer = await renderToBuffer(document);

    const result = await extractText(
        new Uint8Array(buffer),
        { mergePages: true }
    );

    return {
        buffer,
        text: result.text
            .normalize("NFC")
            .replace(/\s+/g, " ")
            .trim(),
        totalPages: result.totalPages,
    };
}

describe("CV to PDF integration", () => {
    beforeAll(() => {
        const fontDirectory = resolve(
            "public/fonts"
        ).replace(/\\/g, "/");

        registerPDFFonts(fontDirectory);
    });

    it("generates a valid PDF document", async () => {
        const cv = createSampleCV();

        const result = await generatePDF(cv);

        expect(
            result.buffer.subarray(0, 5).toString()
        ).toBe("%PDF-");

        expect(result.buffer.length).toBeGreaterThan(0);

        expect(result.totalPages).toBeGreaterThanOrEqual(1);
    });

    it("includes information from every CV section", async () => {
        const cv = createSampleCV();

        const { text } = await generatePDF(cv);

        const expectedValues = [
            cv.contact.fullName,
            cv.contact.email,
            cv.contact.phone,
            cv.contact.location,
            cv.contact.linkedIn,
            cv.contact.website,
            cv.summary,
            cv.experience[0].position,
            cv.experience[0].company,
            cv.experience[0].location,
            cv.experience[0].description,
            cv.education[0].institution,
            cv.education[0].degree,
            cv.education[0].fieldOfStudy,
            cv.education[0].description,
            cv.projects[0].name,
            cv.projects[0].description,
            cv.projects[0].link,
            ...cv.skills,
            ...cv.projects[0].technologies,
            "Jan 2025 - Present",
            "2024 - 2027",
        ];

        for (const value of expectedValues) {
            expect(text).toContain(value);
        }
    });

    it("exports updated values instead of original values", async () => {
        const cv = createSampleCV();

        cv.contact.fullName = "Jamie Taylor";
        cv.contact.email = "jamie@example.com";
        cv.summary = "Updated professional summary.";

        cv.skills = ["Python", "Java"];

        const { text } = await generatePDF(cv);

        expect(text).toContain("Jamie Taylor");
        expect(text).toContain("jamie@example.com");
        expect(text).toContain("Updated professional summary.");
        expect(text).toContain("Python, Java");

        expect(text).not.toContain("Alex Smith");
        expect(text).not.toContain("alex.smith@example.com");
        expect(text).not.toContain("Node.js");
    });

    it("preserves Vietnamese characters in exported content", async () => {
        const cv = createSampleCV();

        cv.contact.fullName = "Nguyễn Hoàng Minh";
        cv.contact.location = "Hồ Chí Minh, Việt Nam";

        cv.summary =
            "Sinh viên kỹ thuật phần mềm.";

        cv.experience[0].position = "Kỹ sư phần mềm";
        cv.experience[0].company = "Công ty Công nghệ ABC";

        cv.education[0].institution = "Đại học Bách khoa";

        cv.skills = [
            "Giao tiếp",
            "Làm việc nhóm",
            "Quản lý dự án",
        ];

        cv.projects[0].name =
            "Ứng dụng quản lý công việc";

        const { text } = await generatePDF(cv);

        const expectedValues = [
            "Nguyễn Hoàng Minh",
            "Hồ Chí Minh, Việt Nam",
            "Sinh viên kỹ thuật phần mềm.",
            "Kỹ sư phần mềm",
            "Công ty Công nghệ ABC",
            "Đại học Bách khoa",
            "Giao tiếp",
            "Làm việc nhóm",
            "Quản lý dự án",
            "Ứng dụng quản lý công việc",
        ];

        for (const value of expectedValues) {
            expect(text).toContain(value);
        }
    });

    it("preserves the user's experience ordering", async () => {
        const cv = createSampleCV();

        const secondExperience: Experience = {
            id: "experience-2",
            position: "Frontend Developer",
            company: "Example Digital",
            location: "Sydney",
            startDate: "2024",
            endDate: "2025",
            description: "Developed user interfaces.",
        };

        cv.experience = [
            secondExperience,
            ...cv.experience,
        ];

        const { text } = await generatePDF(cv);

        expect(text).toContain("Frontend Developer");
        expect(text).toContain("Software Developer Intern");

        expect(
            text.indexOf("Frontend Developer")
        ).toBeLessThan(
            text.indexOf("Software Developer Intern")
        );
    });

    it("excludes removed entries and empty sections", async () => {
        const cv = createSampleCV();

        cv.experience = [];
        cv.projects = [];
        cv.summary = "";

        const { text } = await generatePDF(cv);

        expect(text).toContain("Alex Smith");
        expect(text).toContain("EDUCATION");
        expect(text).toContain("SKILLS");

        expect(text).not.toContain("WORK EXPERIENCE");
        expect(text).not.toContain("PROJECTS");
        expect(text).not.toContain("PROFESSIONAL SUMMARY");

        expect(text).not.toContain("Software Developer Intern");
        expect(text).not.toContain("Task Management Application");
    });

    it("generates a PDF from a minimal CV", async () => {
        const cv = createEmptyCV();

        cv.contact.fullName = "Jamie Taylor";
        cv.contact.email = "jamie@example.com";

        const result = await generatePDF(cv);

        expect(result.totalPages).toBe(1);

        expect(result.text).toContain("Jamie Taylor");
        expect(result.text).toContain("jamie@example.com");

        expect(result.text).not.toContain("WORK EXPERIENCE");
        expect(result.text).not.toContain("EDUCATION");
        expect(result.text).not.toContain("SKILLS");
        expect(result.text).not.toContain("PROJECTS");
    });

    it("generates multiple pages without losing experience entries", async () => {
        const cv = createSampleCV();

        cv.experience = Array.from(
            { length: 25 },
            (_, index): Experience => ({
                id: `experience-${index + 1}`,
                position: `Developer Role ${index + 1}`,
                company: `Example Company ${index + 1}`,
                location: "Melbourne",
                startDate: "2024",
                endDate: "2025",
                description:
                    "Developed software applications.\n" +
                    "Implemented automated tests.\n" +
                    "Collaborated with engineering teams.",
            })
        );

        const result = await generatePDF(cv);

        expect(result.totalPages).toBeGreaterThan(1);

        for (let index = 1; index <= 25; index++) {
            expect(result.text).toContain(
                `Developer Role ${index} Example Company ${index}`
            );
        }

        expect(result.text).toContain(
            "Task Management Application"
        );
    }, 15000);
});
