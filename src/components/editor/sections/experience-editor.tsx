"use client";

import {
    Plus,
    Trash2,
    ArrowUp,
    ArrowDown,
    Briefcase,
} from "lucide-react";

import {
    FormField,
    TextAreaField,
} from "@/components/ui/form-field";

import { validateCVDate } from "@/lib/validation/validate-date";
import type { Experience } from "@/schemas/cv.schema";

interface ExperienceEditorProps {
    experience: Experience[];
    onChange: (experience: Experience[]) => void;
}

function createExperience(): Experience {
    return {
        id: crypto.randomUUID(),
        company: "",
        position: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
    };
}

export function ExperienceEditor({
    experience,
    onChange,
}: ExperienceEditorProps) {
    function addExperience() {
        onChange([...experience, createExperience()]);
    }

    function removeExperience(id: string) {
        onChange(
            experience.filter((item) => item.id !== id)
        );
    }

    function updateExperience(
        id: string,
        field: Exclude<keyof Experience, "id">,
        value: string
    ) {
        onChange(
            experience.map((item) =>
                item.id === id
                    ? { ...item, [field]: value }
                    : item
            )
        );
    }

    function moveExperience(
        index: number,
        direction: -1 | 1
    ) {
        const targetIndex = index + direction;

        if (
            targetIndex < 0 ||
            targetIndex >= experience.length
        ) {
            return;
        }

        const updated = [...experience];

        [updated[index], updated[targetIndex]] = [
            updated[targetIndex],
            updated[index],
        ];

        onChange(updated);
    }

    return (
        <section aria-labelledby="experience-heading">
            <h2
                id="experience-heading"
                className="text-xl font-semibold"
            >
                Work experience
            </h2>

            <p className="mt-2 text-sm text-muted">
                Manage your employment history and achievements.
            </p>

            <div className="mt-6 space-y-5">
                {experience.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-background p-8 text-center">
                        <Briefcase
                            size={32}
                            className="mx-auto text-muted"
                            aria-hidden="true"
                        />

                        <p className="mt-3 font-medium">
                            No work experience added
                        </p>

                        <p className="mt-2 text-sm text-muted">
                            Add your employment, internships or
                            volunteering experience.
                        </p>
                    </div>
                )}

                {experience.map((item, index) => (
                    <div
                        key={item.id}
                        className="min-w-0 rounded-xl border border-border p-4 sm:p-5"
                    >
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <h3 className="font-semibold">
                                Experience {index + 1}
                            </h3>

                            <div className="flex gap-1">
                                <button
                                    type="button"
                                    aria-label={`Move experience ${index + 1} up`}
                                    disabled={index === 0}
                                    onClick={() =>
                                        moveExperience(index, -1)
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-border hover:bg-background disabled:opacity-40"
                                >
                                    <ArrowUp
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </button>

                                <button
                                    type="button"
                                    aria-label={`Move experience ${index + 1} down`}
                                    disabled={
                                        index === experience.length - 1
                                    }
                                    onClick={() =>
                                        moveExperience(index, 1)
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-border hover:bg-background disabled:opacity-40"
                                >
                                    <ArrowDown
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </button>

                                <button
                                    type="button"
                                    aria-label={`Remove experience ${index + 1}`}
                                    onClick={() =>
                                        removeExperience(item.id)
                                    }
                                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-red-200 text-danger hover:bg-red-50"
                                >
                                    <Trash2
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>
                        </div>

                        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                            <FormField
                                label="Job title"
                                value={item.position}
                                onChange={(value) =>
                                    updateExperience(
                                        item.id, "position", value
                                    )
                                }
                                placeholder="Software Developer"
                            />

                            <FormField
                                label="Company"
                                value={item.company}
                                onChange={(value) =>
                                    updateExperience(
                                        item.id, "company", value
                                    )
                                }
                                placeholder="Company name"
                            />

                            <div className="sm:col-span-2">
                                <FormField
                                    label="Location"
                                    value={item.location}
                                    onChange={(value) =>
                                        updateExperience(
                                            item.id, "location", value
                                        )
                                    }
                                    placeholder="Melbourne, Australia"
                                />
                            </div>

                            <FormField
                                label="Start date"
                                value={item.startDate}
                                onChange={(value) =>
                                    updateExperience(
                                        item.id, "startDate", value
                                    )
                                }
                                placeholder="Jan 2025"
                                error={validateCVDate(item.startDate)}
                            />

                            <FormField
                                label="End date"
                                value={item.endDate}
                                onChange={(value) =>
                                    updateExperience(
                                        item.id, "endDate", value
                                    )
                                }
                                placeholder="Present"
                                error={validateCVDate(
                                    item.endDate, true
                                )}
                            />

                            <div className="sm:col-span-2">
                                <TextAreaField
                                    label="Responsibilities and achievements"
                                    value={item.description}
                                    onChange={(value) =>
                                        updateExperience(
                                            item.id,
                                            "description",
                                            value
                                        )
                                    }
                                    rows={5}
                                    placeholder="Describe your responsibilities and achievements..."
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={addExperience}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-blue-50"
            >
                <Plus size={18} aria-hidden="true" />
                Add experience
            </button>
        </section>
    );
}
