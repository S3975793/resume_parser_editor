# Resume Studio

[![CI](https://github.com/S3975793/resume_parser_editor/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/S3975793/resume_parser_editor/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Node.js](https://img.shields.io/badge/Node.js-24-green)
![Tests](https://img.shields.io/badge/Tests-153%20passing-brightgreen)

A responsive web application that transforms PDF resumes into structured,
editable CVs and exports them as clean, single-column PDF documents.

Developed by Nathan Pham as a take-home project for the VietMentor
Software Engineering Intern position.

## Live Application

- Production: https://resume-studio-sand.vercel.app/
- Repository: https://github.com/S3975793/resume_parser_editor

## 1. Project Overview

Resume Studio simplifies the process of updating an existing CV without
requiring users to recreate their resume from scratch.

Users can upload a PDF, review automatically extracted information,
edit individual sections, and download a newly generated PDF.

The application uses deterministic, rule-based parsing instead of
external AI services, keeping the application free to operate and
independent of API keys.

### Core Features

- PDF upload through drag-and-drop or a file picker.
- File validation with a maximum supported size of 5 MB.
- Clear error messages for unsupported, oversized, unreadable and
  scanned PDF documents without extractable text.
- Automatic extraction of six CV sections:
  - Contact details
  - Professional summary
  - Work experience
  - Education
  - Skills
  - Projects
- Individual section editing.
- Adding and removing experience, education, skills and projects.
- Reordering work experience entries.
- Inline email and date-format validation.
- Automatic saving and restoration using browser local storage.
- Final review and confirmation before export.
- Single-column PDF export with Vietnamese character support.
- Responsive layouts for mobile and desktop devices.

## 2. Getting Started

### Prerequisites

- Node.js 24.x
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/S3975793/resume_parser_editor.git
cd resume_parser_editor
```

Install dependencies using the committed lockfile:

```bash
npm ci
```

No API keys, database credentials or environment variables are required.

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

### Sample CVs

Three synthetic PDF resumes are provided in `tests/fixtures/`:

| Fixture | Purpose |
| --- | --- |
| `english-cv.pdf` | Standard English CV containing multiple sections |
| `vietnamese-cv.pdf` | Vietnamese text and section headings |
| `minimal-cv.pdf` | CV containing only a subset of supported sections |

These fixtures contain fictional personal information and can be used
to demonstrate the application without uploading real personal data.

## 3. Application Workflow

1. **Upload:** Select or drop a PDF document.
2. **Review:** Inspect the extracted CV information.
3. **Edit:** Correct information, manage entries and reorder experience.
4. **Confirm:** Review the updated CV before exporting.
5. **Export:** Download the generated PDF.

Changes are automatically saved in the current browser.

## 4. System Architecture

```mermaid
flowchart TD
    A[PDF Upload] --> B[Client-side File Validation]
    B --> C[Client-side Text Extraction]
    C --> D[POST /api/parse]
    D --> E[Request Validation]
    E --> F[Rule-based CV Parser]
    F --> G[Zod Schema Validation]
    G --> H[Structured CV Data]
    H --> I[Review and Editor]
    I --> J[Browser Local Storage]
    J --> I
    I --> K[Final Review and Confirmation]
    K --> L[React PDF Generation]
    L --> M[PDF Download]
```

### Frontend

The frontend is built with Next.js, React and TypeScript.

It manages the upload workflow, structured CV review, section editing,
validation feedback, local persistence and PDF generation.

### Backend

A Next.js Route Handler provides the `POST /api/parse` endpoint.

The endpoint validates incoming text, invokes the parsing pipeline
and returns structured CV data.

A separate backend server is unnecessary because the Next.js application
supports both frontend rendering and server-side API routes.

### Parsing Pipeline

The parser performs the following operations:

1. Normalize extracted text and Unicode characters.
2. Detect supported English and Vietnamese section headings.
3. Extract contact information using pattern matching.
4. Parse experience and education entries using date ranges and
   section-specific rules.
5. Extract and deduplicate skills.
6. Extract project descriptions, technologies and links.
7. Validate the resulting CV structure using Zod.

Missing information is represented using empty fields rather than
invented content.

### Persistence

CV information is stored in browser local storage.

The storage layer validates CV data before saving and after restoration.
Malformed or invalid stored data is not restored into the editor.

### PDF Export

The export component generates a PDF from the current edited CV data,
rather than modifying the original uploaded document.

Noto Sans fonts are bundled locally to support Vietnamese characters.
Font licensing information is included in `public/fonts/`.

## 5. Technology Stack

| Technology | Responsibility |
| --- | --- |
| Next.js 16 | Full-stack application framework and API routing |
| React 19 | Component-based user interface and state management |
| TypeScript 5 | Static typing and maintainability |
| Tailwind CSS 4 | Responsive styling |
| unpdf | PDF text extraction |
| Zod | Runtime request and CV schema validation |
| React PDF Renderer | PDF document generation |
| Noto Sans | Unicode and Vietnamese font support |
| Lucide React | Interface icons |
| Local Storage | Browser-based CV persistence |
| Vitest | Unit and integration testing |
| ESLint | Static code analysis |
| GitHub Actions | Continuous integration |
| Vercel | Hosting and Git-based deployment |

## 6. Project Structure

```text
resume_parser_editor/
|-- .github/
|   `-- workflows/
|       `-- ci.yml
|-- public/
|   `-- fonts/
|-- src/
|   |-- app/
|   |   |-- api/parse/route.ts
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   `-- page.tsx
|   |-- components/
|   |   |-- editor/
|   |   |   `-- sections/
|   |   |-- export/
|   |   |-- layout/
|   |   |-- ui/
|   |   `-- upload/
|   |-- hooks/
|   |   `-- use-cv-storage.ts
|   |-- lib/
|   |   |-- export/
|   |   |-- parser/
|   |   |-- pdf/
|   |   |-- storage/
|   |   `-- validation/
|   `-- schemas/
|       `-- cv.schema.ts
|-- tests/
|   |-- fixtures/
|   |-- integration/
|   `-- unit/
|-- .env.example
|-- AI_USAGE.md
|-- package.json
|-- package-lock.json
|-- vitest.config.mts
`-- README.md
```

The project separates presentation components, business logic,
validation, persistence and testing.

This allows core functionality to be tested independently of the UI.

## 7. API Documentation

### Parse CV

```http
POST /api/parse
Content-Type: application/json
```

The endpoint accepts extracted PDF text rather than the original
binary PDF document.

### Example Request

```json
{
  "text": "Alex Morgan\nalex@example.com\nSkills\nTypeScript, React"
}
```

### Example Successful Response

HTTP 200:

```json
{
  "success": true,
  "data": {
    "contact": {
      "fullName": "Alex Morgan",
      "email": "alex@example.com",
      "phone": "",
      "location": "",
      "linkedIn": "",
      "website": ""
    },
    "summary": "",
    "experience": [],
    "education": [],
    "skills": ["TypeScript", "React"],
    "projects": []
  }
}
```

### Example Error Response

```json
{
  "success": false,
  "error": "CV text must be a non-empty string."
}
```

### HTTP Status Codes

| Status | Description |
| --- | --- |
| 200 | CV successfully parsed |
| 400 | Invalid JSON or missing, empty or invalid text |
| 413 | Extracted text exceeds 200,000 characters |
| 415 | Unsupported request content type |
| 500 | Unexpected server-side parsing error |

The 5 MB PDF file limit is enforced in the browser.
The API independently validates the extracted text.

## 8. Engineering Decisions and Trade-offs

### Rule-based Parsing Instead of an LLM

Rule-based parsing was selected to provide predictable behavior,
straightforward automated testing and zero external AI API costs.

It also avoids transmitting CV information to a third-party LLM.

The trade-off is reduced accuracy when processing unconventional
headings, complex layouts or inconsistent formatting.

Users can correct inaccurate or incomplete extraction through the editor.

### Client-side PDF Extraction

PDF validation and text extraction are performed in the browser.

Only extracted text is submitted to the parsing endpoint.

This avoids sending the original binary PDF through a serverless
request body and helps accommodate the required 5 MB upload limit
within the hosting platform's request-size constraints.

The trade-off is additional processing on the user's device.

### Next.js Route Handlers

Using Next.js Route Handlers avoids maintaining and deploying a
separate backend application.

This is appropriate for the current project scope and simplifies
local development and deployment.

A dedicated backend could be introduced if the application later
requires more complex processing or independent scaling.

### Zod and TypeScript

TypeScript provides compile-time type safety, while Zod validates
data at runtime.

This is important because API requests and browser storage cannot
be assumed to contain valid data.

The shared CV schema provides a consistent data contract between
the parser, API, editor, persistence layer and PDF exporter.

### Local Storage Instead of a Database

Local storage was selected because the application does not require
authentication, accounts or cross-device synchronization.

It provides automatic persistence without database infrastructure.

The trade-off is that saved CVs are specific to the current browser
and origin. Clearing browser data removes the saved CV.

### Accessible Experience Reordering

Work experience entries can be reordered using explicit move-up
and move-down controls.

This approach is straightforward to use with a keyboard and on
touchscreen devices without requiring drag-and-drop interactions.

### Locally Bundled Fonts

Noto Sans fonts are bundled with the application rather than fetched
from an external font service during PDF generation.

This provides consistent font availability and Vietnamese character
support while avoiding an external runtime dependency.

### Dependency Compatibility

Node.js 24 was selected to align local development, CI and the
intended production runtime.

ESLint 9 was retained to maintain compatibility with the installed
Next.js ESLint configuration.

Dependencies are installed using `npm ci` to ensure reproducible
installations from the committed lockfile.

## 9. Testing Strategy

The project uses Vitest for automated unit and integration testing.

### Latest Verified Results

| Test category | Passing tests |
| --- | ---: |
| Unit tests | 133 |
| Integration tests | 20 |
| Total | 153 |

All 17 test files passed during the latest local verification.

### Unit Tests

Unit tests cover:

- PDF file validation and text extraction.
- Text normalization and section detection.
- Contact, experience, education, skills and project parsing.
- Date range extraction and date-format validation.
- Complete CV parsing and schema validation.
- Browser storage behavior using mocked local storage.
- PDF filename generation.

### Integration Tests

| Test file | Coverage |
| --- | --- |
| `pdf-to-cv.test.ts` | PDF extraction and structured CV parsing |
| `parse-api.test.ts` | API request validation and response handling |
| `cv-to-pdf.test.ts` | PDF generation and exported content verification |

The API integration tests exercise the Route Handler directly using
Request objects. They do not require a separately running HTTP server.

PDF integration tests use committed synthetic CV fixtures.

### Running Tests

Run all tests:

```bash
npm test
```

Run unit tests:

```bash
npm run test:unit
```

Run integration tests:

```bash
npm run test:integration
```

Run tests in watch mode:

```bash
npm run test:watch
```

Generate a coverage report:

```bash
npm run test:coverage
```

The HTML coverage report is generated in `coverage/`.

### Static Analysis

```bash
npm run lint
npm run typecheck
```

### Manual Verification

The application workflow is also tested manually in the browser,
including CV upload, editing, persistence and PDF export.

Automated browser-based end-to-end testing is a potential future
improvement.

## 10. Continuous Integration and Deployment

### Continuous Integration

GitHub Actions runs the CI workflow on every push and pull request.

The workflow is defined in `.github/workflows/ci.yml`.

```mermaid
flowchart TD
    A[Push or Pull Request] --> B[Checkout Repository]
    B --> C[Set Up Node.js 24]
    C --> D[npm ci]
    D --> E[ESLint]
    E --> F[TypeScript Type Checking]
    F --> G[Unit Tests]
    G --> H[Integration Tests]
    H --> I[Production Build]
    I --> J[Quality Checks Passed]
```

A failed command causes the quality-check job to fail.

### Branch Protection

The `main` branch is protected by GitHub branch protection rules.

The configured rules require:

- Changes to be submitted through pull requests.
- Required CI quality checks to pass before merging.
- Branches to be up to date before merging.
- Administrators to follow the same protection rules.

Force pushes and branch deletion are disabled for `main`.

Mandatory reviewer approval is not enabled because this is an
individual take-home project.

### Branch Protection Verification

Branch protection was tested using a temporary feature branch
containing an intentionally failing unit test.

Both push and pull request CI checks failed, and GitHub disabled
the merge action.

The pull request was closed without merging, and the temporary
branch was deleted.

The main branch remained unchanged, and all 153 legitimate tests
passed again after returning to main.

### Continuous Deployment

The GitHub repository is connected to Vercel.

The production deployment is configured to use the `main` branch,
allowing changes merged into main to trigger production deployments
automatically.

The initial production deployment has been completed successfully.

The production application is available at:

https://resume-studio-sand.vercel.app/

## 11. Privacy and Security

- PDF file size, type and signature are validated before extraction.
- API requests are validated before processing.
- The original uploaded PDF is processed on the user's device.
- Extracted CV text is transmitted to the application API for parsing.
- No external LLM service is used.
- The application does not intentionally persist CV data on the server.
- Edited CV data is stored in the current browser.
- No database credentials or API secrets are required.

Local storage is not encrypted application-level storage and should
not be treated as a secure vault for sensitive information.

Users can remove their saved CV by starting over or clearing the
application's browser storage.

## 12. Known Limitations

- Scanned or image-only PDF documents are not supported because
  OCR is not implemented.
- Rule-based parsing may produce incomplete or inaccurate results
  for complex multi-column CVs and unconventional layouts.
- Section detection depends on recognized heading patterns.
- Experience and education extraction relies on formatting and
  date-related heuristics.
- Date validation checks supported formats rather than all possible
  chronological relationships.
- Saved CV information is limited to the current browser and device.
- Only PDF import and a single PDF export template are supported.
- Automated browser-based end-to-end tests are not included.

The application is designed to assist users in reviewing and editing
extracted CV information rather than guarantee perfect extraction
from every possible resume format.

## 13. Future Improvements

Given additional development time, potential improvements include:

- OCR support for scanned PDF documents.
- More robust parsing of multi-column layouts.
- Additional multilingual section headings and date formats.
- Field-level parsing confidence indicators.
- Additional PDF templates and live document previews.
- DOCX import and export.
- More comprehensive chronological date validation.
- Playwright-based end-to-end and accessibility testing.
- Optional authenticated cross-device persistence.

## 14. AI Usage

ChatGPT was used as a development assistant for architecture planning,
implementation guidance, debugging, testing and documentation.

The development process included reviewing generated suggestions,
correcting incompatible implementations and verifying functionality
through automated tests and manual testing.

Further details and a concrete example of an AI-generated code
correction are documented in [AI_USAGE.md](AI_USAGE.md).

No AI service is required by the running application.

## Author

Nathan Pham

Bachelor of Software Engineering student at RMIT University.

Developed for the VietMentor Software Engineering Intern
take-home assessment.
