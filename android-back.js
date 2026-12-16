/* RDE Android Back Navigation
   Keeps website's own Back buttons working while allowing the phone's
   system Back button to leave the site instead of stepping through
   every internal page visit.
*/
(function () {
  "use strict";

  var EXIT_URL_KEY = "rde-external-entry-url";
  var ownBackRequested = false;

  // Remember the first external page that opened this website in this tab.
  try {
    var referrer = document.referrer;
    if (referrer) {
      var referrerUrl = new URL(referrer);
      if (referrerUrl.origin !== window.location.origin &&
          !sessionStorage.getItem(EXIT_URL_KEY)) {
        sessionStorage.setItem(EXIT_URL_KEY, referrerUrl.href);
      }
    }
  } catch (error) {
    // Continue safely if storage or URL parsing is unavailable.
  }

  // Mark history.back() calls made by the website's own Back controls.
  // Those should continue to use the existing in-site navigation logic.
  var originalBack = window.history.back.bind(window.history);
  window.history.back = function () {
    ownBackRequested = true;
    originalBack();
  };

  window.addEventListener("popstate", function () {
    if (ownBackRequested) {
      ownBackRequested = false;
      return;
    }

    // A phone/browser Back action should leave the site in one step.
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
