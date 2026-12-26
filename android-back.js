/* RDE Android Back Navigation
   Keep Android Back navigation inside the current RDE page flow.
   Website-owned Back controls continue to use the page's own navigation.
*/
(function () {
  "use strict";

  var path = window.location.pathname;
  var isHomePage = /\/index\.html$/i.test(path) ||
                   /\/RAZA-DIGITAL-EMPIRE\/?$/i.test(path) ||
                   path === "/" ||
                   path === "";

  if (isHomePage) {
    // Keep Android Back on Home instead of returning to an external referrer.
    function ensureHomeGuard() {
      var state = window.history.state;

      if (!state || state.rdePage !== "home" || state.rdeAndroidBackGuard) {
        return;
      }

      window.history.pushState(
        { rdeAndroidBackGuard: true },
        "",
        window.location.href
      );
    }

    // script.js initializes Home/category history before the load event.
    if (document.readyState === "complete") {
      ensureHomeGuard();
    } else {
      window.addEventListener("load", ensureHomeGuard, { once: true });
    }

    window.addEventListener("pageshow", ensureHomeGuard);

    // Re-arm the Home guard after script.js restores the Home view.
    window.addEventListener("popstate", function (event) {
      if (event.state && event.state.rdePage === "home") {
        window.setTimeout(ensureHomeGuard, 0);
      }
    });

    return;
  }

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
