# Corporate Edge Academy website

A simple responsive React website for Corporate Edge Academy.

## Requirements
- Node.js 18 or later
- npm

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite (usually http://localhost:5173).

## Build for deployment
Run `npm run build`. The production website will be generated in the `dist` folder.

## Personalise before publishing
- Founder photo: `src/assets/founder.webp`
- Academy logo: `src/assets/logo.webp`
- WhatsApp number: edit `phoneNumber` near the top of `src/App.jsx`. Use country code and digits only, for example `91XXXXXXXXXX`.
- Add the official email address, phone number and institute location in the Contact section of `src/App.jsx`.
- Review course descriptions and replace any text that does not match your actual programmes.

## Deploy
Import this folder's Git repository into Vercel, use `npm run build` as the build command and `dist` as the output directory.
