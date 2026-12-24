# Relay for "Play together"

Lets phones join a room from another network: on mobile data in the same bar, or a friend somewhere else. Two devices that cannot reach each other directly meet at Cloudflare's relay (TURN). It asks for a password, and this small program (a "Worker") hands out passwords that are good for six hours. The page's side is `docs/together-link.js`.

**What it keeps:** how many passwords it has handed out today. No names, addresses or logs. Everything that goes through the relay is encrypted between the phone and the big screen; Cloudflare sees their internet addresses and how much is sent.

## Publish
Needs the Cloudflare account that holds the domain.

1. In the Cloudflare dashboard open Realtime, then TURN Server, and create a TURN key. It shows a key ID and a secret, the secret only once
2. From this folder: `npx wrangler login --device --scopes account:read user:read workers:write workers_scripts:write workers_routes:write zone:read`
3. `npx wrangler deploy`
4. `npx wrangler secret put TURN_KEY_ID`, and paste the key ID when it asks
5. `npx wrangler secret put TURN_KEY_API_TOKEN`, and paste the secret when it asks. Never write it into a file or a chat

Check: open a room on the big screen. It says "Phones can join on this Wi-Fi or with mobile data", and the phones in the room have a link "Invite somebody". Before this program is published, and whenever it does not answer, the game works as without it.

To remove it: `npx wrangler delete`, and delete the TURN key in the dashboard.

## What it costs
- The Worker: nothing (free plan, 100,000 requests a day; a room needs one, and each phone from outside one).
- The relay: 1,000 GB a month are free, then $0.05 per GB (December 2026). A player sends roughly 30 MB an hour, so that is some 30,000 hours of playing. Only phones that cannot reach the big screen directly use it.
- **Against misuse:** only pages from dawars.me are accepted (a program can pretend to be one), 40 passwords for one address in ten minutes, and 1,000 a day for everybody (`DAILY` in `wrangler.toml`). Somebody determined could still send a lot through the relay with one password. So set a billing notification in the dashboard, and look at the TURN analytics there now and then.

## Try it on this computer
`node relay/local.mjs`, then http://localhost:8133/koto/together.html?relay=only. It runs the real `worker.js` with an imitation of Cloudflare around it, and a small relay of its own (`turn.mjs`). `relay=only` leaves out every other way in, so whatever works there has gone through the relay. Tests: `node docs/test/relay.test.mjs`.
