// Lipi's social media links. To add or change an account, paste its full link between the quotes.
// Accounts left empty are hidden on the live website.
var LIPI_SOCIAL = [
  { name: 'Instagram', url: '' },
  { name: 'X', url: '' },
  { name: 'LinkedIn', url: '' },
  { name: 'YouTube', url: '' },
  { name: 'Facebook', url: '' },
  { name: 'GitHub', url: 'https://github.com/projectlipi' }
];

(function () {
  var icons = {
    Instagram: '<rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/>',
    X: '<path d="M3.5 3.5h4.6l12.4 17h-4.6z" fill="currentColor"/><path d="M20 3.5 13.4 11M10.6 13 4 20.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    LinkedIn: '<rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="currentColor"/><circle cx="7.6" cy="7.6" r="1.6" fill="var(--paper)"/><path d="M7.6 10.6v6.6M11.4 17.2v-6.6M11.4 13.4c0-1.7 1.2-2.9 2.7-2.9s2.5 1 2.5 2.9v3.8" fill="none" stroke="var(--paper)" stroke-width="2.2" stroke-linecap="round"/>',
    YouTube: '<rect x="1.8" y="5" width="20.4" height="14" rx="4.2" fill="currentColor"/><path d="m10 9 5.2 3-5.2 3z" fill="var(--paper)"/>',
    Facebook: '<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M13.3 21.8V14h2.4l.4-2.9h-2.8V9.4c0-.8.3-1.4 1.4-1.4h1.5V5.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.8v2H8V14h2.4v7.6z" fill="var(--paper)"/>',
    GitHub: '<path transform="translate(2 2) scale(1.25)" fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>'
  };
  // On the live site, empty accounts are hidden. In previews they show faded, so the layout can be checked.
  var live = location.hostname === 'projectlipi.github.io';
  var list = LIPI_SOCIAL.filter(function (s) { return icons[s.name] && (s.url || !live); });
  document.querySelectorAll('[data-social]').forEach(function (box) {
    if (!list.length) { (box.closest('[data-social-wrap]') || box).hidden = true; return; }
    var labels = box.hasAttribute('data-labels');
    box.innerHTML = list.map(function (s) {
      var svg = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[s.name] + '</svg>';
      var text = labels ? '<span>' + s.name + '</span>' : '';
      if (!s.url) return '<span class="soc empty" title="' + s.name + ': link not added yet">' + svg + text + '</span>';
      return '<a class="soc" href="' + s.url + '" target="_blank" rel="noopener" aria-label="Lipi on ' + s.name + '">' + svg + text + '</a>';
    }).join('');
  });
})();
