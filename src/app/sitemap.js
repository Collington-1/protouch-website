const BASE_URL = "https://protouchwebsiteservices.com";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/projects",
    "/projects/websites",
    "/projects/apps",
    "/contact",
    "/booking",
  ];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
