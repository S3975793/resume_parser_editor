"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
    SectionSidebar,
    editorSections,
    type EditorSection,
} from "@/components/editor/section-sidebar";

import { ContactEditor } from "@/components/editor/sections/contact-editor";
import { SummaryEditor } from "@/components/editor/sections/summary-editor";
import { ExperienceEditor } from "@/components/editor/sections/experience-editor";
import { EducationEditor } from "@/components/editor/sections/education-editor";
import { SkillsEditor } from "@/components/editor/sections/skills-editor";
import { ProjectsEditor } from "@/components/editor/sections/projects-editor";

import type { CV } from "@/schemas/cv.schema";

interface CVEditorProps {
    cv: CV;
    onChange: (cv: CV) => void;
}

export function CVEditor({
    cv,
    onChange,
}: CVEditorProps) {
    const [activeSection, setActiveSection] =
        useState<EditorSection>("contact");

    const currentIndex = editorSections.findIndex(
        (section) => section.id === activeSection
    );

    function updateSection<K extends keyof CV>(
        section: K,
        value: CV[K]
    ) {
        onChange({
            ...cv,
            [section]: value,
        });
    }

    function navigateSection(direction: -1 | 1) {
        const nextIndex = currentIndex + direction;

        if (
            nextIndex >= 0 &&
            nextIndex < editorSections.length
        ) {
            setActiveSection(editorSections[nextIndex].id);
        }
    }

    function renderSection() {
        switch (activeSection) {
            case "contact":
                return (
                    <ContactEditor
                        contact={cv.contact}
                        onChange={(value) =>
                            updateSection("contact", value)
                        }
                    />
                );

            case "summary":
                return (
                    <SummaryEditor
                        summary={cv.summary}
                        onChange={(value) =>
                            updateSection("summary", value)
                        }
                    />
                );

            case "experience":
                return (
                    <ExperienceEditor
                        experience={cv.experience}
                        onChange={(value) =>
                            updateSection("experience", value)
                        }
                    />
                );

            case "education":
                return (
                    <EducationEditor
                        education={cv.education}
                        onChange={(value) =>
                            updateSection("education", value)
                        }
                    />
                );

            case "skills":
                return (
                    <SkillsEditor
                        skills={cv.skills}
                        onChange={(value) =>
                            updateSection("skills", value)
                        }
                    />
                );

            case "projects":
                return (
                    <ProjectsEditor
                        projects={cv.projects}
                        onChange={(value) =>
                            updateSection("projects", value)
                        }
                    />
                );
        }
    }

    return (
        <div className="min-w-0 space-y-6">
            <div>
                <h1 className="text-2xl font-bold sm:text-3xl">
                    Edit your resume
                </h1>

                <p className="mt-2 text-sm text-muted">
                    Review and refine the information extracted
                    from your PDF.
                </p>
            </div>

            <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
                <SectionSidebar
                    activeSection={activeSection}
                    onSectionChange={setActiveSection}
                    cv={cv}
                />

                <div className="min-w-0 rounded-xl border border-border bg-surface p-4 sm:p-6">
                    <div className="mb-5 text-xs font-medium text-muted">
                        Section {currentIndex + 1} of {editorSections.length}
                    </div>

                    {renderSection()}

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                        <button
                            type="button"
                            disabled={currentIndex === 0}
                            onClick={() => navigateSection(-1)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium hover:bg-background disabled:opacity-40"
                        >
                            <ArrowLeft size={16} aria-hidden="true" />
                            Previous
                        </button>

                        <button
                            type="button"
                            disabled={
                                currentIndex === editorSections.length - 1
                            }
                            onClick={() => navigateSection(1)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"
                        >
                            Next section
                            <ArrowRight size={16} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
