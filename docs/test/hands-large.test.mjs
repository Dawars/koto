// The same checks for the hand of a larger player (together.html?hands=1&hand=large). node test/hands-large.test.mjs
process.env.HAND = 'large'; await import('./hands.test.mjs');
