// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    // Mix rather than append "ee": the production CSS minifier shortens #ffffff to #fff, and "#fffee" is invalid.
    background: "color-mix(in srgb, var(--global-bg-color) 93%, transparent)",
  });
});
