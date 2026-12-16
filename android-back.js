/* RDE Android Back Navigation
   Keeps website-initiated Back actions inside the site.
   The phone/browser Back action can leave the site from its Home state.
*/
(function () {
  "use strict";

  var EXIT_URL_KEY = "rde-external-entry-url";
  var ownBackPending = 0;

  // Remember the external page that opened this visit to the website.
  try {
    var referrer = document.referrer;
    if (referrer) {
      var referrerUrl = new URL(referrer);
      if (referrerUrl.origin !== window.location.origin) {
        sessionStorage.setItem(EXIT_URL_KEY, referrerUrl.href);
      }
    }
  } catch (error) {
    // Continue safely if storage or URL parsing is unavailable.
  }

  // About Us and Privacy Policy need one guard entry for the phone's Back action.
  if (/\/(?:about|privacy)\.html$/i.test(window.location.pathname)) {
    window.history.pushState({ rdeAndroidBackGuard: true }, "", window.location.href);
  }

  // Identify Back actions initiated by the website's own controls.
  var originalBack = window.history.back.bind(window.history);
  window.history.back = function () {
    ownBackPending += 1;
    originalBack();
  };

  window.addEventListener("popstate", function (event) {
    // Do not treat an in-site Back action as a request to leave the website.
    if (ownBackPending > 0) {
      ownBackPending -= 1;
      return;
    }

    // Home/category and About/Privacy guard history entries belong to the site.
    var state = event.state;
    if (state && (state.rdePage === "home" ||
                  state.rdePage === "category" ||
                  state.rdeAndroidBackGuard === true)) {
      return;
    }

    // A phone/browser Back action from the site's outermost entry may leave
    // for the external page that originally opened the website.
    try {
      var exitUrl = sessionStorage.getItem(EXIT_URL_KEY);
      if (exitUrl && new URL(exitUrl).origin !== window.location.origin) {
        window.location.replace(exitUrl);
      }
    } catch (error) {
      // If the saved destination is unavailable, preserve normal browser behavior.
    }
  });
})();
