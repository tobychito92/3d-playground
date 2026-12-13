# 《彈珠守城》2.0 / Marble Keep
Scope: Codex six-part review, December 13, 2026. Built on the 3D Playground release, not the Playgama package. This candidate does not publish to any platform or touch the main branch.

## Play
- Download and open the self-contained HTML in a WebGL 2 browser. No server or network is needed. The same file opens both the campaign and the duel. File-based progress is separate from an existing published site's storage.
- Mobile default: tap the board to aim, then Fire. Tap Marble to open the element rack. ◎ has power, small angle steps and optional drag-to-fire. In same-device Co-op the two halves of the board aim separate launchers; the buttons fire P1/P2. Desktop: Q/E + Space, and Left/Right + Enter for P2. G activates a charged Siege Burst.
- Sandbox: pick a world, then place/rotate a device or a training dummy on the visible grid. Switch to Test to shoot. Save/Load stores one board locally.
- Daily uses the UTC date, fixed board, roster, and starting path. Endless cycles through the selected world's waves with extra squads/speed and at most 12 pieces. Boss Rush runs eight bosses. Campaign resume restores the beginning of the last wave, not in-flight marbles.
- Duel remains CPU or same-device competitive and uses two DioramaRenderers, not a simplified opponent. Local cooperative defense is a separate shared-board mode. No network multiplayer.

## Acceptance
| Area | Changes |
|---|---|
| Shot feel | Same 60 Hz / 16-substep physics for launch and trajectory, including walls, active devices, rails, vortex, world forces, teleports and splash zones. Moving fixtures are projected; enemy movement and collisions are not shown on the guide. |
| Lava | Default location is at the outside of the board. A low shot can still melt and briefly delay firing; the vat cools and no longer removes a heart. Traps still damage enemies. |
| Roguelite | Inferno, Tempest, Glacier, Rift, Ricochet and Splitter. Three rarities, run ranks, tiered devices, resonant combinations, distinct elemental impacts. Iron remains a support shot. |
| Feel and visuals | Jewel reflections, contact shadows, miniature tower/trim pieces, animated regional fog/motes/weather and rippling liquid, elemental trails, capped instanced hit fragments, combo tones and score, perfect banks, charge burst, brief critical hit slow-motion, boss and victory camera movement. No new external 3D asset licences. |
| Worlds and bosses | Existing 20 encounter lists / 180 waves plus a board rule per world, including armor-based gate repair, breakable bamboo and ambush, tidal currents, forge updrafts, and freezing floor. Major bosses telegraph and change behavior; the Phoenix has three phases and rebirth. |
| Replay | Endless, UTC-seeded daily, Boss Rush, local cooperative defense and a saved Sandbox layout. 60 campaign stars, 12 achievements, encounter book/sightings, four keep/marble colour sets. Preserves earlier campaign clears and scores in existing deployments. |
| Duel | Three CPU strengths and eight units, with original five-heart rules and same rendering code on both boards. |

## Evidence
- 12 Node test groups PASS, including all 180 baseline fixture layouts, exact ramp aim / live projectile comparison, lava no-heart regression, draft validity, checkpoint restore, six paths, three Phoenix phases, eight distinct Rush bosses, endless generation, sandbox save/restore, both co-op launches and duel dispatch. Run: `node --test marble-keep/*.test.mjs`.
- Fixed shot pattern, first card every wave: original 5/20 worlds; 2.0 17/20. Assisted aiming/limited elemental shots/charged burst in 2.0: 20/20; the Phoenix world finished with one heart. Same automated schedules; not human win rates. Raw rows in `balance-results.json`; code in `balance-probe.mjs`.
- Chromium desktop and simulated iPhone viewport: launch, EN/繁中, sandbox and dual local launchers, reopen a saved campaign, real first wave through test-shot draft and placement, pause/resume, daily/endless/Rush start, visible boss HUD, two live 3D duel perspectives and dispatch. Desktop and simulated phone viewport do not substitute for physical iOS/Android.
- Not tested: physical device frame rates; native Safari/Android WebView; lengthy blind player balance; third-party platform submissions.
