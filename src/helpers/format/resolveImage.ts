export function resolveImage(
  image: string | null,
  fallback: string,
  baseUrl: string
) {
  if (!image) return fallback;
  if (image.startsWith("http")) return image;
  if (image.startsWith("/")) return image;
  return `${baseUrl}/${image}`;
}
