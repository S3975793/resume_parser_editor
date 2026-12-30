"use client";

import { useState } from "react";

import {
    CheckCircle,
    RotateCcw,
    Pencil,
    ArrowLeft,
    Eye,
    Loader2,
} from "lucide-react";

import { Header } from "@/components/layout/header";

import {
    StepIndicator,
    type WorkflowStep,
} from "@/components/layout/step-indicator";

import { PDFUpload } from "@/components/upload/pdf-upload";
import { CVEditor } from "@/components/editor/cv-editor";
import { CVReview } from "@/components/editor/cv-review";
import { SaveStatus } from "@/components/ui/save-status";

import { useCVStorage } from "@/hooks/use-cv-storage";

import type { CV } from "@/schemas/cv.schema";

export default function Home() {
    const {
        cv,
        isReady,
        storageStatus,
        storageError,
        updateCV,
        resetCV,
    } = useCVStorage();

    const [selectedStep, setCurrentStep] =
        useState<WorkflowStep>(1);

    const [isFinalReview, setIsFinalReview] =
        useState(false);

    const currentStep: WorkflowStep = !cv
        ? 1
        : selectedStep === 1
            ? 2
            : selectedStep;

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "instant",
        });
    }

    function handleParsed(parsedCV: CV) {
        updateCV(parsedCV);
        setIsFinalReview(false);
        setCurrentStep(2);
        scrollToTop();
    }

    function handleReset() {
        const confirmed = window.confirm(
            "Upload another CV? Your current CV and saved changes will be removed from this device."
        );

        if (!confirmed) return;

        if (!resetCV()) return;

        setIsFinalReview(false);
        setCurrentStep(1);
        scrollToTop();
    }

    function handleEdit() {
        setIsFinalReview(false);
        setCurrentStep(3);
        scrollToTop();
    }

    function handleReview() {
        setIsFinalReview(true);
        setCurrentStep(3);
        scrollToTop();
    }

    function handleConfirm() {
        setIsFinalReview(false);
        setCurrentStep(4);
        scrollToTop();
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
                <StepIndicator currentStep={currentStep} />

                <div
                    className={`mx-auto mt-10 min-w-0 ${
                        currentStep === 3 && !isFinalReview
                            ? "max-w-6xl"
                            : "max-w-3xl"
                    }`}
                >
                    {!isReady ? (
                        <section
                            role="status"
                            aria-live="polite"
                            className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-surface p-8"
                        >
                            <Loader2
                                size={32}
                                className="animate-spin text-primary"
                                aria-hidden="true"
                            />

                            <p className="font-medium">
                                Restoring your workspace...
                            </p>

                            <p className="text-center text-sm text-muted">
                                Checking for previously saved CV information.
                            </p>
                        </section>
                    ) : (
                        <>
                            {(cv || storageError) && (
                                <div className="mb-4">
                                    <SaveStatus
                                        status={storageStatus}
                                        error={storageError}
                                    />
                                </div>
                            )}

                            {/* Step 1: Upload */}
                            {!cv && (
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
                            )}

                            {/* Initial review and final review */}
                            {cv &&
                                (currentStep === 2 || isFinalReview) && (
                                    <div className="space-y-6">
                                        <section className="rounded-xl border border-green-200 bg-green-50 p-5">
                                            <div className="flex items-center gap-3">
                                                <CheckCircle
                                                    size={26}
                                                    className="shrink-0 text-success"
                                                    aria-hidden="true"
                                                />

                                                <h1 className="text-xl font-bold">
                                                    {isFinalReview
                                                        ? "Review your updated CV"
                                                        : "Review your CV"}
                                                </h1>
                                            </div>

                                            <p className="mt-3 text-sm leading-relaxed text-slate-700">
                                                {isFinalReview
                                                    ? "Your changes have been applied. Please review your information before confirming your CV."
                                                    : "Your CV is ready to review. Check the information below and correct any missing or inaccurate details."}
                                            </p>
                                        </section>

                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <button
                                                type="button"
                                                onClick={handleReset}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium hover:bg-background"
                                            >
                                                <RotateCcw
                                                    size={16}
                                                    aria-hidden="true"
                                                />
                                                Upload another CV
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleEdit}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
                                            >
                                                <Pencil
                                                    size={16}
                                                    aria-hidden="true"
                                                />
                                                Edit CV
                                            </button>
                                        </div>

                                        <CVReview cv={cv} />

                                        {/* Final confirmation */}
                                        {isFinalReview && (
                                            <section className="space-y-4 rounded-xl border border-border bg-surface p-5">
                                                <h2 className="text-lg font-semibold">
                                                    Ready to confirm your CV?
                                                </h2>

                                                <p className="text-sm leading-relaxed text-muted">
                                                    Make sure all your personal
                                                    information, work experience,
                                                    education, skills and projects
                                                    are correct before continuing
                                                    to export.
                                                </p>

                                                <div className="flex justify-end">
                                                    <button
                                                        type="button"
                                                        onClick={handleConfirm}
                                                        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
                                                    >
                                                        <CheckCircle
                                                            size={18}
                                                            aria-hidden="true"
                                                        />
                                                        Confirm &amp; Continue
                                                    </button>
                                                </div>
                                            </section>
                                        )}
                                    </div>
                                )}

                            {/* Step 3: Edit */}
                            {cv &&
                                currentStep === 3 &&
                                !isFinalReview && (
                                    <div className="space-y-6">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <button
                                                type="button"
                                                onClick={handleReview}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium hover:bg-background"
                                            >
                                                <ArrowLeft
                                                    size={16}
                                                    aria-hidden="true"
                                                />
                                                Back to review
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleReset}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium hover:bg-background"
                                            >
                                                <RotateCcw
                                                    size={16}
                                                    aria-hidden="true"
                                                />
                                                Start over
                                            </button>
                                        </div>

                                        <CVEditor
                                            cv={cv}
                                            onChange={updateCV}
                                        />

                                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4">
                                            <p className="text-sm text-muted">
                                                Review your updated CV before
                                                exporting.
                                            </p>

                                            <button
                                                type="button"
                                                onClick={handleReview}
                                                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
                                            >
                                                <Eye
                                                    size={18}
                                                    aria-hidden="true"
                                                />
                                                Review changes
                                            </button>
                                        </div>
                                    </div>
                                )}

                            {/* Step 4: Export */}
                            {cv && currentStep === 4 && (
                                <section className="space-y-6 rounded-xl border border-border bg-surface p-6 sm:p-8">
                                    <div className="flex items-center gap-3">
                                        <CheckCircle
                                            size={28}
                                            className="shrink-0 text-success"
                                            aria-hidden="true"
                                        />

                                        <h1 className="text-2xl font-bold">
                                            Your CV is ready
                                        </h1>
                                    </div>

                                    <p className="text-sm leading-relaxed text-muted">
                                        You have successfully reviewed and
                                        confirmed your CV. PDF export will be
                                        available in the next implementation
                                        phase.
                                    </p>

                                    <CVReview cv={cv} />

                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <button
                                            type="button"
                                            onClick={handleReview}
                                            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium hover:bg-background"
                                        >
                                            <ArrowLeft
                                                size={16}
                                                aria-hidden="true"
                                            />
                                            Back to review
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium hover:bg-background"
                                        >
                                            <RotateCcw
                                                size={16}
                                                aria-hidden="true"
                                            />
                                            Start over
                                        </button>
                                    </div>
                                </section>
                            )}
                        </>
                    )}
                </div>
            </main>

            <footer className="border-t border-border bg-surface px-4 py-5 text-center text-xs text-muted">
                Resume Studio - Built with Next.js and TypeScript
            </footer>
        </div>
    );
}
