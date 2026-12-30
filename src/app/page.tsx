"use client";

import { useState } from "react";
import { CheckCircle, RotateCcw } from "lucide-react";

import { Header } from "@/components/layout/header";
import {
    StepIndicator,
    type WorkflowStep,
} from "@/components/layout/step-indicator";
import { PDFUpload } from "@/components/upload/pdf-upload";
import type { CV } from "@/schemas/cv.schema";

export default function Home() {
    const [currentStep, setCurrentStep] =
        useState<WorkflowStep>(1);

    const [cv, setCV] = useState<CV | null>(null);

    function handleParsed(parsedCV: CV) {
        setCV(parsedCV);
        setCurrentStep(2);
    }

    function handleReset() {
        setCV(null);
        setCurrentStep(1);
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
                <StepIndicator currentStep={currentStep} />

                <div className="mx-auto mt-10 max-w-3xl">
                    {!cv ? (
                        <>
                            <div className="mb-8 text-center">
                                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                    Turn your CV into an editable resume
                                </h1>

                                <p className="mt-3 text-base leading-relaxed text-muted">
                                    Upload, review, refine and export
                                    your resume in a few simple steps.
                                </p>
                            </div>

                            <PDFUpload onParsed={handleParsed} />
                        </>
                    ) : (
                        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8">
                            <div className="flex items-center gap-3">
                                <CheckCircle
                                    className="shrink-0 text-success"
                                    size={28}
                                    aria-hidden="true"
                                />

                                <h1 className="text-xl font-bold">
                                    CV parsed successfully
                                </h1>
                            </div>

                            <p className="mt-3 text-sm text-muted">
                                Review the extracted information below.
                            </p>

                            <pre className="mt-6 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-background p-4 text-xs">
                                {JSON.stringify(cv, null, 2)}
                            </pre>

                            <button
                                type="button"
                                onClick={handleReset}
                                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-background"
                            >
                                <RotateCcw
                                    size={16}
                                    aria-hidden="true"
                                />
                                Upload another CV
                            </button>
                        </section>
                    )}
                </div>
            </main>

            <footer className="border-t border-border bg-surface px-4 py-5 text-center text-xs text-muted">
                Resume Studio - Built with Next.js and TypeScript
            </footer>
        </div>
    );
}
