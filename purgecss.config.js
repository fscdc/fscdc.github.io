module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  // medium-zoom adds these classes at runtime (its script comes from a CDN, so they never appear in _site)
  safelist: [/^medium-zoom/],
};
