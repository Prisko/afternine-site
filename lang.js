// Kiest NL of EN: eerst ?lang=, dan eerder gekozen taal, dan de browsertaal.
(function () {
  var param = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('afternine-lang'); } catch (e) {}
  var browser = (navigator.language || 'nl').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en';
  var lang = param === 'en' || param === 'nl' ? param : saved || browser;
  setLang(lang);

  function setLang(l) {
    document.documentElement.lang = l;
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-set-lang') === l ? 'true' : 'false');
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-set-lang]');
    if (!b) return;
    var l = b.getAttribute('data-set-lang');
    try { localStorage.setItem('afternine-lang', l); } catch (err) {}
    setLang(l);
  });
})();
