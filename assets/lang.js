// English / Burmese switch. Default: Burmese if the browser prefers it, otherwise English. The choice is remembered.
(function () {
  var KEY = 'gdp-site-lang';
  var btn = document.getElementById('lang');
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var lang = saved || ((navigator.language || '').toLowerCase().indexOf('my') === 0 ? 'my' : 'en');

  function apply(l) {
    document.documentElement.lang = l;
    var els = document.querySelectorAll('[data-l]');
    for (var i = 0; i < els.length; i++) els[i].hidden = els[i].getAttribute('data-l') !== l;
    if (btn) btn.textContent = l === 'my' ? 'English' : 'မြန်မာ';
  }
  apply(lang);
  if (btn) btn.addEventListener('click', function () {
    lang = lang === 'my' ? 'en' : 'my';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  });
})();
