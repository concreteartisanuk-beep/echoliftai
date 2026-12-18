// Google Analytics 4 with Consent Mode v2 + simple cookie banner.
// Analytics cookies are only set after the visitor accepts. Declining
// (or not choosing) keeps analytics storage denied; GA then receives
// only cookieless, aggregate pings.
(function () {
  'use strict';
  var MEASUREMENT_ID = 'G-9D0P6BP204';
  var CONSENT_KEY = 'cookie-consent';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var choice = null;
  try { choice = localStorage.getItem(CONSENT_KEY); } catch (e) {}

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: choice === 'accepted' ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('js', new Date());
  gtag('config', MEASUREMENT_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(s);

  window.trackEvent = function (name, params) {
    try { gtag('event', name, params || {}); } catch (e) {}
  };

  // Call / WhatsApp click tracking (delegated, no markup changes needed).
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) {
      window.trackEvent('call_click', { link_url: href });
    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
      window.trackEvent('whatsapp_click', { link_url: href });
    }
  });

  if (choice === 'accepted' || choice === 'declined') return;

  function showBanner() {
    if (document.getElementById('cookie-banner')) return;
    var bar = document.createElement('div');
    bar.id = 'cookie-banner';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie consent');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:0 auto;background:#1c1c1c;color:#f4f1eb;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:14px 16px;font:400 14px/1.5 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)';
    bar.innerHTML =
      '<p style="margin:0 0 10px">We use Google Analytics cookies to see how many people visit and what they look at, so we can improve the site. No advertising cookies. See our <a href="/privacy.html" style="color:#fff;text-decoration:underline">privacy page</a>.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button type="button" id="cookie-accept" style="flex:1;min-width:120px;padding:10px 14px;border:0;border-radius:6px;background:#f4f1eb;color:#1c1c1c;font:600 14px system-ui,Arial,sans-serif;cursor:pointer">Accept</button>' +
      '<button type="button" id="cookie-decline" style="flex:1;min-width:120px;padding:10px 14px;border:1px solid rgba(255,255,255,.5);border-radius:6px;background:transparent;color:#f4f1eb;font:600 14px system-ui,Arial,sans-serif;cursor:pointer">Decline</button>' +
      '</div>';
    document.body.appendChild(bar);
    function choose(value) {
      try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
      if (value === 'accepted') {
        gtag('consent', 'update', { analytics_storage: 'granted' });
      }
      bar.remove();
    }
    document.getElementById('cookie-accept').addEventListener('click', function () { choose('accepted'); });
    document.getElementById('cookie-decline').addEventListener('click', function () { choose('declined'); });
  }

  if (document.body) showBanner();
  else document.addEventListener('DOMContentLoaded', showBanner);
})();
