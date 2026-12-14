import type { MetadataRoute } from "next";
import { pages, imageUrl } from "./seo";
import { domain } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(pages).map(([path, { images }]) => ({
    url: domain + path,
    images: images.length ? images.map(imageUrl) : undefined,
  }));
}
