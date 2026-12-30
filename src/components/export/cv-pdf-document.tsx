import type { ReactNode } from "react";

import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
} from "@react-pdf/renderer";

import type { CV } from "@/schemas/cv.schema";

interface CVPDFDocumentProps {
    cv: CV;
}

const styles = StyleSheet.create({
    page: {
        fontFamily: "Noto Sans",
        fontSize: 10,
        fontWeight: 400,
        color: "#1e293b",
        backgroundColor: "#ffffff",
        paddingTop: 36,
        paddingBottom: 36,
        paddingHorizontal: 42,
    },

    header: {
        marginBottom: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#334155",
        textAlign: "center",
    },

    name: {
        fontSize: 24,
        fontWeight: 700,
        lineHeight: 1.4,
        color: "#0f172a",
        marginBottom: 8,
    },

    contact: {
        fontSize: 9,
        lineHeight: 1.5,
        color: "#475569",
        marginBottom: 2,
    },

    section: {
        marginBottom: 14,
    },

    sectionTitle: {
        fontSize: 11,
        fontWeight: 700,
        lineHeight: 1.4,
        color: "#1e3a5f",
        borderBottomWidth: 0.5,
        borderBottomColor: "#cbd5e1",
        paddingBottom: 4,
        marginBottom: 6,
    },

    entry: {
        marginBottom: 4,
    },

    entryTitle: {
        fontSize: 11,
        fontWeight: 700,
        lineHeight: 1.4,
        color: "#0f172a",
        marginBottom: 2,
    },

    subtitle: {
        fontSize: 10,
        lineHeight: 1.4,
        marginBottom: 2,
    },

    metadata: {
        fontSize: 9,
        lineHeight: 1.5,
        color: "#475569",
        marginBottom: 2,
    },

    description: {
        fontSize: 10,
        lineHeight: 1.5,
        marginTop: 2,
    },

    skills: {
        fontSize: 10,
        lineHeight: 1.5,
    },
});

interface PDFSectionProps {
    title: string;
    children: ReactNode;
}

function PDFSection({
    title,
    children,
}: PDFSectionProps) {
    return (
        <View style={styles.section}>
            <Text
                style={styles.sectionTitle}
                minPresenceAhead={85}
            >
                {title}
            </Text>

            {children}
        </View>
    );
}

function formatDateRange(
    startDate: string,
    endDate: string
): string {
    return [startDate, endDate]
        .filter(Boolean)
        .join(" - ");
}

export function CVPDFDocument({
    cv,
}: CVPDFDocumentProps) {
    const contact = cv.contact;

    const contactDetails = [
        contact.email,
        contact.phone,
    ].filter(Boolean).join(" | ");

    const contactLinks = [
        contact.linkedIn,
        contact.website,
    ].filter(Boolean);

    return (
        <Document
            title={
                contact.fullName
                    ? `${contact.fullName} - CV`
                    : "Curriculum Vitae"
            }
            author={contact.fullName}
            subject="Curriculum Vitae"
            creator="Resume Studio"
        >
            <Page size="A4" style={styles.page}>

                {/* Contact details */}
                <View style={styles.header}>
                    {contact.fullName && (
                        <Text style={styles.name}>
                            {contact.fullName}
                        </Text>
                    )}

                    {contactDetails && (
                        <Text style={styles.contact}>
                            {contactDetails}
                        </Text>
                    )}

                    {contact.location && (
                        <Text style={styles.contact}>
                            {contact.location}
                        </Text>
                    )}

                    {contactLinks.map((link, index) => (
                        <Text
                            key={index}
                            style={styles.contact}
                        >
                            {link}
                        </Text>
                    ))}
                </View>

                {/* Professional summary */}
                {cv.summary.trim() && (
                    <PDFSection title="PROFESSIONAL SUMMARY">
                        <Text style={styles.description}>
                            {cv.summary}
                        </Text>
                    </PDFSection>
                )}

                {/* Work experience */}
                {cv.experience.length > 0 && (
                    <PDFSection title="WORK EXPERIENCE">
                        {cv.experience.map((entry) => (
                            <View
                                key={entry.id}
                                style={styles.entry}
                            >
                                {entry.position && (
                                    <Text
                                        style={styles.entryTitle}
                                        minPresenceAhead={60}
                                    >
                                        {entry.position}
                                    </Text>
                                )}

                                {entry.company && (
                                    <Text style={styles.subtitle}>
                                        {entry.company}
                                    </Text>
                                )}

                                {entry.location && (
                                    <Text style={styles.metadata}>
                                        {entry.location}
                                    </Text>
                                )}

                                {(entry.startDate || entry.endDate) && (
                                    <Text style={styles.metadata}>
                                        {formatDateRange(
                                            entry.startDate,
                                            entry.endDate
                                        )}
                                    </Text>
                                )}

                                {entry.description && (
                                    <Text style={styles.description}>
                                        {entry.description}
                                    </Text>
                                )}
                            </View>
                        ))}
                    </PDFSection>
                )}

                {/* Education */}
                {cv.education.length > 0 && (
                    <PDFSection title="EDUCATION">
                        {cv.education.map((entry) => (
                            <View
                                key={entry.id}
                                style={styles.entry}
                            >
                                {entry.institution && (
                                    <Text
                                        style={styles.entryTitle}
                                        minPresenceAhead={60}
                                    >
                                        {entry.institution}
                                    </Text>
                                )}

                                {entry.degree && (
                                    <Text style={styles.subtitle}>
                                        {entry.degree}
                                    </Text>
                                )}

                                {entry.fieldOfStudy && (
                                    <Text style={styles.subtitle}>
                                        {entry.fieldOfStudy}
                                    </Text>
                                )}

                                {(entry.startDate || entry.endDate) && (
                                    <Text style={styles.metadata}>
                                        {formatDateRange(
                                            entry.startDate,
                                            entry.endDate
                                        )}
                                    </Text>
                                )}

                                {entry.description && (
                                    <Text style={styles.description}>
                                        {entry.description}
                                    </Text>
                                )}
                            </View>
                        ))}
                    </PDFSection>
                )}

                {/* Skills */}
                {cv.skills.length > 0 && (
                    <PDFSection title="SKILLS">
                        <Text style={styles.skills}>
                            {cv.skills.join(", ")}
                        </Text>
                    </PDFSection>
                )}

                {/* Projects */}
                {cv.projects.length > 0 && (
                    <PDFSection title="PROJECTS">
                        {cv.projects.map((project) => (
                            <View
                                key={project.id}
                                style={styles.entry}
                            >
                                {project.name && (
                                    <Text
                                        style={styles.entryTitle}
                                        minPresenceAhead={60}
                                    >
                                        {project.name}
                                    </Text>
                                )}

                                {project.description && (
                                    <Text style={styles.description}>
                                        {project.description}
                                    </Text>
                                )}

                                {project.technologies.length > 0 && (
                                    <Text style={styles.metadata}>
                                        Technologies: {
                                            project.technologies.join(", ")
                                        }
                                    </Text>
                                )}

                                {project.link && (
                                    <Text style={styles.metadata}>
                                        {project.link}
                                    </Text>
                                )}
                            </View>
                        ))}
                    </PDFSection>
                )}
            </Page>
        </Document>
    );
}
