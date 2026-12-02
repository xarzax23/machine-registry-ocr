# Machine register · nameplate OCR

A focused demo of the intake workflow for active industrial machines. The implementation uses Tesseract.js to read a nameplate and extracts the serial number, model, year, and electrical ratings as proposed fields. The output is marked for human review.

## Run locally

Requires Node.js 20 or later.

    npm ci
    npm test
    npm run demo

The first OCR run may download English recognition data. Image recognition itself runs locally. The bundled fixture is a fabricated plate and contains no plant or asset information.

This technical extract covers nameplate recognition and field extraction. The internal web API, asset inventory, uploads, and unfinished maintenance-management prototype are outside its scope.
