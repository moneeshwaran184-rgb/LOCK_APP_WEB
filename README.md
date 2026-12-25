# QuietLock Website

Static React + Vite + TypeScript + Tailwind CSS website for downloading the signed **QuietLock** Android APK, reading the installation guide, reviewing the source-accurate privacy policy, and serving `version.json` for QuietLock's optional in-app update checker.

## Development

```powershell
cd "E:\LOCK APP WEB"
npm install
npm run dev
```

## Build & test

```powershell
npm run typecheck
npm run test
npm run build
npm run preview
```

## Configuration

Copy `.env.example` to `.env.local` (optional):

- `VITE_VERSION_METADATA_URL` — defaults to `/version.json`. Point this to an HTTPS URL if you host `version.json` elsewhere.
- `VITE_APK_DOWNLOAD_URL` — optional override for the Download APK button (must be HTTPS or a root-relative path starting with `/`).
- `VITE_SOURCE_CODE_URL` — optional link displayed in the footer.

## Security rules

- Never place `.jks`, `.keystore`, passwords, or signing secrets in this folder.
- Never publish a debug-signed APK as the public release.
- Always update `public/version.json` with the exact SHA-256 checksum and signing certificate fingerprint of the release APK.

See [HOSTING.md](./HOSTING.md) and [RELEASE.md](./RELEASE.md) for deployment and release instructions.
