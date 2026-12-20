# Player counter

Counts visits, finished songs and people playing now for the game at dawars.me/koto. GitHub Pages can only hand out files, so this runs as a small program (a "Worker") at Cloudflare, which already sits in front of the domain. The page's side is `docs/players.js`.

**What it keeps:** two totals, visits and songs. No cookies, names, addresses or logs. A visit is one opening of the page, so a reload counts again: telling people apart would mean recognising them.

**What counts as playing:** from the first tap until the menu, while the page is on screen. Listening doesn't count. The game says "3 others are playing now" from two others on.

## Publish
Needs the Cloudflare account that holds the domain. From this folder:

1. `npx wrangler login --device --scopes account:read user:read workers:write workers_scripts:write workers_routes:write zone:read` shows a link and a code, which also work on a phone. Without `--scopes` it asks for far more, billing included. A new account has to open "Workers & Pages" in the dashboard once first
2. `npx wrangler deploy` publishes it, and again after each change here. The totals stay

Check: https://dawars.me/koto/live/now shows `{"visits":…,"songs":…,"playing":…}`.

To remove it: `npx wrangler delete`. This deletes the totals too. The game works without it and then shows no numbers.

## Try it on this computer
`node counter/local.mjs`, then open http://localhost:8132/koto/play.html?counter in several windows. It runs the real `worker.js` with an imitation of Cloudflare around it. Tests: `node docs/test/players.test.mjs`.

## Limits
- Free plan: 100,000 requests a day. Above that the numbers disappear until midnight UTC, and nothing is charged.
- Only pages from dawars.me are accepted, but a program can pretend to be one. The numbers are for fun, not proof.
- At most 5,000 players at once (`MOST` in `worker.js`). Every start of a song is a request, so 5,000 players would use up the free 100,000 in under an hour; the game goes on without numbers then. From 100 players on, the numbers are sent every 5 seconds instead of at every change.
