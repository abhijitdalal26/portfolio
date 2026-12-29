import manifest from "@/lib/project-images.json";

const images: Record<string, { width: number; height: number; variants: string[] }> = manifest;

// Static hosting has no runtime image optimizer. Keep the original as the
// fallback and highest density option, including for detailed diagrams.
export function ProjectImage({ src, alt, sizes = "(max-width: 800px) 95vw, 760px", fill, top, eager }: {
  src?: string; alt: string; sizes?: string; fill?: boolean; top?: boolean; eager?: boolean;
}) {
  if (!src) return null;
  const image = images[src];
  const srcSet = image?.variants.length
    ? [...image.variants, `${src} ${image.width}w`].join(", ")
    : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src} alt={alt} srcSet={srcSet} sizes={srcSet ? sizes : undefined}
      loading={eager ? "eager" : "lazy"} decoding="async"
      width={image?.width} height={image?.height}
      style={fill
        ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: top ? "top" : "center" }
        : { display: "block", width: "100%", height: "auto" }}
    />
  );
}
