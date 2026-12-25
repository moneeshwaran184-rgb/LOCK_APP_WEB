export interface PreviousRelease {
  versionName: string;
  versionCode: number;
  apkUrl: string;
  sha256: string;
  releaseDate: string;
  sizeBytes?: number;
}

export interface ReleaseMetadata {
  versionName: string;
  versionCode: number;
  apkUrl: string;
  sha256: string;
  sizeBytes?: number;
  minAndroid: string;
  releaseDate: string;
  releaseNotes: string;
  available: boolean;
  signerCertSha256?: string;
  previousReleases: PreviousRelease[];
}

export interface ResolvedReleaseState {
  status: 'loading' | 'ready' | 'unavailable';
  release: ReleaseMetadata | null;
  downloadUrl: string | null;
  unavailableReason: string | null;
}

const SHA256_RE = /^[0-9a-fA-F]{64}$/;
const PLACEHOLDER_HOSTS = new Set(['example.com', 'www.example.com']);

export function isValidDownloadUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    if (PLACEHOLDER_HOSTS.has(url.hostname.toLowerCase())) return false;
    return !url.hostname.toLowerCase().endsWith('.example.com');
  } catch {
    return false;
  }
}

export function isValidSha256(value: string): boolean {
  return SHA256_RE.test(value.trim());
}

export function formatBytes(bytes?: number): string {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return 'Unknown size';
  const mib = bytes / (1024 * 1024);
  if (mib >= 1) return `${mib.toFixed(2)} MB`;
  const kib = bytes / 1024;
  return `${Math.round(kib)} KB`;
}

export function formatDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate || 'Not specified';
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function parseReleaseMetadata(data: unknown, defaultMinAndroid: string): ReleaseMetadata | null {
  if (!data || typeof data !== 'object') return null;
  const obj = data as Record<string, unknown>;
  const versionName = typeof obj.versionName === 'string' ? obj.versionName.trim() : '';
  const versionCode = typeof obj.versionCode === 'number' && Number.isInteger(obj.versionCode) && obj.versionCode >= 1
    ? obj.versionCode
    : 0;
  const apkUrl = typeof obj.apkUrl === 'string' ? obj.apkUrl.trim() : '';
  const sha256 = typeof obj.sha256 === 'string' ? obj.sha256.trim().toLowerCase() : '';
  const releaseDate = typeof obj.releaseDate === 'string' ? obj.releaseDate.trim() : '';
  const releaseNotes = typeof obj.releaseNotes === 'string' ? obj.releaseNotes.trim() : '';
  const minAndroid = typeof obj.minAndroid === 'string' && obj.minAndroid.trim()
    ? obj.minAndroid.trim()
    : defaultMinAndroid;
  const sizeBytes = typeof obj.sizeBytes === 'number' && Number.isFinite(obj.sizeBytes) && obj.sizeBytes > 0
    ? obj.sizeBytes
    : undefined;
  const available = typeof obj.available === 'boolean' ? obj.available : true;
  const signerCertSha256 = typeof obj.signerCertSha256 === 'string' && isValidSha256(obj.signerCertSha256)
    ? obj.signerCertSha256.trim().toLowerCase()
    : undefined;

  if (!versionName || !versionCode) return null;

  const previousReleases: PreviousRelease[] = Array.isArray(obj.previousReleases)
    ? obj.previousReleases.flatMap((entry) => {
        if (!entry || typeof entry !== 'object') return [];
        const r = entry as Record<string, unknown>;
        const pvName = typeof r.versionName === 'string' ? r.versionName.trim() : '';
        const pvCode = typeof r.versionCode === 'number' && Number.isInteger(r.versionCode) && r.versionCode >= 1
          ? r.versionCode
          : 0;
        const pUrl = typeof r.apkUrl === 'string' ? r.apkUrl.trim() : '';
        const pSha = typeof r.sha256 === 'string' ? r.sha256.trim().toLowerCase() : '';
        const pDate = typeof r.releaseDate === 'string' ? r.releaseDate.trim() : '';
        const pSize = typeof r.sizeBytes === 'number' && Number.isFinite(r.sizeBytes) && r.sizeBytes > 0
          ? r.sizeBytes
          : undefined;
        if (!pvName || !pvCode || !isValidDownloadUrl(pUrl) || !isValidSha256(pSha)) return [];
        return [{ versionName: pvName, versionCode: pvCode, apkUrl: pUrl, sha256: pSha, releaseDate: pDate, sizeBytes: pSize }];
      })
    : [];

  return {
    versionName,
    versionCode,
    apkUrl,
    sha256,
    sizeBytes,
    minAndroid,
    releaseDate,
    releaseNotes,
    available,
    signerCertSha256,
    previousReleases,
  };
}

export function resolveReleaseState(
  metadata: ReleaseMetadata | null,
  downloadUrlOverride: string,
): ResolvedReleaseState {
  if (!metadata) {
    return {
      status: 'unavailable',
      release: null,
      downloadUrl: null,
      unavailableReason: 'Release information is temporarily unavailable. Check back after a signed release is published.',
    };
  }

  const candidateUrl = downloadUrlOverride.trim() || metadata.apkUrl;

  if (!metadata.available) {
    return {
      status: 'unavailable',
      release: metadata,
      downloadUrl: null,
      unavailableReason: 'Download is unavailable until a signed release APK is uploaded.',
    };
  }

  if (!isValidDownloadUrl(candidateUrl)) {
    return {
      status: 'unavailable',
      release: metadata,
      downloadUrl: null,
      unavailableReason: 'A valid HTTPS or hosted release APK URL has not been configured yet.',
    };
  }

  if (!isValidSha256(metadata.sha256)) {
    return {
      status: 'unavailable',
      release: metadata,
      downloadUrl: null,
      unavailableReason: 'The release SHA-256 checksum has not been published yet.',
    };
  }

  return {
    status: 'ready',
    release: metadata,
    downloadUrl: candidateUrl,
    unavailableReason: null,
  };
}
