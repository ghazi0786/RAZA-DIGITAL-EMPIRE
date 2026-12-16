/* RDE Android Back Navigation
   Keeps the website's own Back buttons working while allowing the phone's
   system Back button to leave the site instead of stepping through
   every internal page visit.
*/
(function () {
  "use strict";

  var EXIT_URL_KEY = "rde-external-entry-url";
  var ownBackPending = 0;

  // Remember the external page that opened this visit to the website.
  // Refresh the saved destination if the user later re-enters from another
  // external page in the same browser tab.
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

  // About Us and Privacy Policy are full-page documents without their own
  // in-page Back controls. Add one guard entry so the phone's Back action
  // is caught on these pages instead of returning through older site visits.
  if (/\/(?:about|privacy)\.html$/i.test(window.location.pathname)) {
    window.history.pushState({ rdeAndroidBackGuard: true }, "", window.location.href);
  }

  // Mark only history.back() calls initiated by the website's own controls.
  // Their existing popstate handlers will continue to manage in-site Back.
  var originalBack = window.history.back.bind(window.history);
  window.history.back = function () {
    ownBackPending += 1;
    originalBack();
  };

  window.addEventListener("popstate", function () {
    if (ownBackPending > 0) {
      ownBackPending -= 1;
      return;
    }

    // A phone/browser Back action should return to the external entry page.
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
