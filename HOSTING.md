# Hosting QuietLock (HTTPS)

QuietLock's website and optional in-app update metadata are static files. Serve them exclusively over **HTTPS** so both browser downloads and the Android app's strict HTTPS updater work reliably.

## Important: set an absolute HTTPS `apkUrl` before going live

In `public/version.json`, the local development copy uses `"/downloads/QuietLock-1.0.apk"` so it works in `vite dev` and `vite preview`. Before deploying for the Android app's in-app update checker, change `apkUrl` to your full HTTPS URL:

```json
"apkUrl": "https://your-domain.com/downloads/QuietLock-1.0.apk"
```

## Recommended caching headers

| Path | Cache-Control |
| --- | --- |
| `/version.json` | `no-cache, max-age=0, must-revalidate` |
| `/index.html` | `no-cache, max-age=0, must-revalidate` |
| `/assets/*` (Vite hashed bundles) | `public, max-age=31536000, immutable` |
| `/downloads/QuietLock-*.apk` (versioned filenames) | `public, max-age=31536000, immutable` |

Always give each APK a versioned filename (`QuietLock-1.1.0.apk`) so CDN caches never serve an older binary under a new version.

## Option A — Cloudflare Pages

1. Build locally or in CI: `npm ci && npm run build`.
2. Deploy the `dist/` directory.
3. Add a `public/_headers` file:

```text
/version.json
  Cache-Control: no-cache, max-age=0, must-revalidate

/downloads/*
  Content-Type: application/vnd.android.package-archive
  Cache-Control: public, max-age=31536000, immutable
```

4. Ensure Cloudflare enforces HTTPS (Always Use HTTPS enabled).

## Option B — GitHub Pages

1. Publish `dist/` via GitHub Actions (or push `dist/` to `gh-pages`).
2. Keep `Enforce HTTPS` enabled in Repository Settings → Pages.
3. If hosted under a project subpath (e.g. `https://user.github.io/quietlock/`), set `base: '/quietlock/'` in `vite.config.ts` and update `VITE_VERSION_METADATA_URL` or `apkUrl` to match the full HTTPS URL.

## Option C — Netlify

1. Build command: `npm run build` · Publish directory: `dist`.
2. Configure headers in `public/_headers` (same format as Cloudflare Pages above).

## Option D — Self-hosted Nginx

```nginx
server {
    listen 443 ssl http2;
    server_name quietlock.example.org;

    root /var/www/quietlock/dist;
    index index.html;

    location = /version.json {
        add_header Cache-Control "no-cache, max-age=0, must-revalidate";
    }

    location /downloads/ {
        types { application/vnd.android.package-archive apk; }
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Connecting the Android app

Pass your hosted `version.json` HTTPS URL when building signed releases:

```powershell
.\gradlew.bat assembleRelease -PquietlockUpdateUrl=https://your-domain.com/version.json
```
