/**
 * Membuat URL internal yang sadar `base` (situs yang dipasang di subfolder).
 * Tautan eksternal, anchor (#), tel:, mailto: dikembalikan apa adanya.
 */
export function url(path: string): string {
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(path)) return path;
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');
  const bersih = path.replace(/^\/+/, '');
  return `${base}/${bersih}`;
}
