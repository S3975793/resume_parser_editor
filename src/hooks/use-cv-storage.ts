"use client";

import { useEffect, useState } from "react";

import {
    saveCV,
    loadCV,
    clearCV,
} from "@/lib/storage/cv-storage";

import type { CV } from "@/schemas/cv.schema";

export type StorageStatus =
    | "loading"
    | "idle"
    | "saved"
    | "error";

interface CVStorageState {
    cv: CV | null;
    isReady: boolean;
    storageStatus: StorageStatus;
    storageError: string | null;
}

export function useCVStorage() {
    const [state, setState] = useState<CVStorageState>({
        cv: null,
        isReady: false,
        storageStatus: "loading",
        storageError: null,
    });

    useEffect(() => {
        let restoredState: CVStorageState;

        try {
            const restoredCV = loadCV();

            restoredState = {
                cv: restoredCV,
                isReady: true,
                storageStatus: restoredCV ? "saved" : "idle",
                storageError: null,
            };
        } catch {
            restoredState = {
                cv: null,
                isReady: true,
                storageStatus: "error",
                storageError: "Unable to restore your saved CV.",
            };
        }

        // Browser storage is only available after mounting.
        // This one-time update keeps server and client rendering consistent.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState(restoredState);
    }, []);

    function updateCV(updatedCV: CV): void {
        try {
            saveCV(updatedCV);

            setState({
                cv: updatedCV,
                isReady: true,
                storageStatus: "saved",
                storageError: null,
            });
        } catch {
            setState({
                cv: updatedCV,
                isReady: true,
                storageStatus: "error",
                storageError:
                    "Unable to save your CV. Your changes may be lost if you refresh.",
            });
        }
    }

    function resetCV(): boolean {
        try {
            clearCV();

            setState({
                cv: null,
                isReady: true,
                storageStatus: "idle",
                storageError: null,
            });

            return true;
        } catch {
            setState((previousState) => ({
                ...previousState,
                storageStatus: "error",
                storageError:
                    "Unable to remove your saved CV. Please try again.",
            }));

            return false;
        }
    }

    return {
        ...state,
        updateCV,
        resetCV,
    };
}