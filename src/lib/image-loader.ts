import type { ImageLoaderProps } from "next/image";
import widths from "./image-widths.json";

// Next supplies the candidate width. Use the nearest larger original-derived
// WebP and cap the request at native resolution for small client renders.
const manifest: Record<string, number[]> = widths;
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (src === "/images/brand/logo.svg") return src;
  const sizes = manifest[src];
  if (!Array.isArray(sizes))
    throw new Error("Unknown local image. Run npm run images for " + src);
  const variant = sizes.find((size) => size >= width);
  return !variant || variant === sizes[sizes.length - 1]
    ? src
    : src.replace("/images/", "/images/responsive/" + variant + "/");
}
