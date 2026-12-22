import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
    // Root-relative links (/about/) get the Pages base path while the site is served from
    // a subfolder (github.io/nrityasakhi-website/); with the custom domain it is just "/".
    eleventyConfig.addPlugin(HtmlBasePlugin);

    eleventyConfig.addPassthroughCopy("src/css");
    eleventyConfig.addPassthroughCopy("src/images");
    eleventyConfig.addPassthroughCopy("src/CNAME");

    const today = () => new Date().toISOString().slice(0, 10);
    // Upcoming = today or later, soonest first; past = most recent first.
    eleventyConfig.addFilter("upcoming", (list) =>
        list.filter((p) => !p.date || p.date >= today()).sort((a, b) => (a.date || "9").localeCompare(b.date || "9")));
    eleventyConfig.addFilter("past", (list) =>
        list.filter((p) => p.date && p.date < today()).sort((a, b) => b.date.localeCompare(a.date)));
    eleventyConfig.addFilter("longDate", (iso) => iso
        ? new Date(iso + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" })
        : "Date to be announced");
    eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

    return {
        dir: { input: "src", output: "_site" },
        pathPrefix: process.env.PATH_PREFIX || "/",
        templateFormats: ["njk"],
        htmlTemplateEngine: "njk",
    };
}
