"use client";

import { useState } from "react";
import { Plus, Trash2, Folder } from "lucide-react";

import {
    FormField,
    TextAreaField,
} from "@/components/ui/form-field";

import type { Project } from "@/schemas/cv.schema";

interface ProjectsEditorProps {
    projects: Project[];
    onChange: (projects: Project[]) => void;
}

function createProject(): Project {
    return {
        id: crypto.randomUUID(),
        name: "",
        description: "",
        technologies: [],
        link: "",
    };
}

interface TechnologyFieldProps {
    technologies: string[];
    onChange: (technologies: string[]) => void;
}

function TechnologyField({
    technologies,
    onChange,
}: TechnologyFieldProps) {
    const [draft, setDraft] = useState(
        technologies.join(", ")
    );

    function updateTechnologies(value: string) {
        setDraft(value);

        onChange(
            value
                .split(",")
                .map((technology) => technology.trim())
                .filter(Boolean)
        );
    }

    return (
        <FormField
            label="Technologies"
            value={draft}
            onChange={updateTechnologies}
            placeholder="TypeScript, React, Node.js"
            hint="Separate technologies with commas."
        />
    );
}

export function ProjectsEditor({
    projects,
    onChange,
}: ProjectsEditorProps) {
    function addProject() {
        onChange([...projects, createProject()]);
    }

    function removeProject(id: string) {
        onChange(
            projects.filter((item) => item.id !== id)
        );
    }

    function updateProject(
        id: string,
        changes: Partial<Omit<Project, "id">>
    ) {
        onChange(
            projects.map((item) =>
                item.id === id
                    ? { ...item, ...changes }
                    : item
            )
        );
    }

    return (
        <section aria-labelledby="projects-heading">
            <h2
                id="projects-heading"
                className="text-xl font-semibold"
            >
                Projects
            </h2>

            <p className="mt-2 text-sm text-muted">
                Showcase your personal, academic and professional projects.
            </p>

            <div className="mt-6 space-y-5">
                {projects.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-background p-8 text-center">
                        <Folder
                            size={32}
                            className="mx-auto text-muted"
                            aria-hidden="true"
                        />

                        <p className="mt-3 font-medium">
                            No projects added
                        </p>

                        <p className="mt-2 text-sm text-muted">
                            Add projects that demonstrate your abilities.
                        </p>
                    </div>
                )}

                {projects.map((item, index) => (
                    <div
                        key={item.id}
                        className="min-w-0 rounded-xl border border-border p-4 sm:p-5"
                    >
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <h3 className="font-semibold">
                                Project {index + 1}
                            </h3>

                            <button
                                type="button"
                                aria-label={`Remove project ${index + 1}`}
                                onClick={() => removeProject(item.id)}
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-red-200 text-danger hover:bg-red-50"
                            >
                                <Trash2 size={18} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="space-y-5">
                            <FormField
                                label="Project name"
                                value={item.name}
                                onChange={(value) =>
                                    updateProject(item.id, {
                                        name: value,
                                    })
                                }
                                placeholder="Task Management Application"
                            />

                            <TextAreaField
                                label="Description"
                                value={item.description}
                                onChange={(value) =>
                                    updateProject(item.id, {
                                        description: value,
                                    })
                                }
                                placeholder="Describe the project and your contributions..."
                                rows={5}
                            />

                            <TechnologyField
                                technologies={item.technologies}
                                onChange={(value) =>
                                    updateProject(item.id, {
                                        technologies: value,
                                    })
                                }
                            />

                            <FormField
                                label="Project link"
                                type="url"
                                value={item.link}
                                onChange={(value) =>
                                    updateProject(item.id, {
                                        link: value,
                                    })
                                }
                                placeholder="https://github.com/..."
                            />
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={addProject}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-blue-50"
            >
                <Plus size={18} aria-hidden="true" />
                Add project
            </button>
        </section>
    );
}
