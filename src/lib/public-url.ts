/** Prefix a public-folder path with Vite's base (needed on GitHub Pages). */
export function publicUrl(path: string) {
  const base = import.meta.env.BASE_URL ?? "/";
  const file = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${file}`;
}
