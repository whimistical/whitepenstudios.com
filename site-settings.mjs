// Set SITE_ORIGIN at build time to supply the authorized public origin.
const value = process.env.SITE_ORIGIN?.trim();
export const publicOrigin = value ? new URL(value).origin : undefined;
if (publicOrigin && !/^https?:\/\//.test(publicOrigin)) {
  throw new Error('SITE_ORIGIN must be an absolute HTTP(S) origin.');
}
export const allowIndexing = Boolean(
  publicOrigin && process.env.ENABLE_INDEXING === 'true',
);
