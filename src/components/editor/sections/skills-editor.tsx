"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

interface SkillsEditorProps {
    skills: string[];
    onChange: (skills: string[]) => void;
}

export function SkillsEditor({
    skills,
    onChange,
}: SkillsEditorProps) {
    const [draft, setDraft] = useState("");

    const duplicate = skills.some(
        (skill) =>
            skill.toLowerCase() === draft.trim().toLowerCase()
    );

    function addSkill() {
        const skill = draft.trim();

        if (!skill || duplicate) return;

        onChange([...skills, skill]);
        setDraft("");
    }

    function removeSkill(index: number) {
        onChange(
            skills.filter((_, itemIndex) => itemIndex !== index)
        );
    }

    return (
        <section aria-labelledby="skills-heading">
            <h2
                id="skills-heading"
                className="text-xl font-semibold"
            >
                Skills
            </h2>

            <p className="mt-2 text-sm text-muted">
                Manage your technical and professional skills.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <div
                        key={`${skill}-${index}`}
                        className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-blue-200 bg-blue-50 pl-4 text-sm text-blue-800"
                    >
                        <span className="min-w-0 break-all">
                            {skill}
                        </span>

                        <button
                            type="button"
                            aria-label={`Remove ${skill}`}
                            onClick={() => removeSkill(index)}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-blue-100"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>
                ))}

                {skills.length === 0 && (
                    <p className="text-sm text-muted">
                        No skills added yet.
                    </p>
                )}
            </div>

            <div className="mt-6 space-y-2">
                <label
                    htmlFor="new-skill"
                    className="block text-sm font-medium"
                >
                    Add a skill
                </label>

                <div className="flex flex-wrap gap-2">
                    <input
                        id="new-skill"
                        type="text"
                        value={draft}
                        onChange={(event) =>
                            setDraft(event.target.value)
                        }
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                event.preventDefault();
                                if (!event.nativeEvent.isComposing) {
                                    addSkill();
                                }
                            }
                        }}
                        placeholder="e.g. Python"
                        aria-invalid={duplicate}
                        aria-describedby="skill-message"
                        className="min-h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-surface px-3 py-3 text-sm"
                    />

                    <button
                        type="button"
                        onClick={addSkill}
                        disabled={!draft.trim() || duplicate}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        <Plus size={18} aria-hidden="true" />
                        Add
                    </button>
                </div>

                <p
                    id="skill-message"
                    className={`text-xs ${
                        duplicate ? "text-danger" : "text-muted"
                    }`}
                >
                    {duplicate
                        ? "This skill has already been added."
                        : "Press Enter or click Add to insert a skill."}
                </p>
            </div>

            <p className="mt-5 text-sm text-muted">
                {skills.length} skills added
            </p>
        </section>
    );
}
