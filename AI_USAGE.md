# AI Usage Disclosure

## 1. Tools Used

- ChatGPT by OpenAI

ChatGPT was used as a development assistant throughout the project.

No external AI or LLM service is used by the running application.
The CV parsing functionality is implemented using deterministic,
rule-based algorithms.

## 2. How AI Was Used

AI assistance was used in the following areas:

| Area | Usage |
| --- | --- |
| Architecture | Evaluating technology choices and application structure |
| Project planning | Breaking implementation into manageable development phases |
| Implementation | Generating code suggestions and component implementations |
| PDF processing | File validation, text extraction and PDF generation |
| CV parsing | Designing section detection and extraction rules |
| Frontend | Developing responsive layouts, forms and editing workflows |
| Persistence | Implementing local storage and restoration |
| Testing | Generating test cases, assertions and testing strategies |
| Debugging | Investigating compiler errors and dependency conflicts |
| CI/CD | Configuring GitHub Actions and providing deployment guidance |
| Documentation | Drafting README content and technical explanations |

AI-generated suggestions were integrated incrementally rather than
generating and deploying the entire application in a single step.

The development workflow included reviewing suggestions, running
commands locally, inspecting errors, testing functionality and
committing implementation changes in stages.

## 3. Example 1: Correcting PDF Text Extraction

### Original AI suggestion

The initial implementation suggested creating a PDF document proxy
using getDocumentProxy() and releasing its resources using
pdf.destroy().

### Identified issue

During implementation, IntelliJ IDEA highlighted the destroy()
method as an error.

Running the TypeScript compiler confirmed the following error:

TS2339: Property 'destroy' does not exist on type 'PDFDocumentProxy$1'.

The suggested method was incompatible with the installed library's
TypeScript interface.

### Correction

With AI assistance, the implementation was changed to call
extractText() directly with the PDF data as a Uint8Array.

This removed the unsupported method and simplified the extraction
implementation.

The corrected implementation is located in:

src/lib/pdf/extract-text.ts

### Verification

The corrected implementation was verified using:

- ESLint.
- TypeScript type checking.
- Automated PDF extraction tests.
- English, Vietnamese and minimal PDF fixtures.
- Invalid and empty PDF test cases.
- PDF-to-CV integration tests.
- Manual browser testing.

### Lesson Learned

AI-generated code may reference methods that are unavailable in
the installed version of a library.

Compiler feedback and automated tests are necessary to verify
compatibility and correctness.

## 4. Example 2: PDF Font Compatibility

### Original AI suggestion

The initial font setup suggested installing @fontsource/noto-sans
to provide Vietnamese character support for PDF export.

### Identified issue

Inspection of the installed package showed that its font assets
were provided in WOFF2 format.

These assets were not suitable for the chosen React PDF font
registration approach.

### Correction

The unnecessary font package was removed.

Static Noto Sans TrueType font files were obtained from the
official Noto Fonts repository and bundled in public/fonts/
alongside their license.

The PDF font registration logic is located in:

src/lib/export/register-fonts.ts

### Verification

PDF export was tested using English and Vietnamese CV information.

Automated integration tests verify generated PDF content,
including Vietnamese characters.

### Lesson Learned

A font that works in a browser is not necessarily compatible with
a PDF generation library.

Inspecting the actual package contents is important before
integrating a dependency.

## 5. Example 3: Dependency Compatibility

During dependency installation, compatibility issues were
encountered involving ESLint, Vitest and Node.js type definitions.

Rather than bypassing dependency checks using force-installation
options, compatible dependency versions were selected.

The resulting configuration uses:

- Node.js 24.
- ESLint 9.
- Node.js 24 type definitions.
- Matching Vitest and coverage provider versions.

The package lockfile is committed, and npm ci is used for
reproducible dependency installation.

The configuration is verified through local quality checks
and GitHub Actions.

## 6. Verification of AI-Assisted Implementation

The project uses multiple verification mechanisms:

- TypeScript static type checking.
- ESLint static analysis.
- Automated unit tests.
- Automated integration tests.
- Production builds.
- Manual browser testing.
- GitHub Actions continuous integration.
- Protected main branch with required quality checks.

These mechanisms help identify incorrect or incompatible
AI-generated suggestions before they are merged.

Passing tests do not guarantee that every possible CV layout
will be parsed correctly.

Known limitations and engineering trade-offs are documented
in README.md.

## 7. Human Responsibility

AI assistance does not replace developer responsibility.

I am responsible for the final implementation, understanding
the application architecture, reviewing the submitted code
and explaining its behavior during the technical interview.

The repository documents the incremental development process,
including implementation changes, corrections and testing.

## 8. AI Usage in Production

The deployed application does not call ChatGPT or any other
external AI service.

CV parsing is performed using application-owned rules and
runtime schema validation.

No AI API keys, paid AI subscriptions or external model
credentials are required to run the application.
