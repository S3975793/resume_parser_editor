"use client";

import { FormField } from "@/components/ui/form-field";
import type { Contact } from "@/schemas/cv.schema";

interface ContactEditorProps {
    contact: Contact;
    onChange: (contact: Contact) => void;
}

export function ContactEditor({
    contact,
    onChange,
}: ContactEditorProps) {
    function updateField(
        field: keyof Contact,
        value: string
    ) {
        onChange({
            ...contact,
            [field]: value,
        });
    }

    const emailError =
        contact.email.trim() !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            contact.email.trim()
        )
            ? "Please enter a valid email address."
            : undefined;

    return (
        <section aria-labelledby="contact-heading">
            <h2
                id="contact-heading"
                className="text-xl font-semibold"
            >
                Contact details
            </h2>

            <p className="mt-2 text-sm text-muted">
                Update your personal and professional information.
            </p>

            <div className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2">
                <FormField
                    label="Full name"
                    value={contact.fullName}
                    onChange={(value) =>
                        updateField("fullName", value)
                    }
                    placeholder="Alex Morgan"
                />

                <FormField
                    label="Email address"
                    type="email"
                    value={contact.email}
                    onChange={(value) =>
                        updateField("email", value)
                    }
                    error={emailError}
                    placeholder="alex@example.com"
                />

                <FormField
                    label="Phone number"
                    type="tel"
                    value={contact.phone}
                    onChange={(value) =>
                        updateField("phone", value)
                    }
                    placeholder="+61 412 345 678"
                />

                <FormField
                    label="Location"
                    value={contact.location}
                    onChange={(value) =>
                        updateField("location", value)
                    }
                    placeholder="Melbourne, Australia"
                />

                <FormField
                    label="LinkedIn"
                    type="url"
                    value={contact.linkedIn}
                    onChange={(value) =>
                        updateField("linkedIn", value)
                    }
                    placeholder="https://linkedin.com/in/..."
                />

                <FormField
                    label="Website"
                    type="url"
                    value={contact.website}
                    onChange={(value) =>
                        updateField("website", value)
                    }
                    placeholder="https://example.com"
                />
            </div>
        </section>
    );
}
