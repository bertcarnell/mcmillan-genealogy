import path from "node:path";
import { loadLegacySite } from "./lib/legacy.js";

export default function (eleventyConfig) {
  // Images, the GEDCOM download, etc. from the original site in docs/,
  // copied to lower-case paths (see lib/legacy.js).
  const { assets } = loadLegacySite();
  for (const { from, to } of assets) {
    eleventyConfig.addPassthroughCopy({ [from]: to });
  }
  eleventyConfig.addPassthroughCopy({ "site/assets": "assets" });
  eleventyConfig.addWatchTarget("docs/");
  eleventyConfig.addWatchTarget("lib/");

  // {{ "/arb/index.htm" | rel(page.url) }} -> "../arb/index.htm"
  // All links are relative (like the original site), so the site works at
  // https://<user>.github.io/<repo>/, on a custom domain, or opened locally.
  eleventyConfig.addFilter("rel", (target, fromUrl) => {
    const fromDir = fromUrl.endsWith("/") ? fromUrl : path.posix.dirname(fromUrl) + "/";
    let rel = path.posix.relative(fromDir, target);
    if (target.endsWith("/") && rel) rel += "/";
    return rel || "./";
  });

  return {
    dir: { input: "site", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk"],
  };
}
