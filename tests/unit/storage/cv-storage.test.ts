import {
    describe,
    it,
    expect,
    beforeEach,
    afterEach,
    vi,
} from "vitest";

import {
    CV_STORAGE_KEY,
    saveCV,
    loadCV,
    clearCV,
} from "@/lib/storage/cv-storage";

import { createEmptyCV } from "@/schemas/cv.schema";

describe("CV storage", () => {
    let storage: Map<string, string>;

    beforeEach(() => {
        storage = new Map<string, string>();

        vi.stubGlobal("localStorage", {
            getItem: vi.fn((key: string) => {
                return storage.get(key) ?? null;
            }),

            setItem: vi.fn((key: string, value: string) => {
                storage.set(key, value);
            }),

            removeItem: vi.fn((key: string) => {
                storage.delete(key);
            }),
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("saves CV data to localStorage", () => {
        const cv = createEmptyCV();
        cv.contact.fullName = "Alex Morgan";

        saveCV(cv);

        expect(storage.get(CV_STORAGE_KEY)).toBe(
            JSON.stringify(cv)
        );
    });

    it("restores previously saved CV data", () => {
        const cv = createEmptyCV();

        cv.contact.fullName = "Alex Smith";
        cv.contact.email = "alex@example.com";
        cv.skills = ["TypeScript", "React", "Python"];

        saveCV(cv);

        expect(loadCV()).toEqual(cv);
    });

    it("returns null when no saved CV exists", () => {
        expect(loadCV()).toBeNull();
    });

    it("returns null for corrupted JSON", () => {
        storage.set(
            CV_STORAGE_KEY,
            "invalid-json"
        );

        expect(loadCV()).toBeNull();
    });

    it("returns null for invalid CV structure", () => {
        storage.set(
            CV_STORAGE_KEY,
            JSON.stringify({
                contact: "invalid",
            })
        );

        expect(loadCV()).toBeNull();
    });

    it("overwrites previously saved CV data", () => {
        const cv = createEmptyCV();

        cv.contact.fullName = "Alex Morgan";
        saveCV(cv);

        cv.contact.fullName = "Alex Smith";
        saveCV(cv);

        expect(loadCV()?.contact.fullName).toBe(
            "Alex Smith"
        );
    });

    it("preserves Vietnamese characters", () => {
        const cv = createEmptyCV();

        cv.contact.fullName = "Nguyễn Văn An";
        cv.contact.location = "Thành phố Hồ Chí Minh";
        cv.summary = "Sinh viên kỹ thuật phần mềm";
        cv.skills = ["Giao tiếp", "Làm việc nhóm"];

        saveCV(cv);

        expect(loadCV()).toEqual(cv);
    });

    it("clears previously saved CV data", () => {
        const cv = createEmptyCV();

        saveCV(cv);
        clearCV();

        expect(storage.has(CV_STORAGE_KEY)).toBe(false);
        expect(loadCV()).toBeNull();
    });

    it("can clear storage when no saved CV exists", () => {
        expect(() => clearCV()).not.toThrow();
        expect(loadCV()).toBeNull();
    });

    it("propagates storage write failures", () => {
        vi.mocked(localStorage.setItem)
            .mockImplementationOnce(() => {
                throw new Error("Storage quota exceeded");
            });

        expect(() => saveCV(createEmptyCV())).toThrow(
            "Storage quota exceeded"
        );
    });

    it("propagates storage read failures", () => {
        vi.mocked(localStorage.getItem)
            .mockImplementationOnce(() => {
                throw new Error("Storage unavailable");
            });

        expect(() => loadCV()).toThrow(
            "Storage unavailable"
        );
    });

    it("propagates storage removal failures", () => {
        vi.mocked(localStorage.removeItem)
            .mockImplementationOnce(() => {
                throw new Error("Storage unavailable");
            });

        expect(() => clearCV()).toThrow(
            "Storage unavailable"
        );
    });
});
