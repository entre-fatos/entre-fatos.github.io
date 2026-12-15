export function withBase(path: string): string {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.replace(/^\/+/, '');
  return `${basePath}/${normalizedPath}`;
}
