/*
  Cookie consent for lizlemarchand.com (GDPR / CNIL).
  Nothing that tracks loads until the visitor clicks "Accept":
  - Google Analytics (G-33B3NV9HCR)
  - Meta Pixel (1043769212080573)
  "Refuse" is as easy as "Accept". The choice is remembered for 6 months, then asked again.
  Any element with data-cookie-settings reopens the banner (footer "Cookie settings" link).
  A page can fire one extra Meta event with <body data-pixel-event="Lead">.
*/
(function () {
  var GA_ID = 'G-33B3NV9HCR';
  var PIXEL_ID = '1043769212080573';
  var KEY = 'll-cookie-consent';
  var MAX_AGE_DAYS = 182;
  var loaded = false;

  function readChoice() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (!c || !c.t || (Date.now() - c.t) > MAX_AGE_DAYS * 864e5) return null;
      return c.v === 'granted' || c.v === 'denied' ? c.v : null;
    } catch (e) { return null; }
  }

  function saveChoice(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  function loadTrackers() {
    if (loaded) return;
    loaded = true;

    // Google Analytics
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);

    // Meta Pixel (standard base code)
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
    var extra = document.body && document.body.getAttribute('data-pixel-event');
    if (extra) window.fbq('track', extra);
  }

  function clearTrackerCookies() {
    var names = document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); });
    var host = location.hostname.replace(/^www\./, '');
    names.forEach(function (n) {
      if (/^_ga/.test(n) || /^_fb/.test(n) || /^_gid/.test(n)) {
        ['', host, '.' + host].forEach(function (d) {
          document.cookie = n + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  var css = '' +
    '#ll-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2000;max-width:560px;margin:0 auto;' +
    'background:#FDF8F3;border:1px solid #E8C4BC;border-radius:16px;box-shadow:0 10px 40px rgba(44,24,16,.18);' +
    'padding:1.25rem 1.4rem;font-family:Inter,system-ui,sans-serif;color:#2C1810;font-size:.88rem;line-height:1.6}' +
    '#ll-consent p{margin:0 0 1rem}' +
    '#ll-consent strong{font-family:"Cormorant Garamond",Georgia,serif;font-size:1.2rem;font-weight:600;color:#024144;display:block;margin-bottom:.25rem}' +
    '#ll-consent a{color:#024144;text-decoration:underline}' +
    '#ll-consent .ll-btns{display:flex;gap:.6rem;flex-wrap:wrap}' +
    '#ll-consent button{flex:1 1 140px;font-family:inherit;font-size:.8rem;font-weight:500;letter-spacing:.06em;text-transform:uppercase;' +
    'padding:.8rem 1rem;border-radius:40px;cursor:pointer;border:1.5px solid #024144}' +
    '#ll-consent .ll-yes{background:#024144;color:#fff}' +
    '#ll-consent .ll-no{background:#fff;color:#024144}' +
    '#ll-consent button:focus-visible{outline:2px solid #C70252;outline-offset:2px}';

  function showBanner() {
    if (document.getElementById('ll-consent')) return;
    if (!document.getElementById('ll-consent-css')) {
      var st = document.createElement('style');
      st.id = 'll-consent-css';
      st.textContent = css;
      document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.id = 'll-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML =
      '<p><strong>Cookies, your choice</strong>' +
      'I\'d like to use cookies from Google Analytics and Meta (Facebook and Instagram) to see which pages help you ' +
      'and to show my ads to the right women. They only switch on if you click Accept. ' +
      '<a href="/privacy-policy.html#cookies">Privacy policy</a></p>' +
      '<div class="ll-btns"><button type="button" class="ll-no">Refuse</button>' +
      '<button type="button" class="ll-yes">Accept</button></div>';
    document.body.appendChild(box);
    box.querySelector('.ll-yes').addEventListener('click', function () {
      saveChoice('granted'); box.remove(); loadTrackers();
    });
    box.querySelector('.ll-no').addEventListener('click', function () {
      var wasOn = loaded;
      saveChoice('denied'); box.remove(); clearTrackerCookies();
      if (wasOn) location.reload();
    });
  }

  function init() {
    var choice = readChoice();
    if (choice === 'granted') loadTrackers();
    else if (choice === null) showBanner();
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); showBanner(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
