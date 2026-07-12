const BASE_URL = "https://protouchwebsiteservices.com";

export default function sitemap() {
  const routes = ["", "/about", "/projects", "/contact"];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
