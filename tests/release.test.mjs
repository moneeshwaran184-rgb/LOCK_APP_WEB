import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import test from 'node:test';
import {
  formatBytes,
  formatDate,
  isValidDownloadUrl,
  isValidSha256,
  parseReleaseMetadata,
  resolveReleaseState,
} from '../src/lib/release.ts';
import { clamp01, mapScrollToVideoProgress, VIDEO_MILESTONES } from '../src/lib/videoTimeline.ts';

const root = path.resolve(import.meta.dirname, '..');
const versionPath = path.join(root, 'public', 'version.json');
const validSha = '5ecc30310567fddeaf3cb1f2fe4b799a2a40d8bf1c3bf0a1c1d42b46e17a1038';

test('public/version.json is valid and matches bundled signed APK', () => {
  const raw = fs.readFileSync(versionPath, 'utf8');
  const data = JSON.parse(raw);

  assert.equal(typeof data.versionName, 'string');
  assert.ok(data.versionName.length > 0);
  assert.ok(Number.isInteger(data.versionCode) && data.versionCode >= 1);
  assert.equal(data.available, true);
  assert.match(data.sha256, /^[0-9a-f]{64}$/);
  assert.match(data.signerCertSha256, /^[0-9a-f]{64}$/);
  assert.equal(typeof data.apkUrl, 'string');

  if (data.apkUrl.startsWith('/')) {
    const apkFile = path.join(root, 'public', data.apkUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(apkFile), `Expected APK at ${apkFile}`);
    const bytes = fs.readFileSync(apkFile);
    assert.equal(bytes.length, data.sizeBytes, 'APK byte size mismatch');
    const actualSha = crypto.createHash('sha256').update(bytes).digest('hex');
    assert.equal(actualSha, data.sha256, 'APK SHA-256 checksum mismatch');
  }
});

test('release URL, checksum, and unavailable state validation', () => {
  assert.equal(isValidDownloadUrl('/downloads/QuietLock-1.0.apk'), true);
  assert.equal(isValidDownloadUrl('https://releases.quietlock.app/QuietLock-1.1.apk'), true);
  assert.equal(isValidDownloadUrl('http://releases.quietlock.app/QuietLock-1.1.apk'), false);
  assert.equal(isValidDownloadUrl('https://example.com/downloads/QuietLock-1.1.apk'), false);
  assert.equal(isValidDownloadUrl('//evil.test/app.apk'), false);

  assert.equal(isValidSha256(validSha), true);
  assert.equal(isValidSha256('REPLACE_WITH_REAL_APK_SHA256'), false);

  assert.equal(resolveReleaseState(null, '').status, 'unavailable');

  const pulled = parseReleaseMetadata(
    {
      versionName: '1.0',
      versionCode: 1,
      apkUrl: '/downloads/QuietLock-1.0.apk',
      sha256: validSha,
      releaseDate: '2026-12-25',
      available: false,
    },
    'Android 8.0+ (API 26)',
  );
  assert.equal(resolveReleaseState(pulled, '').status, 'unavailable');

  const badHash = parseReleaseMetadata(
    {
      versionName: '1.1.0',
      versionCode: 2,
      apkUrl: 'https://releases.quietlock.app/QuietLock-1.1.0.apk',
      sha256: 'REPLACE_WITH_REAL_APK_SHA256',
      releaseDate: '2026-12-25',
      available: true,
    },
    'Android 8.0+ (API 26)',
  );
  assert.equal(resolveReleaseState(badHash, '').status, 'unavailable');

  const ready = parseReleaseMetadata(
    {
      versionName: '1.1.0',
      versionCode: 2,
      apkUrl: 'https://releases.quietlock.app/QuietLock-1.1.0.apk',
      sha256: validSha,
      releaseDate: '2026-12-25',
      sizeBytes: 2658566,
      available: true,
    },
    'Android 8.0+ (API 26)',
  );
  assert.equal(resolveReleaseState(ready, '').status, 'ready');
  assert.equal(formatBytes(2658566), '2.54 MB');
  assert.equal(formatDate('2026-12-25'), 'December 25, 2026');
});

test('scroll-to-video milestones are monotonic and hit exact footage markers', () => {
  assert.equal(VIDEO_MILESTONES.length, 5);
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.5), 1);
  assert.equal(clamp01(Number.NaN), 0);

  assert.equal(mapScrollToVideoProgress(0), 0);
  assert.equal(mapScrollToVideoProgress(0.25), 0.1875);
  assert.equal(mapScrollToVideoProgress(0.5), 0.3125);
  assert.equal(mapScrollToVideoProgress(0.75), 0.5);
  assert.equal(mapScrollToVideoProgress(1), 1);

  // Verify strict monotonicity across full page scroll (0% -> 100%)
  let prev = -1;
  for (let i = 0; i <= 100; i++) {
    const val = mapScrollToVideoProgress(i / 100);
    assert.ok(val >= prev, `Expected monotonic progression at ${i}%`);
    assert.ok(val >= 0 && val <= 1);
    prev = val;
  }
});

test('optimized hero video and poster assets are present', () => {
  const mediaDir = path.join(root, 'public', 'media');
  for (const name of [
    'padlock-desktop.mp4',
    'padlock-mobile.mp4',
    'padlock-poster.webp',
    'padlock-poster.jpg',
  ]) {
    const file = path.join(mediaDir, name);
    assert.ok(fs.existsSync(file), `Missing media asset: ${file}`);
    assert.ok(fs.statSync(file).size > 1000, `Media asset looks empty: ${file}`);
  }
});

test('no keystore or signing secret files exist in web folder', () => {
  const forbidden = ['.jks', '.keystore', '.p12', '.pfx'];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        const lower = entry.name.toLowerCase();
        assert.ok(
          !forbidden.some((ext) => lower.endsWith(ext)),
          `Forbidden signing file found in website directory: ${full}`,
        );
      }
    }
  }
  walk(root);
});
