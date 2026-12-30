"use client";

import { useRef, useState } from "react";

import {
    Download,
    Loader2,
    CheckCircle,
    AlertCircle,
    FileText,
} from "lucide-react";

import { generatePDFFilename } from "@/lib/export/generate-filename";

import type { CV } from "@/schemas/cv.schema";

interface PDFExportProps {
    cv: CV;
}

let fontsRegistered = false;

export function PDFExport({ cv }: PDFExportProps) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isDownloaded, setIsDownloaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const busyRef = useRef(false);

    const filename = generatePDFFilename(
        cv.contact.fullName
    );

    async function handleDownload(): Promise<void> {
        if (busyRef.current) return;

        busyRef.current = true;

        setIsGenerating(true);
        setIsDownloaded(false);
        setError(null);

        let downloadUrl: string | null = null;

        try {
            const { pdf } = await import(
                "@react-pdf/renderer"
            );

            const { registerPDFFonts } = await import(
                "@/lib/export/register-fonts"
            );

            const { CVPDFDocument } = await import(
                "@/components/export/cv-pdf-document"
            );

            if (!fontsRegistered) {
                registerPDFFonts(
                    `${window.location.origin}/fonts`
                );

                fontsRegistered = true;
            }

            const blob = await pdf(
                <CVPDFDocument cv={cv} />
            ).toBlob();

            downloadUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = downloadUrl;
            link.download = filename;

            document.body.appendChild(link);

            try {
                link.click();
            } finally {
                link.remove();
            }

            setIsDownloaded(true);
        } catch {
            setError(
                "Unable to generate your PDF. Please try again."
            );
        } finally {
            if (downloadUrl) {
                const url = downloadUrl;

                window.setTimeout(() => {
                    URL.revokeObjectURL(url);
                }, 1000);
            }

            busyRef.current = false;
            setIsGenerating(false);
        }
    }

    return (
        <section
            aria-labelledby="pdf-export-heading"
            aria-busy={isGenerating}
            className="space-y-5 rounded-xl border border-border bg-background p-5 sm:p-6"
        >
            <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-primary">
                    <FileText
                        size={24}
                        aria-hidden="true"
                    />
                </div>

                <div className="min-w-0">
                    <h2
                        id="pdf-export-heading"
                        className="text-lg font-semibold"
                    >
                        Export your CV
                    </h2>

                    <p className="mt-1 text-sm leading-relaxed text-muted">
                        Download your updated resume as a
                        professional, single-column PDF.
                    </p>
                </div>
            </div>

            <div className="space-y-2 rounded-lg border border-border bg-surface p-4">
                <p className="break-all text-sm font-medium">
                    {filename}
                </p>

                <p className="text-xs text-muted">
                    PDF document - A4 - Single-column layout
                </p>

                <p className="text-xs text-muted">
                    Includes Vietnamese character support
                </p>
            </div>

            <button
                type="button"
                onClick={handleDownload}
                disabled={isGenerating}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isGenerating ? (
                    <>
                        <Loader2
                            size={20}
                            className="animate-spin"
                            aria-hidden="true"
                        />

                        Generating PDF...
                    </>
                ) : (
                    <>
                        <Download
                            size={20}
                            aria-hidden="true"
                        />

                        Download PDF
                    </>
                )}
            </button>

            <div aria-live="polite">
                {isDownloaded && (
                    <div className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-success">
                        <CheckCircle
                            size={18}
                            className="shrink-0"
                            aria-hidden="true"
                        />

                        <span>
                            Your PDF has been generated.
                            Check your browser downloads.
                        </span>
                    </div>
                )}
            </div>

            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-danger"
                >
                    <AlertCircle
                        size={18}
                        className="shrink-0"
                        aria-hidden="true"
                    />

                    <span>{error}</span>
                </div>
            )}

            <p className="text-center text-xs leading-relaxed text-muted">
                Your PDF is generated directly in your browser.
                No additional CV data is sent to the server.
            </p>
        </section>
    );
}
