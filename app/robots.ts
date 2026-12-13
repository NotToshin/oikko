import { domain } from "./site";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: domain + "/sitemap.xml",
  };
}
