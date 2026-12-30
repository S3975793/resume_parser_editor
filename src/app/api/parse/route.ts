import { NextResponse } from "next/server";
import { z } from "zod";
import { parseCV } from "@/lib/parser/parse-cv";

export const runtime = "nodejs";

const MAX_TEXT_LENGTH = 200_000;

const parseRequestSchema = z.object({
    text: z.string()
        .trim()
        .min(1, "CV text must not be empty.")
        .max(MAX_TEXT_LENGTH),
});

export async function POST(request: Request) {
    const contentType =
        request.headers.get("content-type") ?? "";

    if (
        contentType.split(";")[0].trim().toLowerCase()
        !== "application/json"
    ) {
        return NextResponse.json(
            {
                success: false,
                error: "Content type must be application/json.",
            },
            { status: 415 }
        );
    }

    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            {
                success: false,
                error: "Invalid JSON request.",
            },
            { status: 400 }
        );
    }

    const result = parseRequestSchema.safeParse(body);

    if (!result.success) {
        const isTooLarge = result.error.issues.some(
            (issue) => issue.code === "too_big"
        );

        return NextResponse.json(
            {
                success: false,
                error: isTooLarge
                    ? "Extracted CV text is too large."
                    : "CV text must be a non-empty string.",
            },
            { status: isTooLarge ? 413 : 400 }
        );
    }

    try {
        const cv = parseCV(result.data.text);

        return NextResponse.json(
            {
                success: true,
                data: cv,
            },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            {
                success: false,
                error: "Unable to parse the CV. Please try again.",
            },
            { status: 500 }
        );
    }
}
