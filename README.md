# QrYantra

<p align="center">
  <img src="./public/QrYantra.png" alt="QrYantra logo" width="160">
</p>

QrYantra is a client-side QR studio for creating branded QR codes. Customize colours, size, margin, and error correction, add a centre logo, preview changes live, then export as PNG or SVG — all in your browser.

## Features

- Generate QR codes for text or URLs with a live preview
- Adjust size, margin, colors, and error correction
- Add an optional logo overlay to PNG exports
- Download as PNG or SVG, or copy the PNG to the clipboard
- Use light or dark theme
- Generate QR codes in your browser; QR content is not sent to a server

## Getting started

You need Node.js and pnpm installed.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

To create and run a production build:

```bash
pnpm build
pnpm start
```

## Usage

1. Enter text or a URL in the generator.
2. Customize the size, margin, colors, and error correction as needed.
3. Optionally upload a logo. PNG exports include the logo; SVG exports do not.
4. Download the QR code as PNG or SVG, or copy the PNG to the clipboard.

The app stores QR settings, including the entered content, in your browser's local storage. Uploaded logo files are not persisted.

## Tech stack

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [qrcode](https://www.npmjs.com/package/qrcode)
