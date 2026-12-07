import type { ImageLoaderProps } from "next/image";

const SANITY_CDN = "https://cdn.sanity.io/";

/**
 * Next.js image loader that lets Sanity's image CDN do the resizing.
 *
 * Without this, every `next/image` request goes through Vercel's
 * `/_next/image` optimizer, which re-encodes an image Sanity already resized
 * and counts as a billable Image Transformation for each width/quality combo.
 * Here each `srcset` entry points straight at cdn.sanity.io with `w`/`q` set,
 * so the image is encoded once and Vercel does no transformations.
 */
export default function sanityImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  if (!src.startsWith(SANITY_CDN)) return src;

  const url = new URL(src);
  const params = url.searchParams;

  // Serve plain SVGs (e.g. the fallback logo) untouched, matching what the
  // default loader does; SVGs requested with an explicit `fm` still resize.
  if (url.pathname.endsWith(".svg") && !params.has("fm")) return src;

  // Next.js picks the width per srcset entry, so drop any fixed box/DPR
  // baked into the source URL. `fit=max` keeps the aspect ratio and never
  // upscales past the original.
  params.delete("h");
  params.delete("dpr");
  params.set("w", String(width));
  if (quality) params.set("q", String(quality));
  if (!params.has("fit")) params.set("fit", "max");
  if (!params.has("auto")) params.set("auto", "format");

  return url.toString();
}
