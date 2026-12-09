/*
  Theme switcher: Light, Dark or System. Adapted from the mildlydiverting.com
  design system's ThemeToggle (md-design-system/src/demo-assets/bundle.js).

  "System" simply removes data-theme, so the page follows the visitor's
  computer via color-scheme and light-dark() in the CSS — no media-query
  listener needed. The choice is kept in localStorage; a one-line script in
  <head> applies it before first paint.
*/
(function () {
  var KEY = 'md_theme';
  var root = document.documentElement;
  var el = document.getElementById('theme-toggle');
  if (!el) return;

  var ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/></svg>' +
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var TICK = '<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var CHOICES = [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']];

  function read() { try { return localStorage.getItem(KEY) || 'system'; } catch (e) { return 'system'; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(choice) {
    if (choice === 'light' || choice === 'dark') root.dataset.theme = choice;
    else delete root.dataset.theme;
  }

  var current = read();
  el.className = 'theme-toggle';
  el.innerHTML =
    '<button type="button" class="theme-toggle-btn" aria-haspopup="menu" aria-expanded="false" aria-label="Theme">' + ICON + '</button>' +
    '<div class="theme-toggle-menu" role="menu" aria-label="Theme" hidden>' +
    CHOICES.map(function (c, i) {
      return (i === 2 ? '<hr role="separator">' : '') +
        '<button type="button" role="menuitemradio" data-choice="' + c[0] + '" aria-checked="' + (c[0] === current) + '">' + TICK + c[1] + '</button>';
    }).join('') + '</div>';

  var btn = el.querySelector('.theme-toggle-btn');
  var menu = el.querySelector('[role="menu"]');
  var items = Array.prototype.slice.call(menu.querySelectorAll('[role="menuitemradio"]'));

  function open() {
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    (items.filter(function (i) { return i.getAttribute('aria-checked') === 'true'; })[0] || items[0]).focus();
  }
  function close(focusBtn) {
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focusBtn) btn.focus();
  }

  btn.addEventListener('click', function () { menu.hidden ? open() : close(false); });
  items.forEach(function (item) {
    item.addEventListener('click', function () {
      current = item.dataset.choice;
      apply(current);
      save(current);
      items.forEach(function (i) { i.setAttribute('aria-checked', String(i === item)); });
      close(true);
    });
  });
  menu.addEventListener('keydown', function (e) {
    var k = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Escape') { close(true); }
  });
  document.addEventListener('click', function (e) { if (!menu.hidden && !el.contains(e.target)) close(false); });
})();
