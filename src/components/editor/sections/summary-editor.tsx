"use client";

import { TextAreaField } from "@/components/ui/form-field";

interface SummaryEditorProps {
    summary: string;
    onChange: (summary: string) => void;
}

export function SummaryEditor({
    summary,
    onChange,
}: SummaryEditorProps) {
    const wordCount = summary.trim()
        ? summary.trim().split(/\s+/).length
        : 0;

    return (
        <section aria-labelledby="summary-heading">
            <h2
                id="summary-heading"
                className="text-xl font-semibold"
            >
                Professional summary
            </h2>

            <p className="mt-2 text-sm text-muted">
                Introduce your experience, strengths and career goals.
            </p>

            <div className="mt-6">
                <TextAreaField
                    label="Summary"
                    value={summary}
                    onChange={onChange}
                    rows={8}
                    placeholder="Write a brief professional introduction..."
                    hint={`${wordCount} words`}
                />
            </div>
        </section>
    );
}
