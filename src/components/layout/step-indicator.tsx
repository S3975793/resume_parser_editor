import { Check } from "lucide-react";

const steps = ["Upload", "Review", "Edit", "Export"] as const;

export type WorkflowStep = 1 | 2 | 3 | 4;

interface StepIndicatorProps {
    currentStep: WorkflowStep;
}

export function StepIndicator({
    currentStep,
}: StepIndicatorProps) {
    return (
        <nav aria-label="Resume editing progress">
            <ol className="mx-auto flex max-w-2xl items-start">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isCompleted = stepNumber < currentStep;
                    const isCurrent = stepNumber === currentStep;

                    return (
                        <li
                            key={step}
                            aria-current={isCurrent ? "step" : undefined}
                            className="relative flex flex-1 flex-col items-center gap-2"
                        >
                            {index < steps.length - 1 && (
                                <div
                                    aria-hidden="true"
                                    className={`absolute left-1/2 top-4 h-0.5 w-full ${
                                        isCompleted
                                            ? "bg-primary"
                                            : "bg-border"
                                    }`}
                                />
                            )}

                            <div
                                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                                    isCurrent || isCompleted
                                        ? "bg-primary text-white"
                                        : "bg-slate-200 text-slate-600"
                                }`}
                            >
                                {isCompleted ? (
                                    <Check size={16} aria-hidden="true" />
                                ) : (
                                    stepNumber
                                )}
                            </div>

                            <span
                                className={`text-xs font-medium sm:text-sm ${
                                    isCurrent
                                        ? "text-primary"
                                        : "text-muted"
                                }`}
                            >
                                {step}
                                {isCompleted && (
                                    <span className="sr-only"> completed</span>
                                )}
                            </span>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
