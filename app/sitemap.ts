import type { MetadataRoute } from "next";
import { pages, imageUrl, localized, alternateUrls } from "./seo";
import { domain } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(pages).flatMap(([path, { images }]) => [false,true].map(bn=>({
    url: domain + localized(path,bn),
    alternates: { languages: alternateUrls(path) },
    images: images.length ? images.map(imageUrl) : undefined,
  })));
}
