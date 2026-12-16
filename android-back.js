/* RDE Android Back Navigation
   Prevents Android Back from unexpectedly exiting the RDE homepage.
   Website-owned Back controls and each page's own history remain in control.
*/
(function () {
  "use strict";

  var ownBackPending = 0;
  var isHomePage = /\/index\.html$/i.test(window.location.pathname) ||
                   window.location.pathname === "/" ||
                   window.location.pathname === "";

  // Add a guard after the homepage's normal Home history entry.
  // Category Back can still return to Home before this guard is reached.
  if (isHomePage && window.location.hash === "" &&
      window.history.state && window.history.state.rdePage === "home") {
    window.history.pushState(
      { rdeAndroidBackGuard: true },
      "",
      window.location.href
    );
  }

  // Track Back calls made by the website's own controls.
  var originalBack = window.history.back.bind(window.history);
  window.history.back = function () {
    ownBackPending += 1;
    originalBack();
  };

  window.addEventListener("popstate", function (event) {
    if (ownBackPending > 0) {
      ownBackPending -= 1;
      return;
    }

    // If Android Back reaches the homepage entry, restore the guard
    // rather than allowing the browser to leave the website.
    if (isHomePage && event.state && event.state.rdePage === "home") {
      window.history.pushState(
        { rdeAndroidBackGuard: true },
        "",
        window.location.href
      );
    }

    // Do not redirect to an external referrer. Other pages retain
    // their normal browser history behavior.
  });
})();