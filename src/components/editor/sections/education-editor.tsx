"use client";

import { Plus, Trash2, GraduationCap } from "lucide-react";

import {
    FormField,
    TextAreaField,
} from "@/components/ui/form-field";

import { validateCVDate } from "@/lib/validation/validate-date";
import type { Education } from "@/schemas/cv.schema";

interface EducationEditorProps {
    education: Education[];
    onChange: (education: Education[]) => void;
}

function createEducation(): Education {
    return {
        id: crypto.randomUUID(),
        institution: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
    };
}

export function EducationEditor({
    education,
    onChange,
}: EducationEditorProps) {
    function addEducation() {
        onChange([...education, createEducation()]);
    }

    function removeEducation(id: string) {
        onChange(
            education.filter((item) => item.id !== id)
        );
    }

    function updateEducation(
        id: string,
        field: Exclude<keyof Education, "id">,
        value: string
    ) {
        onChange(
            education.map((item) =>
                item.id === id
                    ? { ...item, [field]: value }
                    : item
            )
        );
    }

    return (
        <section aria-labelledby="education-heading">
            <h2
                id="education-heading"
                className="text-xl font-semibold"
            >
                Education
            </h2>

            <p className="mt-2 text-sm text-muted">
                Manage your academic qualifications and achievements.
            </p>

            <div className="mt-6 space-y-5">
                {education.length === 0 && (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-background p-8 text-center">
                        <GraduationCap
                            size={32}
                            className="mx-auto text-muted"
                            aria-hidden="true"
                        />

                        <p className="mt-3 font-medium">
                            No education added
                        </p>

                        <p className="mt-2 text-sm text-muted">
                            Add your degrees, diplomas or qualifications.
                        </p>
                    </div>
                )}

                {education.map((item, index) => (
                    <div
                        key={item.id}
                        className="min-w-0 rounded-xl border border-border p-4 sm:p-5"
                    >
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <h3 className="font-semibold">
                                Education {index + 1}
                            </h3>

                            <button
                                type="button"
                                aria-label={`Remove education ${index + 1}`}
                                onClick={() => removeEducation(item.id)}
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-red-200 text-danger hover:bg-red-50"
                            >
                                <Trash2 size={18} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <FormField
                                    label="Institution"
                                    value={item.institution}
                                    onChange={(value) =>
                                        updateEducation(
                                            item.id, "institution", value
                                        )
                                    }
                                    placeholder="University name"
                                />
                            </div>

                            <FormField
                                label="Degree"
                                value={item.degree}
                                onChange={(value) =>
                                    updateEducation(
                                        item.id, "degree", value
                                    )
                                }
                                placeholder="Bachelor of Engineering"
                            />

                            <FormField
                                label="Field of study"
                                value={item.fieldOfStudy}
                                onChange={(value) =>
                                    updateEducation(
                                        item.id, "fieldOfStudy", value
                                    )
                                }
                                placeholder="Software Engineering"
                            />

                            <FormField
                                label="Start date"
                                value={item.startDate}
                                onChange={(value) =>
                                    updateEducation(
                                        item.id, "startDate", value
                                    )
                                }
                                placeholder="2024"
                                error={validateCVDate(item.startDate)}
                            />

                            <FormField
                                label="End date"
                                value={item.endDate}
                                onChange={(value) =>
                                    updateEducation(
                                        item.id, "endDate", value
                                    )
                                }
                                placeholder="2027"
                                error={validateCVDate(item.endDate, true)}
                            />

                            <div className="sm:col-span-2">
                                <TextAreaField
                                    label="Additional information"
                                    value={item.description}
                                    onChange={(value) =>
                                        updateEducation(
                                            item.id, "description", value
                                        )
                                    }
                                    placeholder="Academic achievements, awards or relevant coursework..."
                                    rows={4}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={addEducation}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-primary px-4 py-3 text-sm font-semibold text-primary hover:bg-blue-50"
            >
                <Plus size={18} aria-hidden="true" />
                Add education
            </button>
        </section>
    );
}
