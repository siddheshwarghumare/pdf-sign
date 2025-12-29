import { http, HttpResponse } from "msw";

export const handlers = [
    http.post('/api/sign-pdf', async ({ request }) => {
        try {
            const formData = await request.formData();
            const pdfFile = formData.get('pdf');

            if (pdfFile instanceof Blob && pdfFile.type === 'application/pdf') {
                console.log(`Received file for signing: ${pdfFile.name || 'unnamed'} (${pdfFile.size} bytes)`);

                return new HttpResponse(pdfFile, {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/pdf',
                        'Content-Disposition': 'attachment; filename="signed_document.pdf"',
                    },
                });
            } else {
                return HttpResponse.json(
                    { success: false, message: 'Invalid file or file type' },
                    { status: 400 }
                );
            }
        } catch (error) {
            console.error('Error processing PDF upload in MSW:', error);
            return HttpResponse.json(
                { success: false, message: 'Failed to process request' },
                { status: 500 }
            );
        }
    }),
];