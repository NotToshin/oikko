import { domain, links } from "./site";
export default function sitemap() {
  return [
    "/",
    ...links.map(([, path]) => path).filter((path) => !path.includes("#")),
  ].map((path) => ({ url: domain + path }));
}
