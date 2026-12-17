export default function sitemap() {
  const baseUrl = "https://ryviom.com";
  const now = new Date();

  const routes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/our-process",
    "/process",
    "/blog",
    "/testimonials",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
