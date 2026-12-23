// Shared menu bar and footer. Edit the lists below and every page updates.
// Each page needs: <body data-page="home|episodes|about"> (leave data-page off for no highlighted link),
// <script src="site.js"></script> right after <body> (menu bar), and <div id="site-footer"></div> after <main> (footer).
(function () {
  var NAV = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'episodes', label: 'Episodes', href: 'episodes.html' },
    { id: 'collections', label: 'Collections', href: 'collections.html', children: [
      { id: 'series', label: 'Series', href: 'series.html' },
      { id: 'multiparters', label: 'Multiparters', href: 'multiparters.html' },
      { id: 'movies', label: 'Movie Commentaries', href: 'movies.html' },
      { id: 'goty', label: 'Game of the Year', href: 'goty.html' }
    ] },
    { id: 'about', label: 'About', href: 'about.html' }
  ];
  // key = file name in logos/ (logos/<key>.svg or .png); the name shows if no logo file exists
  var LISTEN = [
    { key: 'apple-podcasts', name: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/hot-button/id1442963939' },
    { key: 'spotify', name: 'Spotify', href: 'https://open.spotify.com/show/4jkujORG04LBpAP2Fp2qnE' },
    { key: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/channel/UCA81VoFvgVcnvHvsCK2SN3Q' },
    { key: 'podbean', name: 'Podbean', href: 'https://hotbutton.podbean.com' },
    { key: 'rss', name: 'RSS', href: 'https://feed.podbean.com/hotbutton/feed.xml' }
  ];
  var FOLLOW = [
    { key: 'twitter', name: 'Twitter', href: 'https://x.com/HotButtonCast' },
    { key: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/hotbuttoncast' },
    { key: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/hotbuttoncast' }
  ];
  var TOPIC_FORM = 'https://forms.gle/N2KYedWy4iYANC5h9';   // the small button on the right of the menu bar
  var TOPIC_LABEL = 'Suggest a topic';
  var SITE_NAME = 'Hot Button';
  var LOGO = 'logo.png';

  var page = document.body.getAttribute('data-page') || '';

  function tiles(list) {
    return list.map(function (s) {
      return '<a class="logo-tile" data-logo="' + s.key + '" href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.name + '" title="' + s.name + '"><img alt=""><span class="logo-name">' + s.name + '</span></a>';
    }).join('\n');
  }

  var header = '<header class="nav" id="menu"><div class="wrap">' +
    '<a class="brand" href="index.html"><img src="' + LOGO + '" alt="' + SITE_NAME + ' logo"><span>' + SITE_NAME + '</span></a>' +
    '<nav class="nav-links" aria-label="Main">' +
    NAV.map(function (n) {
      if (n.children) {
        var inside = page === n.id || n.children.some(function (c) { return c.id === page; });
        return '<div class="dd"><a class="dd-top' + (inside ? ' current' : '') + '" href="' + n.href + '" aria-haspopup="true">' + n.label + '</a><div class="dd-menu">' +
          n.children.map(function (c) {
            return c.id === page ? '<a class="current" aria-current="page">' + c.label + '</a>' : '<a href="' + c.href + '">' + c.label + '</a>';
          }).join('') + '</div></div>';
      }
      return n.id === page ? '<a class="current" aria-current="page">' + n.label + '</a>' : '<a href="' + n.href + '">' + n.label + '</a>';
    }).join('') +
    '</nav>' +
    '<a class="btn btn-yellow btn-sm nav-cta" href="' + TOPIC_FORM + '" target="_blank" rel="noopener">' + TOPIC_LABEL + '</a>' +
    '</div></header>';

  var footer = '<div class="stripe" aria-hidden="true"></div>' +
    '<footer><div class="wrap">' +
    '<div class="foot-top"><div class="foot-groups">' +
    '<div class="link-group"><div class="group-label">Listen & Subscribe</div><div class="logo-row">' + tiles(LISTEN) + '</div></div>' +
    '<div class="link-group"><div class="group-label">Follow</div><div class="logo-row">' + tiles(FOLLOW) + '</div></div>' +
    '</div><a class="totop" href="#menu"><strong>BACK TO TOP</strong></a></div>' +
    '<div class="foot-bottom">' +
    '<div class="copy">&copy; <span id="yr">' + new Date().getFullYear() + '</span> ' + SITE_NAME + '.<br>All rights reserved.</div>' +
    '<a class="foot-logo" href="index.html" aria-label="' + SITE_NAME + ' home"><img src="' + LOGO + '" alt="' + SITE_NAME + ' logo"></a>' +
    '</div></div></footer>';

  // Menu bar goes in right where this script tag sits, so it never flashes in late.
  var me = document.currentScript;
  me.insertAdjacentHTML('beforebegin', header);

  // Touch screens have no hover: the first tap on "Collections" opens the drop-down, a second tap follows the link.
  var dd = document.querySelector('.nav-links .dd');
  if (dd) {
    dd.querySelector('.dd-top').addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches && !dd.classList.contains('open')) { e.preventDefault(); dd.classList.add('open'); }
    });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) dd.classList.remove('open'); });
  }

  function finish() {
    var slot = document.getElementById('site-footer');
    if (slot) slot.outerHTML = footer; else document.body.insertAdjacentHTML('beforeend', footer);
    // Logo tiles (hero and footer): try logos/<key>.svg, then .png; otherwise the name stays.
    document.querySelectorAll('.logo-tile').forEach(function (tile) {
      var key = tile.getAttribute('data-logo');
      var img = tile.querySelector('img');
      var tries = ['logos/' + key + '.svg', 'logos/' + key + '.png'];
      function next() { if (tries.length) img.src = tries.shift(); }
      img.addEventListener('load', function () { tile.classList.add('ok'); });
      img.addEventListener('error', next);
      next();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finish); else finish();
})();
