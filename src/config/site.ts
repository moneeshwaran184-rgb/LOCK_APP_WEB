export const SITE_CONFIG = {
  appName: 'QuietLock',
  packageName: 'dev.quietlock',
  versionMetadataUrl: (import.meta.env.VITE_VERSION_METADATA_URL as string | undefined)?.trim() || '/version.json',
  downloadUrlOverride: (import.meta.env.VITE_APK_DOWNLOAD_URL as string | undefined)?.trim() || '',
  sourceCodeUrl: (import.meta.env.VITE_SOURCE_CODE_URL as string | undefined)?.trim() || '',
  defaultMinAndroid: 'Android 8.0+ (API 26)',
};
