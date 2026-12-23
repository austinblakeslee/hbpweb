// Edit this file to change the Series, Multiparters, Movie Commentaries and Game of the Year pages.
// "eps" lists episode numbers (like 17) or words from an episode title (like "The King of Kong").
// Parts show oldest first. Keep the commas and quotes exactly as they are.
window.SERIES_DATA = {
  "multiparters": [
    {
      "name": "Formation of the ESRB",
      "blurb": "How the video game industry ended up rating its own games.",
      "eps": [17, 18, 19]
    },
    {
      "name": "Brown v. Entertainment Merchants Association",
      "blurb": "The Supreme Court case on selling violent games to kids.",
      "eps": [20, 21]
    },
    {
      "name": "The Origin of Halo",
      "blurb": "How a Mac game became the Xbox's killer app.",
      "eps": [23, 24]
    },
    {
      "name": "History of Sega Consoles",
      "blurb": "From the Master System to the Dreamcast.",
      "eps": [27, 28]
    },
    {
      "name": "Destiny",
      "blurb": "From beginning to endgram.",
      "eps": [32, 33]
    },
    {
      "name": "Super Mario Bros. Movie",
      "blurb": "The Tale of Drain Man, plus the movie commentary.",
      "eps": [35, 36, "Movie Commentary: Super Mario"]
    },
    {
      "name": "Development of the PlayStation",
      "blurb": "Nintendo's breakup becomes Sony's big break.",
      "eps": [38, 39]
    },
    {
      "name": "Gearbox & Randy Pitchford",
      "blurb": "Borderlands, Gearbox and the man behind them.",
      "eps": [41, 42]
    },
    {
      "name": "History of Tetris",
      "blurb": "From Russia with fun.",
      "eps": [54, 55, 57, 58]
    },
    {
      "name": "History of Valve",
      "blurb": "Millions to billions, and what came after.",
      "eps": [61, 63, 112, 113]
    },
    {
      "name": "StarCraft Match Fixing",
      "blurb": "Criminal actions per minute.",
      "eps": [67, 68]
    },
    {
      "name": "History of Night Trap",
      "blurb": "The game that helped start the ratings fight.",
      "eps": [81, 82]
    },
    {
      "name": "Billy Mitchell & Twin Galaxies",
      "blurb": "Can't ditch the Mitch.",
      "eps": [83, 84, "The King of Kong"]
    },
    {
      "name": "Super Columbine Massacre RPG!",
      "eps": [14, 15]
    },
    {
      "name": "Video Game Contests",
      "eps": [3, 4, 5]
    },
    {
      "name": "I Have No Mouth, and I Must Scream",
      "eps": [90, 91]
    },
    {
      "name": "History of GoldenEye 007",
      "eps": [97, 98, 99, "Alyse Knorr"]
    },
    {
      "name": "Street Fighter: The Movie",
      "eps": [101, 102, "Street Fighter: The Movie: The Commentary"]
    }
  ],
  "series": [
    {
      "name": "Console Launches",
      "blurb": "Hardware that arrived with a bang or a thud.",
      "eps": [6, 11, 12, 27, 28, 38, 39, 69, 71, 77, 89, 100, 111]
    },
    {
      "name": "Government",
      "blurb": "Courts, ratings boards and lawmakers vs. video games.",
      "eps": [17, 18, 19, 20, 21, 37]
    },
    {
      "name": "Halloween",
      "blurb": "Creepy, cursed and unsettling.",
      "eps": [43, 44, 46, 47, 73, 75, 76, 120]
    },
    {
      "name": "Microtransactions",
      "blurb": "Our running look at the games that want your wallet.",
      "eps": [40, 52, 66, 79, 94, 114]
    }
  ],
  "movies": [
    { "name": "All movie commentaries", "blurb": "Every Hot Button Movie Commentary.", "eps": ["Movie Commentary", "The Commentary"] }
  ],
  "goty": [
    { "name": "2025", "eps": ["2025 Game of the Year"] },
    { "name": "2024", "eps": ["2024 Game of the Year"] },
    { "name": "2023", "eps": ["2023 Game of the Year", "Game Awards 2023"] },
    { "name": "2022", "eps": ["2022 Game of the Year"] },
    { "name": "2021", "eps": ["2021 Game of the Year", "Game Awards 2021"] },
    { "name": "2019", "eps": ["Game Awards 2019"] }
  ]
};

// ---- Helpers (no need to edit below this line) ----
window.SERIES_DATA.slug = function (kind, name) {
  return kind + '-' + String(name).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
};
window.SERIES_DATA.has = function (group, title) {
  var m = String(title).match(/^Episode (\d+):/), num = m ? +m[1] : null;
  return group.eps.some(function (r) { return typeof r === 'number' ? r === num : String(title).indexOf(r) !== -1; });
};
// What each page is called and what its episode-page button says
window.SERIES_DATA.meta = {
  series: { page: 'series.html', tag: ' EPISODES', btn: 'Series: ' },
  multiparters: { page: 'multiparters.html', tag: ' PARTS', btn: 'Multiparter: ' },
  movies: { page: 'movies.html', tag: ' EPISODES', btn: 'Movie commentaries' },
  goty: { page: 'goty.html', tag: ' EPISODES', btn: 'Game of the Year: ' }
};
// Which series and collections an episode title belongs to: [{kind, name, id}]
window.SERIES_DATA.groupsFor = function (title) {
  var d = window.SERIES_DATA, out = [];
  ['series', 'multiparters', 'movies', 'goty'].forEach(function (k) {
    (d[k] || []).forEach(function (g) {
      if (d.has(g, title)) out.push({ kind: k, name: g.name, id: d.slug(k, g.name) });
    });
  });
  return out;
};
