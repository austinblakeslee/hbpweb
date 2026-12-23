// Fills the expandable list on the Series, Multiparters, Movie Commentaries and Game of the Year pages.
// Each page has <div class="acc" id="list" data-group="series|multiparters|movies|goty"></div>. The lists come from series-data.js.
(function () {
  var list = document.getElementById('list');
  var D = window.SERIES_DATA;
  if (!list) return;
  if (!D) { list.innerHTML = '<p class="status">Could not find series-data.js. Make sure it is uploaded next to this page.</p>'; return; }
  var key = list.getAttribute('data-group');
  var meta = D.meta[key];

  function slugOf(link) { var m = String(link).match(/\/e\/([^\/?#]+)/); return m ? m[1] : ''; }
  function parts(title) {
    var m = title.match(/^Episode (\d+):\s*(.*)$/);
    return m ? { n: '#' + m[1], t: m[2] } : { n: 'EXTRA', t: title };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function resolve(eps, group) {
    var out = eps.filter(function (e) { return D.has(group, e.title); });
    return out.reverse(); // list is newest first, so this is oldest first
  }
  function card(group, items) {
    var id = D.slug(key, group.name);
    var h = '<details id="' + id + '"><summary><span class="sum-main"><span class="sum-name">' + esc(group.name) + '</span>' +
      (group.blurb ? '<span class="sum-blurb">' + esc(group.blurb) + '</span>' : '') + '</span>' +
      '<span class="tag">' + items.length + meta.tag + '</span><span class="chev" aria-hidden="true"></span></summary><ul class="parts">';
    items.forEach(function (e) {
      var p = parts(e.title);
      h += '<li><a href="episode.html?e=' + encodeURIComponent(slugOf(e.link)) + '"><span class="n">' + p.n + '</span><span class="t">' + esc(p.t) + '</span></a></li>';
    });
    return h + '</ul></details>';
  }
  function openHash() {
    var id = decodeURIComponent(location.hash.slice(1)), el = id && document.getElementById(id);
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openHash);

  function load(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' was not found (HTTP ' + r.status + ')');
      return r.json();
    });
  }
  function parseFeed(xmlText) {
    var doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    return Array.prototype.slice.call(doc.querySelectorAll('item')).map(function (it) {
      var title = (it.querySelector('title') || {}).textContent || '';
      var link = (it.querySelector('link') || {}).textContent || '';
      var d = new Date((it.querySelector('pubDate') || {}).textContent || '');
      return title && link && !isNaN(d) ? { ts: d.getTime(), title: title.trim(), link: link.trim() } : null;
    }).filter(Boolean).sort(function (a, b) { return b.ts - a.ts; });
  }
  // Episode list: saved file first; if the browser blocks it (page opened straight from a folder), use the live feed.
  load('episodes.json').catch(function () {
    return fetch('https://feed.podbean.com/hotbutton/feed.xml').then(function (r) { return r.text(); }).then(parseFeed);
  }).then(function (eps) {
    if (!eps.length) throw new Error('no episodes');
    var html = '', n = 0, last;
    (D[key] || []).forEach(function (g) {
      var items = resolve(eps, g);
      if (items.length) { html += card(g, items); n++; last = g; }
    });
    list.innerHTML = html;
    if (n === 1) list.querySelector('details').open = true;
    openHash();
  }).catch(function () {
    list.innerHTML = '<p class="status">Could not load the episode list. If you opened this page straight from a folder, view it through your website or a local server instead.</p>';
  });
})();
