[![make.fun · best-two-player-fighting-game-20261129-1200](https://make.fun/badge/best-two-player-fighting-game-20261129-1200.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![rank](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/ZhaoJun233/afterbell-fight-club/rank.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)
[![reward](https://make.fun/badge/best-two-player-fighting-game-20261129-1200/ZhaoJun233/afterbell-fight-club/reward.svg)](https://make.fun/bounty/best-two-player-fighting-game-20261129-1200?utm_source=github&utm_medium=readme&utm_campaign=best-two-player-fighting-game-20261129-1200)

# Afterbell Fight Club

Two players share a keyboard in Midnight Gym, a neon-lit boxing ring. Open
`game/index.html` in desktop Chrome and press **Enter** to ring the opening bell.
The game runs offline. Canvas draws the arena and fighters, and Web Audio
synthesizes the bell and impact sounds.

The opening versus poster puts the fighters side by side with their power,
speed and range ratings, signature moves and shared-keyboard controls.

## Fighters

- **Player 1 · 阿焰 (A-Yan)** fights from the red corner. He walks slowly and
  takes longer to throw a kick, but a clean one takes 21 health from his opponent.
- **Player 2 · 疾风 (Ji-Feng)** fights from the blue corner. His kicks deal
  14 damage. His faster footwork and shorter jab recovery help him close the
  distance and follow up before the combo counter expires.

## Winning the match

The first fighter to win two rounds takes the match. Each 60-second round
starts with 100 health and empty energy. A knockout wins the round. At the
bell, the fighter with more health wins. Tied rounds go to sudden death,
where the next health lead wins.

Round-win pips sit beside each name. A **Match Point** tag marks a fighter
who can take the match this round. A card announces round two or the final
round and the fighters return to their corners. The winner's spotlight
shows the match score and how each round ended. Press **R** for a fresh match.

Hold guard to reduce incoming damage. A clean hit briefly stuns the opponent
and pushes them back. Land another hit quickly to build a combo. Both landing
and taking hits charge the energy bar. A full bar buys one long-range fireball.
Impact sparks, hit-stop and floating damage numbers show each hit's timing
and cost, including chip damage through a guard. Reduced-motion mode keeps
the camera steady and the counters at a fixed size.

## Controls

| Action | Player 1 · A-Yan | Player 2 · Ji-Feng | Mouse |
| --- | --- | --- | --- |
| Move left | A | ← | Hold **Left** |
| Move right | D | → | Hold **Right** |
| Jump | W | ↑ | Click **Jump** |
| Block | Hold S | Hold ↓ | Hold **Guard** |
| Light punch, short range | F | K | Click **Jab** |
| Heavy kick, mid range | G | L | Click **Kick** |
| Fireball, full energy | H | Semicolon (`;`) | Click **Special** |
| Start the match | Enter | Enter | Click **Enter Ring** |
| Pause or resume | Esc | Esc | Click **Pause** or **Resume** |
| Rematch after the result | R | R | Click **Rematch** |
| Toggle sound | Tab to the sound button, then Space | Same | Click the speaker |

The on-screen keys below each corner control that corner's fighter.

## Repository layout

| Path | Contents |
| --- | --- |
| `game/index.html` | Offline entry page, canvas and button styles |
| `game/arena.js` and `game/fighters.js` | Gym artwork, lettering, fighter poses and animation |
| `game/match.js` | Round timer, combat, energy, scoring and synthesized sound |
| `game/screen.js` and `game/input.js` | Scene rendering, health bars, controls and game loop |
| `shots.json` | Query strings and filenames for the three seeded screenshot scenes |
| `screenshots/` | JPEGs of the versus poster, live exchange and match scorecard |
| `main.ts` and `vendor/makefun-game.ts` | Packaging entry point and the competition's dossier builder |
| `LICENSE` | MIT license |

Run `node main.ts` from the repository root to package the entry. It copies
`game/` and `screenshots/` into the competition's `/output` directory when
present, or into the local `output/` directory otherwise. It then calls
`buildDossier` on those copies and writes `dossier.json` alongside them.
