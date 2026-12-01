HOT BUTTON WEBSITE
==================

Files
  index.html              the whole site
  logo.png                your logo with a transparent background
  episodes.json           the episode list (the site shows this first)
  scripts/update_episodes.py        rebuilds episodes.json from your podcast feed
  .github/workflows/update-episodes.yml   (GitHub only) runs that script every day

How new episodes show up
  1. When someone opens the site, it shows episodes.json right away.
  2. It then tries to read your live feed (feed.podbean.com) and swap in the
     newest list. Some browsers or feeds block that, so do not rely on it alone.
  3. Episode artwork and the play buttons come from the feed too. The first time, run the update
     script (or the GitHub workflow) once so every episode gets its own picture and a play button.
     Until then, episodes without a picture show the show's main artwork.
  4. The reliable way: keep episodes.json fresh.
       - GitHub Pages: put this folder in a GitHub repo. The included workflow
         checks the feed every day and updates episodes.json for you.
       - Netlify / Cloudflare Pages: run  python3 scripts/update_episodes.py
         after a new episode, then upload the folder again.

Hosting
  Upload the whole folder to Netlify Drop, Cloudflare Pages or GitHub Pages,
  then point your Squarespace domain at it (add the CNAME/A records the host gives you).
