# Pump or Perish: 120 Coin Cards, 12 Bracket Bosses & 18 Market Shocks — Leverage, Rug Pulls and Pack Openings

![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg) ![rank](https://make.fun/badge/best-card-game-20261218-0000/junod1908/pump-or-perish/rank.svg) ![reward](https://make.fun/badge/best-card-game-20261218-0000/junod1908/pump-or-perish/reward.svg)

Entered in [make.fun best card game](https://make.fun/c/best-card-game-20261218-0000).

Read a simulated market, counter a boss's telegraphed coin, and decide whether to go LONG, SHORT, HOLD, or risk 3x leverage. Pumps hit harder on a LONG; dumps reward a SHORT. A countering suit deals 50% more damage, while a countered suit deals 25% less.

## Countable scale

- 120 coin cards across 5 tiers: Common 40, Rare 32, Epic 24, Legendary 16, Mythic 8.
- 5 suits, 24 cards each: L1 diamond, Meme star, DeFi hexagon, AI triangle, Gaming circle.
- 12 abilities, 10 cards each; 12 named bracket bosses and 18 market shocks.
- Five coin cards in the active hand. Win each boss to earn capital and draft a card swap. The run has 12 stages.

## How to play

Open your first pack, then select a coin with click or keys 1–5. Choose Q LONG, W SHORT, or E HOLD / STAKE; L arms 3x leverage. Space or Enter trades. A leveraged coin that dumps past −18% liquidates for 25 HP and 8 capital. P pauses, M toggles sound, and R restarts. Between bosses use H to heal, U to upgrade the selected coin, or S to sell it.

Prices move in a seeded local simulation. Every third turn triggers a market shock. Boss intents are visible so you can plan around their suit and stance.

## Structure

- `game/index.html`, `game/style.css` — accessible page shell and responsive high contrast layout.
- `game/src/main.js` — game state, controls, render loop, deterministic screenshot states, `window.__pump` checker hooks.
- `game/src/coins.js` — catalogue, suit shapes, abilities, validator.
- `game/src/market.js` — seeded price ticks and shock events.
- `game/src/battle.js` — stance, suit counters, damage, leverage, liquidation, win and loss.
- `game/src/opponents.js` — 12 bosses and intent patterns.
- `game/src/pack-draft.js` — pack deals, swaps, shop actions.
- `game/src/card-renderer.js`, `game/src/coin-mascots.js`, `game/src/chart.js` — sticker-style coin cards (name pill, big art window, Power/% strip), original parody mascots, and market chart.
- `game/src/hud.js`, `game/src/screens.js` — HUD, title and run recap.
- `game/src/input.js`, `game/src/audio.js`, `game/src/juice.js` — keyboard/mouse, WebAudio, impact feedback.

Cards use a six-signal readability system: portrait body in one saturated frame colour with a thick dark outline, a bright name-pill sticker straddling the top edge, a large coloured suit badge with its shape inside (diamond, star, hexagon, triangle, circle) so suits read by colour AND shape, an art window with no text box, and a bottom strip with two numbers only — big Power and the green/red % move. The battle screen shows the suit counter cycle legend and the boss's telegraphed intent. The table is a bright mint-green trading floor with white panels so every card, suit badge and HP total reads at thumbnail size; the pack screen stages a tilted foil pouch beside the five dealt cards, and the end screen shows CHAMPION and LIQUIDATED side by side.

Run `node serve.ts` and open `http://localhost:8080`. Append `?shot=cover`, `?shot=pack`, `?shot=battle`, `?shot=champion`, or `?shot=draft` for stable staged scenes.

## Original parody art

Every card character is an original mascot invented for this game. The 60 added tickers are fictional parody coins with new generic archetypes, palettes and accessories — a generic archetype (bull, dog, frog, ghost, robot, wizard...) in our own sticker style. No official coin logo, symbol, or brand artwork is reproduced; tickers and coin names appear only as factual labels in a satirical market parody. The gold-coin rocket in each card's corner is the Pump or Perish game logo.
