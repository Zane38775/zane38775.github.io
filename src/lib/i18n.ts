export type Lang = 'en' | 'zh';

export const PAIRED_EN_PATHS = [
  '/',
  '/viboo/',
  '/about/',
  '/resume/',
  '/work/canine-collar/',
  '/work/desk-lamp/',
  '/work/point-cloud-volume/',
  '/work/folding-bike-electronics/',
] as const;

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  if (pathname.endsWith('.html')) return pathname;
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function toEnPath(pathname: string): string {
  const norm = normalizePath(pathname);
  if (norm === '/zh/') return '/';
  if (norm.startsWith('/zh/')) return norm.slice(3);
  return norm;
}

export function toZhPath(pathname: string): string {
  const en = toEnPath(pathname);
  if (en === '/') return '/zh/';
  return `/zh${en}`;
}

export function getPairedAlternates(canonicalPath: string): { enPath: string; zhPath: string } | null {
  const enPath = toEnPath(canonicalPath);
  if ((PAIRED_EN_PATHS as readonly string[]).includes(enPath)) {
    return {
      enPath,
      zhPath: toZhPath(enPath),
    };
  }
  return null;
}

export function getSwitchHref(currentPath: string, lang: Lang): string {
  const norm = normalizePath(currentPath);
  const alternates = getPairedAlternates(norm);
  if (alternates) {
    return lang === 'zh' ? alternates.enPath : alternates.zhPath;
  }
  return lang === 'zh' ? '/' : '/zh/';
}
