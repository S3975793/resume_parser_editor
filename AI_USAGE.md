
# AI Usage

## Tools Used

- ChatGPT

## How AI Was Used

- Application architecture planning.
- Dependency compatibility troubleshooting.
- CV schema design.
- PDF validation and text extraction implementation.
- Technical explanations and debugging assistance.

## Example of AI-Generated Code Correction

### Original suggestion

Creating a PDF  document proxy using getDocumentProxy() and releasing its resources using 
pdf.destroy().

### Identified issue

During development, I noticed that IntelliJ highlighted the destroy() method as an error.

Running `npx tsc --noEmit` confirmed the TS2339 error: Property 'destroy' does not exist on type
'PDFDocumentProxy$1'.

### Correction

With AI assistance, I replaced the manual document proxy  creation with a direct call to 
extractText(), passing the PDF data as a Uint8Array.

This removed the dependency on the unsupported method
and simplified the implementation.

### Verification

- `npm run lint` passed.
- `npx tsc --noEmit` passed.

Runtime extraction behavior still requires automated testing with PDF fixtures.
