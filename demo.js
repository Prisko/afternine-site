// Speelt in de telefoon voor hoe de app werkt: avond kiezen, feestje kiezen, "Ik ga".
(function () {
  var phone = document.querySelector('.phone');
  if (!phone) return;
  var finger = phone.querySelector('.finger');
  var buttons = document.querySelectorAll('[data-step]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null, i = 0;

  var seq = [
    { state: 0, step: 1, finger: null, wait: 1100 },
    { finger: '.c-weekend', wait: 700 },
    { tap: true, state: 1, wait: 1700 },
    { step: 2, finger: '.ev.pick', wait: 800 },
    { tap: true, state: 2, wait: 1600 },
    { step: 3, finger: '.go-btn', wait: 800 },
    { tap: true, state: 3, wait: 2800 },
    { finger: null, wait: 600 }
  ];

  function setStep(n) {
    for (var k = 0; k < buttons.length; k++) {
      var on = +buttons[k].getAttribute('data-step') === n;
      buttons[k].classList.toggle('is-active', on);
      buttons[k].setAttribute('aria-current', on ? 'step' : 'false');
    }
  }

  function moveFinger(sel) {
    if (!sel) { finger.classList.remove('show'); return; }
    var t = phone.querySelector(sel).getBoundingClientRect();
    var p = phone.getBoundingClientRect();
    var k = p.width / phone.offsetWidth;
    var x = (t.left - p.left + t.width * (sel === '.ev.pick' ? 0.62 : 0.5)) / k;
    var y = (t.top - p.top + t.height * 0.55) / k;
    finger.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    finger.classList.add('show');
  }

  function run() {
    var s = seq[i];
    if (s.step) setStep(s.step);
    if ('finger' in s) moveFinger(s.finger);
    if (s.tap) {
      finger.classList.remove('tap'); void finger.offsetWidth; finger.classList.add('tap');
    }
    if ('state' in s) phone.setAttribute('data-state', s.state);
    i = (i + 1) % seq.length;
    timer = setTimeout(run, s.wait);
  }

  function jump(n) {
    clearTimeout(timer);
    finger.classList.remove('show');
    phone.setAttribute('data-state', n);
    setStep(n);
    if (!reduce) {
      i = [0, 3, 5, 7][n];
      timer = setTimeout(run, 5000);
    }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (b) jump(+b.getAttribute('data-step'));
  });

  if (reduce) { phone.setAttribute('data-state', 3); setStep(3); }
  else run();
})();
