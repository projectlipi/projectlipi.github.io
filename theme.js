// Light and dark theme. Follows the computer's setting until the visitor picks one with the switch.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lipi-theme'); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function current() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function label(btn) {
    var next = current() === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    btn.title = 'Switch to ' + next + ' theme';
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.theme').forEach(function (btn) {
      label(btn);
      btn.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('lipi-theme', next); } catch (e) {}
        document.querySelectorAll('.theme').forEach(label);
      });
    });
  });
})();
