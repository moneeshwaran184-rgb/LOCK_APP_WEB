# Publishing a New QuietLock Release

Follow these steps whenever you ship a new version of QuietLock. Never commit `.jks` or `.keystore` files, keystore passwords, or debug APKs to the website.

## 1. Bump version in Android project

Edit `E:\APP_LOCK_ALTERNATIVE\app\build.gradle.kts`:

- Increase `versionCode` by 1 (integer; Android compares this to detect updates).
- Update `versionName` (e.g. `"1.1.0"`).

## 2. Build the signed release APK

Use your **existing** release signing key so existing users can upgrade without losing their PIN, locked apps, or settings. Pass your hosted `version.json` HTTPS URL:

```powershell
cd "E:\APP_LOCK_ALTERNATIVE"
.\gradlew.bat testDebugUnitTest assembleRelease -PquietlockUpdateUrl=https://your-domain.com/version.json
```

Sign using Android Studio's **Generate Signed App Bundle / APK** or your local Gradle signing config (never store passwords in tracked files).

## 3. Verify the APK signature & checksum

```powershell
$apk = "E:\APP_LOCK_ALTERNATIVE\app\release\app-release.apk"

# Compute SHA-256 checksum (lowercase for version.json)
(Get-FileHash -Path $apk -Algorithm SHA256).Hash.ToLower()

# Exact byte size
(Get-Item -Path $apk).Length

# Verify public signing certificate matches previous release
& "$env:LOCALAPPDATA\Android\Sdk\build-tools\35.0.0\apksigner.bat" verify --print-certs $apk
```

Confirm the `Signer #1 certificate SHA-256 digest` matches `3ad5fdda9f1eb488f5fcbc0e6c04037abe83944cbf4f3a89113b8b2b28c0d3d8` (the v1.0 release certificate). QuietLock's in-app updater rejects any APK signed by a different certificate.

## 4. Copy the versioned APK to the website

Use a versioned filename and keep previous releases in `public/downloads/` if you want rollback links:

```powershell
Copy-Item $apk "E:\LOCK APP WEB\public\downloads\QuietLock-1.1.0.apk"
```

## 5. Update `public/version.json`

Move the old release into `previousReleases` (optional) and update the top-level fields:

```json
{
  "versionName": "1.1.0",
  "versionCode": 2,
  "apkUrl": "https://your-domain.com/downloads/QuietLock-1.1.0.apk",
  "sha256": "<64-char-lowercase-sha256-from-step-3>",
  "sizeBytes": 2700000,
  "minAndroid": "Android 8.0+ (API 26)",
  "releaseDate": "2027-01-15",
  "releaseNotes": "Short summary of what changed.",
  "available": true,
  "signerCertSha256": "3ad5fdda9f1eb488f5fcbc0e6c04037abe83944cbf4f3a89113b8b2b28c0d3d8",
  "previousReleases": [
    {
      "versionName": "1.0",
      "versionCode": 1,
      "apkUrl": "https://your-domain.com/downloads/QuietLock-1.0.apk",
      "sha256": "5ecc30310567fddeaf3cb1f2fe4b799a2a40d8bf1c3bf0a1c1d42b46e17a1038",
      "sizeBytes": 2658566,
      "releaseDate": "2026-12-25"
    }
  ]
}
```

## 6. Build and deploy the website

```powershell
cd "E:\LOCK APP WEB"
npm run typecheck
npm run test
npm run build
```

Upload `dist/` to your HTTPS host. The website automatically displays the new version, release date, file size, SHA-256 checksum, release notes, and download link from `version.json`.

## Disabling downloads temporarily

If you ever need to pull a release, set `"available": false` in `public/version.json`. The website will cleanly display an unavailable message until a new signed APK is published.
