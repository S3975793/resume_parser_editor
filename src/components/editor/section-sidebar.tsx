"use client";

import {
    User,
    AlignLeft,
    Briefcase,
    GraduationCap,
    Layers,
    Folder,
    ChevronRight,
} from "lucide-react";

import type { CV } from "@/schemas/cv.schema";

export type EditorSection = keyof CV;

export const editorSections = [
    { id: "contact", label: "Contact details", icon: User },
    { id: "summary", label: "Summary", icon: AlignLeft },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Layers },
    { id: "projects", label: "Projects", icon: Folder },
] as const;

interface SectionSidebarProps {
    activeSection: EditorSection;
    onSectionChange: (section: EditorSection) => void;
    cv: CV;
}

export function SectionSidebar({
    activeSection,
    onSectionChange,
    cv,
}: SectionSidebarProps) {
    const counts = {
        contact: undefined,
        summary: undefined,
        experience: cv.experience.length,
        education: cv.education.length,
        skills: cv.skills.length,
        projects: cv.projects.length,
    };

    return (
        <aside className="min-w-0 rounded-xl border border-border bg-surface p-3">
            <h2 className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
                CV sections
            </h2>

            <nav
                aria-label="CV sections"
                className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1"
            >
                {editorSections.map((section) => {
                    const Icon = section.icon;
                    const active = activeSection === section.id;
                    const count = counts[section.id];

                    return (
                        <button
                            key={section.id}
                            type="button"
                            aria-current={active ? "true" : undefined}
                            onClick={() => onSectionChange(section.id)}
                            className={`flex min-h-11 min-w-0 items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors ${
                                active
                                    ? "bg-blue-50 text-blue-800"
                                    : "text-muted hover:bg-background hover:text-foreground"
                            }`}
                        >
                            <Icon
                                size={18}
                                className="shrink-0"
                                aria-hidden="true"
                            />

                            <span className="min-w-0 flex-1">
                                {section.label}
                            </span>

                            {count !== undefined && (
                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                                    {count}
                                </span>
                            )}

                            {active && (
                                <ChevronRight
                                    size={16}
                                    className="shrink-0"
                                    aria-hidden="true"
                                />
                            )}
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}
