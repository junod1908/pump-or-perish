# Pump or Perish: 120 Coin Cards, 12 Bosses, 18 Shocks, Moonshot Chains & Pump Combos

![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg) ![rank](https://make.fun/badge/best-card-game-20261218-0000/junod1908/pump-or-perish/rank.svg) ![reward](https://make.fun/badge/best-card-game-20261218-0000/junod1908/pump-or-perish/reward.svg)

Entered in [make.fun best card game](https://make.fun/c/best-card-game-20261218-0000).

Read a simulated market, counter a boss's telegraphed intent and suit, then choose LONG, SHORT, HOLD, or 3× leverage. Three cards in a row with the same suit connect into a chain and trigger **MOONSHOT x5** damage. **Pump Combo** rewards consecutive counter reads, **Weakness Break** makes a boss's weak suit hit 40% harder, and **Candle Forecast** telegraphs whether LONG or SHORT gains 20% damage.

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
- `game/src/combo-chain.js`, `game/src/moonshot.js` — played-suit history, three-card chain detection, x5 damage, connected chain display.
- `game/src/boss-tells.js`, `game/src/counter-suits.js` — readable boss intent, counter choice and suit matchup rules.
- `game/src/coins.js` — catalogue, suit shapes, abilities, validator.
- `game/src/market.js` — seeded price ticks and shock events.
- `game/src/battle.js` — stance, suit counters, damage, leverage, liquidation, win and loss.
- `game/src/opponents.js` — 12 bosses and intent patterns.
- `game/src/pack-draft.js` — pack deals, swaps, shop actions.
- `game/src/card-renderer.js`, `game/src/coin-mascots.js`, `game/src/chart.js` — sticker-style coin cards (name pill, big art window, Power/% strip), original parody mascots, and market chart.
- `game/src/hud.js`, `game/src/screens.js` — HUD, title and run recap.
- `game/src/input.js`, `game/src/audio.js`, `game/src/juice.js` — keyboard/mouse, WebAudio, impact feedback.

Cards use suit-coloured frames, large Power and move values, a prominent suit badge with its shape, and original mascot art. The cover shows two cards colliding under a boss tell and damage number; the battle table keeps both hands, HP totals, intent, forecasts, combos and the Moonshot chain visible. The pack shot shows the 120-mascot collection, 12 boss portraits and all 18 shocks; the end shot presents bright WIN and LOSS panels side by side.

Run `node serve.ts` and open `http://localhost:8080`. Append `?shot=cover`, `?shot=pack`, `?shot=battle`, `?shot=champion`, or `?shot=draft` for stable staged scenes.

## Original parody art

Every card character is an original mascot invented for this game. The 60 added tickers are fictional parody coins with new generic archetypes, palettes and accessories — a generic archetype (bull, dog, frog, ghost, robot, wizard...) in our own sticker style. No official coin logo, symbol, or brand artwork is reproduced; tickers and coin names appear only as factual labels in a satirical market parody. The gold-coin rocket in each card's corner is the Pump or Perish game logo.
