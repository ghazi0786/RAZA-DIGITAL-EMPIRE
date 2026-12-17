/* RDE Android Back Navigation
   Keep Android Back navigation inside the current RDE page flow.
   In-page category navigation is handled by each page's own history.
*/
(function () {
  "use strict";

  var path = window.location.pathname;
  var isHomePage = /\/index\.html$/i.test(path) ||
                   /\/RAZA-DIGITAL-EMPIRE\/?$/i.test(path) ||
                   path === "/" ||
                   path === "";

  // Add a guard after the homepage's normal Home history entry.
  function addHomeGuard() {
    if (!isHomePage || window.location.hash !== "") return;

    var state = window.history.state;
    if (state && state.rdePage === "home" && !state.rdeAndroidBackGuard) {
      window.history.pushState(
        { rdeAndroidBackGuard: true },
        "",
        window.location.href
      );
    }
  }

  // Wait until the homepage script has initialized its history state.
  if (document.readyState === "complete") {
    addHomeGuard();
  } else {
    window.addEventListener("load", addHomeGuard, { once: true });
  }

  // Do not intercept history.back(): website-owned Back buttons must
  // continue to move back exactly one in-page step.
  window.addEventListener("popstate", function (event) {
    if (!isHomePage) return;

    // When Android Back reaches the Home entry, restore the guard.
    if (event.state && event.state.rdePage === "home") {
      window.history.pushState(
        { rdeAndroidBackGuard: true },
        "",
        window.location.href
      );
    }
  });
})();