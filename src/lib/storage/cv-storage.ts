import { cvSchema, type CV } from "@/schemas/cv.schema";

export const CV_STORAGE_KEY = "resume-studio.cv.v1";

export function saveCV(cv: CV): void {
    const validatedCV = cvSchema.parse(cv);

    localStorage.setItem(
        CV_STORAGE_KEY,
        JSON.stringify(validatedCV)
    );
}

export function loadCV(): CV | null {
    const storedCV = localStorage.getItem(CV_STORAGE_KEY);

    if (!storedCV) {
        return null;
    }

    try {
        const parsed: unknown = JSON.parse(storedCV);
        const result = cvSchema.safeParse(parsed);

        return result.success ? result.data : null;
    } catch {
        return null;
    }
}

export function clearCV(): void {
    localStorage.removeItem(CV_STORAGE_KEY);
}
