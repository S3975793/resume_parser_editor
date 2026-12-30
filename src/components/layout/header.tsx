import { FileText, Code2 } from "lucide-react";

export function Header() {
    return (
        <header className="border-b border-border bg-surface">
            <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                        <FileText
                            size={24}
                            aria-hidden="true"
                        />
                    </div>

                    <div className="min-w-0">
                        <p className="text-lg font-bold tracking-tight">
                            Resume Studio
                        </p>

                        <p className="text-sm text-muted">
                            CV parser & editor
                        </p>
                    </div>
                </div>

                <a
                    href="https://github.com/S3975793/resume_parser_editor"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View project on GitHub (opens in a new tab)"
                    className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm font-medium hover:bg-background"
                >
                    <Code2 size={20} aria-hidden="true" />
                    <span className="hidden sm:inline">
                        GitHub
                    </span>
                </a>
            </div>
        </header>
    );
}
