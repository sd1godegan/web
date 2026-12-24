/* SD Negeri 1 Godegan — Silent Website Preloader · v105 */
(function () {
  'use strict';
  if (!document.documentElement.classList.contains('gd-welcome-active')) return;
  if (window.__gdPreloadStarted) return;
  window.__gdPreloadStarted = true;

  var API = 'https://script.google.com/macros/s/AKfycbykLU92VwPj4hzSHx1M9pyarGMqMraD5vmTljvRWy1Q70PsQ6iF0rF_MHkh4ghOjfw/exec';
  var HOME_KEY = 'gd_home_v1';
  var HOME_TTL = 300000;      // 5 menit (selaras app.js)
  var BANNER_KEY = 'gd_banners_v1';
  var BANNER_TTL = 600000;    // 10 menit (selaras app.js)

  function isFresh(key, ttl) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return false;
      var obj = JSON.parse(raw);
      return !!(obj && obj.t && obj.d && (Date.now() - obj.t) < ttl);
    } catch (e) { return false; }
  }

  function saveCache(key, data) {
    try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data })); } catch (e) {}
  }

  function runSilentPreload() {
    if (!window.fetch) return;
    if (!isFresh(HOME_KEY, HOME_TTL) && !window.__gdHomeEarlyFetch) {
      try {
        var homePromise = fetch(API + '?action=publicHome', {
          method: 'GET', mode: 'cors', credentials: 'omit', cache: 'default'
        });
        window.__gdHomeEarlyFetch = homePromise;
        homePromise.then(function (r) { return r.clone().json(); }).then(function (d) {
          if (d && d.ok && d.stats) saveCache(HOME_KEY, d);
        }).catch(function () {});
      } catch (e) {}
    }
    if (!isFresh(BANNER_KEY, BANNER_TTL)) {
      try {
        fetch(API + '?action=publicBanners', {
          method: 'GET', mode: 'cors', credentials: 'omit', cache: 'default'
        }).then(function (r) { return r.json(); }).then(function (d) {
          if (d && d.ok) saveCache(BANNER_KEY, d);
        }).catch(function () {});
      } catch (e) {}
    }
  }

  if (window.requestIdleCallback) {
    window.requestIdleCallback(runSilentPreload, { timeout: 1200 });
  } else {
    setTimeout(runSilentPreload, 250);
  }
})();
