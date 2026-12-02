/*
 * ESPS Academy promo for the existing ESPS homepage.
 *
 * The homepage is a compiled React app with no source code, so this script adds
 * the Academy promotion from the outside without touching the compiled bundle:
 *   1. an "Academy" link in the header navigation (desktop + mobile menu)
 *   2. an "Explore ESPS Academy" section directly under the Services section
 *
 * To enable it, add this ONE line before </body> in the homepage index.html:
 *   <script src="/academy/academy-promo.js" defer></script>
 * To disable it, remove that line. Nothing else on the homepage changes.
 */
(function () {
  'use strict';
  var SECTION_ID = 'esps-academy-promo';
  var ACADEMY_URL = '/academy/';

  var CSS =
    '#' + SECTION_ID + '{padding:56px 16px;background:linear-gradient(135deg,#103D2B 0%,#176B3A 100%);font-family:inherit}' +
    '#' + SECTION_ID + ' .eap-card{max-width:1080px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:28px;' +
    'background:rgba(255,255,255,.06);border:1px solid rgba(232,184,63,.45);border-radius:20px;padding:32px;color:#fff}' +
    '#' + SECTION_ID + ' .eap-copy{flex:1 1 420px;min-width:0}' +
    '#' + SECTION_ID + ' .eap-kicker{display:inline-block;background:#E8B83F;color:#103D2B;font-weight:800;font-size:13px;' +
    'letter-spacing:.06em;text-transform:uppercase;padding:4px 12px;border-radius:6px;margin:0 0 12px}' +
    '#' + SECTION_ID + ' h2{margin:0 0 10px;font-size:clamp(24px,3vw,34px);font-weight:800;line-height:1.15;color:#fff}' +
    '#' + SECTION_ID + ' p{margin:0 0 10px;color:#dcebe1;font-size:16px;line-height:1.55}' +
    '#' + SECTION_ID + ' .eap-bonus{color:#F7E9BC;font-weight:600;font-size:14px}' +
    '#' + SECTION_ID + ' .eap-side{flex:0 1 280px;display:flex;flex-direction:column;align-items:stretch;gap:12px;text-align:center}' +
    '#' + SECTION_ID + ' .eap-price{font-size:52px;font-weight:800;line-height:1;color:#E8B83F}' +
    '#' + SECTION_ID + ' .eap-price small{font-size:20px;color:#F7E9BC;margin-left:6px}' +
    '#' + SECTION_ID + ' .eap-support{font-weight:700;color:#F7E9BC;text-transform:uppercase;font-size:13px;letter-spacing:.05em;' +
    'border:1px solid rgba(232,184,63,.55);border-radius:999px;padding:6px 12px}' +
    '#' + SECTION_ID + ' .eap-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 24px;' +
    'border-radius:12px;font-weight:800;text-transform:uppercase;letter-spacing:.02em;text-decoration:none;color:#103D2B;' +
    'background:linear-gradient(180deg,#f6d36f,#E8B83F 55%,#d9a52c);box-shadow:0 6px 18px rgba(201,149,32,.35);' +
    'transition:transform .18s ease,box-shadow .18s ease}' +
    '#' + SECTION_ID + ' .eap-btn:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(201,149,32,.45)}' +
    '#' + SECTION_ID + ' .eap-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}' +
    '@media (max-width:640px){#' + SECTION_ID + ' .eap-card{padding:24px 18px}#' + SECTION_ID + ' .eap-side{flex-basis:100%}}' +
    '@media (prefers-reduced-motion:reduce){#' + SECTION_ID + ' .eap-btn{transition:none}}';

  var HTML =
    '<div class="eap-card">' +
    '<div class="eap-copy">' +
    '<p class="eap-kicker">New · ESPS Academy</p>' +
    '<h2 id="' + SECTION_ID + '-title">Explore ESPS Academy</h2>' +
    '<p>Learn three essential household cleaning product formulations through live online Zoom training.</p>' +
    '<p class="eap-bonus">FREE EZKLEAN Linen &amp; Room Spray worth ₱999 for qualifying enrollees this week.</p>' +
    '</div>' +
    '<div class="eap-side">' +
    '<div class="eap-price">₱999<small>ONLY</small></div>' +
    '<div class="eap-support">Includes One Year of Support</div>' +
    '<a class="eap-btn" href="' + ACADEMY_URL + '">Explore Academy</a>' +
    '</div>' +
    '</div>';

  function addStyles() {
    if (document.getElementById(SECTION_ID + '-css')) return;
    var style = document.createElement('style');
    style.id = SECTION_ID + '-css';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function addSection() {
    var services = document.getElementById('services');
    if (!services || document.getElementById(SECTION_ID)) return !!services;
    var section = document.createElement('section');
    section.id = SECTION_ID;
    section.setAttribute('aria-labelledby', SECTION_ID + '-title');
    section.innerHTML = HTML;
    services.insertAdjacentElement('afterend', section);
    return true;
  }

  // Adds "Academy" after every "Services" nav link (desktop and mobile menus).
  function addNavLinks() {
    var links = document.querySelectorAll('header a[href="#services"], nav a[href="#services"]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var next = link.parentElement && link.parentElement.querySelector('a[data-academy-link]');
      if (next || (link.nextElementSibling && link.nextElementSibling.hasAttribute('data-academy-link'))) continue;
      var a = link.cloneNode(false);
      a.setAttribute('href', ACADEMY_URL);
      a.setAttribute('data-academy-link', '');
      a.removeAttribute('aria-current');
      a.textContent = 'Academy';
      link.insertAdjacentElement('afterend', a);
    }
  }

  function apply() {
    addStyles();
    var ok = addSection();
    addNavLinks();
    return ok;
  }

  // The homepage renders with React, which can replace parts of the DOM at any
  // time (e.g. the mobile menu is created when opened). Re-apply on change,
  // at most once per animation frame. apply() is idempotent and cheap.
  function start() {
    apply();
    var queued = false;
    var observer = new MutationObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        apply();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
