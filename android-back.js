/* RDE Android Back Navigation
   Keep Android Back navigation inside the current RDE page flow.
   Website-owned Back controls continue to use the page's own history.
*/
(function () {
  "use strict";

  var path = window.location.pathname;
  var isHomePage = /\/index\.html$/i.test(path) ||
                   /\/RAZA-DIGITAL-EMPIRE\/?$/i.test(path) ||
                   path === "/" ||
                   path === "";

  if (!isHomePage) return;

  // Place one guard immediately after the real Home state.
  // Do not add it while a category detail state is active.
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

  // script.js initializes the Home/category history before this load event.
  if (document.readyState === "complete") {
    ensureHomeGuard();
  } else {
    window.addEventListener("load", ensureHomeGuard, { once: true });
  }

  // Recheck after a page is restored from the browser's back-forward cache.
  window.addEventListener("pageshow", ensureHomeGuard);

  // When Android Back reaches Home, put the guard back after the page's
  // own popstate handler has finished restoring the Home view.
  window.addEventListener("popstate", function (event) {
    if (event.state && event.state.rdePage === "home") {
      window.setTimeout(ensureHomeGuard, 0);
    }
  });

  // Intentionally do not override history.back(): the website's own
  // Back buttons must still move through category levels normally.
})();