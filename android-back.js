/* RDE Android Back Navigation
   Keeps website-initiated Back actions inside the site.
   The phone/browser Back action can leave the site from its outermost page.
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
    if (ownBackPending > 0) {
      ownBackPending -= 1;
      return;
    }

    var state = event.state;

    // Homepage category/history entries are internal website navigation.
    if (state && (state.rdePage === "home" ||
                  state.rdePage === "category" ||
                  state.rdeAndroidBackGuard === true)) {
      return;
    }

    // The Islamic section uses its own history state ({ islamicCard: ... }).
    // Returning from an opened card to the section's category list is internal,
    // even though the base Islamic page has a null history state.
    var isIslamicPage = /\/islamic\.html$/i.test(window.location.pathname);
    if (isIslamicPage && window.location.hash === "") {
      return;
    }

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