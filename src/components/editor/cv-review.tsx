import type { ReactNode } from "react";
import type { CV } from "@/schemas/cv.schema";

interface CVReviewProps {
    cv: CV;
}

function ReviewSection({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <section className="border-t border-border pt-5">
            <h2 className="mb-3 text-lg font-semibold">
                {title}
            </h2>

            <div className="space-y-4 text-sm leading-relaxed">
                {children}
            </div>
        </section>
    );
}

function EmptySection() {
    return (
        <p className="italic text-muted">
            No information provided.
        </p>
    );
}

export function CVReview({ cv }: CVReviewProps) {
    const contactDetails = [
        cv.contact.email,
        cv.contact.phone,
        cv.contact.location,
        cv.contact.linkedIn,
        cv.contact.website,
    ].filter(Boolean);

    return (
        <article className="min-w-0 space-y-6 break-words rounded-xl border border-border bg-surface p-5 sm:p-8">
            <header>
                <h2 className="text-2xl font-bold">
                    {cv.contact.fullName || "Unnamed resume"}
                </h2>

                <div className="mt-3 space-y-1 text-sm text-muted">
                    {contactDetails.length > 0
                        ? contactDetails.map((detail, index) => (
                            <p key={index} className="break-all">
                                {detail}
                            </p>
                        ))
                        : <EmptySection />}
                </div>
            </header>

            <ReviewSection title="Professional summary">
                {cv.summary ? (
                    <p className="whitespace-pre-wrap">
                        {cv.summary}
                    </p>
                ) : <EmptySection />}
            </ReviewSection>

            <ReviewSection title="Work experience">
                {cv.experience.length === 0 && <EmptySection />}

                {cv.experience.map((item) => (
                    <div key={item.id}>
                        <h3 className="font-semibold">
                            {item.position || "Untitled position"}
                        </h3>

                        <p>{item.company}</p>

                        <p className="text-muted">
                            {[item.startDate, item.endDate]
                                .filter(Boolean)
                                .join(" - ")}
                        </p>

                        {item.location && (
                            <p className="text-muted">
                                {item.location}
                            </p>
                        )}

                        <p className="mt-2 whitespace-pre-wrap">
                            {item.description}
                        </p>
                    </div>
                ))}
            </ReviewSection>

            <ReviewSection title="Education">
                {cv.education.length === 0 && <EmptySection />}

                {cv.education.map((item) => (
                    <div key={item.id}>
                        <h3 className="font-semibold">
                            {item.institution || "Unnamed institution"}
                        </h3>

                        <p>{item.degree}</p>

                        {item.fieldOfStudy && (
                            <p>{item.fieldOfStudy}</p>
                        )}

                        <p className="text-muted">
                            {[item.startDate, item.endDate]
                                .filter(Boolean)
                                .join(" - ")}
                        </p>

                        <p className="mt-2 whitespace-pre-wrap">
                            {item.description}
                        </p>
                    </div>
                ))}
            </ReviewSection>

            <ReviewSection title="Skills">
                {cv.skills.length === 0 ? (
                    <EmptySection />
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {cv.skills.map((skill, index) => (
                            <span
                                key={`${skill}-${index}`}
                                className="max-w-full break-all rounded-full bg-blue-50 px-3 py-1.5 text-blue-800"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                )}
            </ReviewSection>

            <ReviewSection title="Projects">
                {cv.projects.length === 0 && <EmptySection />}

                {cv.projects.map((item) => (
                    <div key={item.id}>
                        <h3 className="font-semibold">
                            {item.name || "Untitled project"}
                        </h3>

                        <p className="mt-2 whitespace-pre-wrap">
                            {item.description}
                        </p>

                        {item.technologies.length > 0 && (
                            <p className="mt-2 text-muted">
                                Technologies: {item.technologies.join(", ")}
                            </p>
                        )}

                        {item.link && (
                            <p className="mt-1 break-all text-muted">
                                {item.link}
                            </p>
                        )}
                    </div>
                ))}
            </ReviewSection>
        </article>
    );
}
