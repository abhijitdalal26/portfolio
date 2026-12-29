import type { Metadata } from "next";
// Canonical origin shared by metadata, robots and the sitemap.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://abhijitdalal.com"
).replace(/\/$/, "");

export function pageMetadata(path: string, title: string, description: string, image = "/og-cover.png?v=2", article = false): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website", siteName: "Abhijit Dalal",
      title, description, url: path, images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", creator: "@abhijitdalal26", title, description, images: [image] },
  };
}
