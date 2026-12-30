"use client";

import { useId } from "react";

interface BaseFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    hint?: string;
}

interface FormFieldProps extends BaseFieldProps {
    type?: "text" | "email" | "tel" | "url";
}

interface TextAreaFieldProps extends BaseFieldProps {
    rows?: number;
}

function fieldClassName(error?: string) {
    return `w-full min-w-0 rounded-lg border bg-surface px-3 py-3 text-sm text-foreground placeholder:text-muted ${
        error
            ? "border-danger"
            : "border-slate-300 hover:border-slate-400"
    }`;
}

export function FormField({
    label,
    value,
    onChange,
    placeholder,
    error,
    hint,
    type = "text",
}: FormFieldProps) {
    const id = useId();
    const messageId = `${id}-message`;

    return (
        <div className="min-w-0 space-y-2">
            <label
                htmlFor={id}
                className="block text-sm font-medium"
            >
                {label}
            </label>

            <input
                id={id}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={
                    error || hint ? messageId : undefined
                }
                className={`${fieldClassName(error)} min-h-11`}
            />

            {(error || hint) && (
                <p
                    id={messageId}
                    className={`text-xs ${
                        error ? "text-danger" : "text-muted"
                    }`}
                >
                    {error || hint}
                </p>
            )}
        </div>
    );
}

export function TextAreaField({
    label,
    value,
    onChange,
    placeholder,
    error,
    hint,
    rows = 5,
}: TextAreaFieldProps) {
    const id = useId();
    const messageId = `${id}-message`;

    return (
        <div className="min-w-0 space-y-2">
            <label
                htmlFor={id}
                className="block text-sm font-medium"
            >
                {label}
            </label>

            <textarea
                id={id}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                rows={rows}
                aria-invalid={Boolean(error)}
                aria-describedby={
                    error || hint ? messageId : undefined
                }
                className={`${fieldClassName(error)} resize-y leading-relaxed`}
            />

            {(error || hint) && (
                <p
                    id={messageId}
                    className={`text-xs ${
                        error ? "text-danger" : "text-muted"
                    }`}
                >
                    {error || hint}
                </p>
            )}
        </div>
    );
}
