// Writes one small page for each song, docs/c/<song>/index.html. A challenge link points there, so that chat apps show a card with the name of the song; the page then opens the game with the performance that stands after the #.
// Run it after a song was added or renamed: node tools/make_cards.mjs. test/share.test.mjs says when a page is missing or old.
import { mkdirSync, writeFileSync } from 'node:fs'; import { IDS } from '../replay.js'; import { EN } from '../texts.js';
const SITE = 'https://dawars.me/koto/';
export const cardPage = id => { const title = EN[`song.${id}.title`], text = `A friend played ${title} on a koto and sends you the result. Tap the blossoms in time and try to make your branch bloom more.`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Can you beat me at ${title}? Play the koto</title>
<link rel="icon" type="image/png" href="../../favicon.png">
<meta name="description" content="${text}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Koto"><meta property="og:title" content="Can you beat me at ${title}?"><meta property="og:url" content="${SITE}c/${id}/">
<meta property="og:description" content="${text}">
<meta property="og:image" content="${SITE}share.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A koto with cherry blossoms gliding along its strings, under a branch in bloom">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="noindex">
<script>location.replace("../../play.html" + location.search + location.hash)</script>
</head>
<body><p><a href="../../play.html">Play the koto</a></p></body>
</html>
`; };
if (import.meta.url === `file://${process.argv[1]}`) for (const id of IDS) { const dir = new URL(`../c/${id}/`, import.meta.url); mkdirSync(dir, { recursive: true }); writeFileSync(new URL('index.html', dir), cardPage(id)); console.log(`c/${id}/index.html`); }
