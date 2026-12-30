"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import {
    UploadCloud,
    FileText,
    AlertCircle,
    Loader2,
    ShieldCheck,
} from "lucide-react";

import { validatePDF } from "@/lib/pdf/validate-pdf";
import { cvSchema, type CV } from "@/schemas/cv.schema";

interface PDFUploadProps {
    onParsed: (cv: CV) => void;
}

export function PDFUpload({ onParsed }: PDFUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const busyRef = useRef(false);

    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");

    async function processFile(selectedFile: File) {
        if (busyRef.current) return;

        busyRef.current = true;

        setFile(selectedFile);
        setError("");
        setIsProcessing(true);

        try {
            setStatus("Validating PDF...");
            await validatePDF(selectedFile);

            setStatus("Extracting text...");

            const { extractPDFText } = await import(
                "@/lib/pdf/extract-text"
            );

            const text = await extractPDFText(selectedFile);

            setStatus("Parsing CV sections...");

            const response = await fetch("/api/parse", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ text }),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.error || "Unable to parse your CV."
                );
            }

            const cv = cvSchema.parse(result.data);

            setStatus("CV parsed successfully.");
            onParsed(cv);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong. Please try again."
            );

            setStatus("");
        } finally {
            busyRef.current = false;
            setIsProcessing(false);
        }
    }

    function handleFileChange(
        event: ChangeEvent<HTMLInputElement>
    ) {
        const selectedFile = event.target.files?.[0];

        if (selectedFile) {
            void processFile(selectedFile);
        }

        event.target.value = "";
    }

    function handleDrop(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setIsDragging(false);

        if (busyRef.current) return;

        if (event.dataTransfer.files.length > 1) {
            setError("Please upload one PDF at a time.");
            return;
        }

        const selectedFile = event.dataTransfer.files[0];

        if (selectedFile) {
            void processFile(selectedFile);
        }
    }

    return (
        <section
            aria-labelledby="upload-heading"
            aria-busy={isProcessing}
            className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8"
        >
            <h2
                id="upload-heading"
                className="text-xl font-semibold"
            >
                Upload your CV
            </h2>

            <p className="mt-1 text-sm text-muted">
                Start with an existing PDF resume.
            </p>

            <input
                ref={inputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                disabled={isProcessing}
                hidden
            />

            <div
                onDragOver={(event) => {
                    event.preventDefault();

                    if (!busyRef.current) {
                        setIsDragging(true);
                    }
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`mt-6 flex flex-col items-center rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors sm:py-14 ${
                    isDragging
                        ? "border-primary bg-blue-100"
                        : "border-slate-300 bg-background"
                }`}
            >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-primary">
                    <UploadCloud size={28} aria-hidden="true" />
                </div>

                <p className="font-semibold">
                    Drag and drop your CV here
                </p>

                <p className="mt-2 text-sm text-muted">
                    or select a file from your device
                </p>

                <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => inputRef.current?.click()}
                    className="mt-5 min-h-11 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
                >
                    {isProcessing
                        ? "Processing..."
                        : "Browse files"}
                </button>

                <p className="mt-4 text-xs text-muted">
                    PDF only. Maximum 5 MB.
                </p>
            </div>

            {file && (
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-border p-4">
                    <FileText
                        size={24}
                        className="shrink-0 text-primary"
                        aria-hidden="true"
                    />

                    <div className="min-w-0 flex-1">
                        <p className="break-all text-sm font-medium">
                            {file.name}
                        </p>

                        <p className="mt-1 text-xs text-muted">
                            {(file.size / 1024).toFixed(1)} KB
                        </p>
                    </div>
                </div>
            )}

            <div role="status" aria-live="polite">
                {isProcessing && (
                    <div className="mt-4 flex items-center gap-3 rounded-lg bg-blue-50 p-4 text-sm text-primary">
                        <Loader2
                            size={20}
                            className="shrink-0 animate-spin"
                            aria-hidden="true"
                        />
                        {status}
                    </div>
                )}
            </div>

            {error && (
                <div
                    role="alert"
                    className="mt-4 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-danger"
                >
                    <AlertCircle
                        size={20}
                        className="shrink-0"
                        aria-hidden="true"
                    />
                    <p className="break-words">{error}</p>
                </div>
            )}

            <div className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted">
                <ShieldCheck
                    size={16}
                    className="shrink-0"
                    aria-hidden="true"
                />

                <p>
                    Your original PDF stays on your device.
                    Only extracted text is sent for parsing.
                </p>
            </div>
        </section>
    );
}
