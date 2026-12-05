/* GramSeba mockup: language, number formatting and small UI helpers (no data leaves the browser). */
(function () {
  var GS = (window.GS = window.GS || {});
  var BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

  GS.lang = (function () {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'bn' || q === 'en') return q;
      var s = localStorage.getItem('gs-lang');
      if (s === 'bn' || s === 'en') return s;
    } catch (e) {}
    return document.documentElement.getAttribute('data-default-lang') || 'bn';
  })();

  GS.t = function (v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return GS.num(String(v));
    return v[GS.lang] != null ? v[GS.lang] : (v.en || v.bn || '');
  };

  GS.num = function (s) {
    s = String(s);
    if (GS.lang !== 'bn') return s;
    return s.replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
  };

  GS.ui = {};
  GS.addStrings = function (obj) { for (var k in obj) GS.ui[k] = obj[k]; };
  GS.s = function (key, vars) {
    var v = GS.ui[key];
    var out = v ? (v[GS.lang] != null ? v[GS.lang] : v.en) : key;
    if (vars) for (var k in vars) out = out.split('{' + k + '}').join(GS.num(vars[k]));
    return out;
  };

  GS.applyI18n = function (root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = GS.s(el.getAttribute('data-i18n'));
    });
    document.documentElement.lang = GS.lang;
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === GS.lang));
    });
  };

  GS.setLang = function (l) {
    GS.lang = l;
    try { localStorage.setItem('gs-lang', l); } catch (e) {}
    GS.applyI18n();
    document.dispatchEvent(new CustomEvent('gs:lang'));
  };

  GS.toast = function (msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(GS._tt);
    GS._tt = setTimeout(function () { el.classList.remove('show'); }, 2600);
  };

  GS.esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  };

  GS.levelInfo = {
    red: { cls: 'red', icon: 'octagon-alert', label: { bn: 'এখনই রেফার করুন', en: 'Refer now' }, short: { bn: 'এখনই রেফার', en: 'Refer now' } },
    yellow: { cls: 'amber', icon: 'triangle-alert', label: { bn: 'ক্লিনিকে দেখান', en: 'Clinic visit' }, short: { bn: 'ক্লিনিক', en: 'Clinic visit' } },
    green: { cls: 'green', icon: 'circle-check', label: { bn: 'বাড়িতে যত্ন', en: 'Home care' }, short: { bn: 'বাড়িতে যত্ন', en: 'Home care' } }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { GS.setLang(b.getAttribute('data-lang')); });
    });
    GS.applyI18n();
  });
})();
