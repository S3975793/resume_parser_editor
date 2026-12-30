"use client";

import {
    CheckCircle,
    AlertCircle,
    Loader2,
} from "lucide-react";

import type { StorageStatus } from "@/hooks/use-cv-storage";

interface SaveStatusProps {
    status: StorageStatus;
    error: string | null;
}

export function SaveStatus({
    status,
    error,
}: SaveStatusProps) {
    if (status === "idle") {
        return null;
    }

    if (status === "error") {
        return (
            <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger"
            >
                <AlertCircle
                    size={18}
                    className="shrink-0"
                    aria-hidden="true"
                />

                <span>
                    {error ?? "Unable to access saved CV data."}
                </span>
            </div>
        );
    }

    return (
        <div
            role="status"
            aria-live="polite"
            className="flex min-h-11 items-center justify-end gap-2 text-sm font-medium"
        >
            {status === "loading" ? (
                <>
                    <Loader2
                        size={16}
                        className="animate-spin text-muted"
                        aria-hidden="true"
                    />

                    <span className="text-muted">
                        Restoring CV...
                    </span>
                </>
            ) : (
                <>
                    <CheckCircle
                        size={16}
                        className="text-success"
                        aria-hidden="true"
                    />

                    <span className="text-success">
                        Saved
                    </span>

                    <span className="text-muted">
                        on this device
                    </span>
                </>
            )}
        </div>
    );
}
