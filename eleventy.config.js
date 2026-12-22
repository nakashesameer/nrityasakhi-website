export default function (eleventyConfig) {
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
        templateFormats: ["njk"],
        htmlTemplateEngine: "njk",
    };
}
