/* RDE Android Back Navigation
   Keep Android Back navigation inside the current RDE page flow.
   Website-owned Back controls continue to use the page's own navigation.
*/
(function () {
  "use strict";

  // Home/category navigation is managed by script.js.
  // Do not add a separate Home guard: it creates an extra history entry
  // between a category and Home, so Android Back cannot return in one step.

  // Tool pages have a dedicated Back link to the Digital Tools category.
  // Use that exact destination so Android's system Back follows the same
  // hierarchy, without changing any tool page or its visible Back button.
  var toolBackLink = document.getElementById("backHome");
  if (
    !toolBackLink ||
    toolBackLink.tagName !== "A" ||
    !/category-digital-tools/i.test(toolBackLink.getAttribute("href") || "")
  ) {
    return;
  }

  var toolsParentUrl = toolBackLink.href;

  // Keep the current tool page as a known state, then add one system-Back
  // guard. The first Android Back returns to this known state; replace it
  // with the Tools category so the previous external page is not revisited.
  var currentState = window.history.state || {};
  window.history.replaceState(
    Object.assign({}, currentState, { rdePage: "tool" }),
    "",
    window.location.href
  );

  function ensureToolGuard() {
    var state = window.history.state;
    if (state && state.rdeAndroidToolBackGuard) return;

    window.history.pushState(
      { rdeAndroidToolBackGuard: true },
      "",
      window.location.href
    );
  }

  if (document.readyState === "complete") {
    ensureToolGuard();
  } else {
    window.addEventListener("load", ensureToolGuard, { once: true });
  }

  window.addEventListener("pageshow", ensureToolGuard);

  window.addEventListener("popstate", function (event) {
    if (event.state && event.state.rdePage === "tool") {
      window.location.replace(toolsParentUrl);
    }
  });
})();
