# 雲上郵差 2 · Skybound Express

Serve the repository root over HTTP and visit `/cloud-post/sky/`. The original at `/cloud-post/` stays intact and uses a separate save. No install or server-side account is needed. The game uses the repository's vendored Three.js modules, Cloud Post audio and fonts.

## 玩法

揀「展開旅程」，喺風車梯田接「第一封信」，再按「起飛派送」。可以用自動領航，或手動跟住黃色光柱。貨單上方係下一站。按航圖可以加入最多六個航點或重排貨單。到站後可以再接單，升級飛艇同郵局。圖鑑可以追蹤附近嘅郵票、零件同限時事件。

- W / S for throttle, A / D turn, E / Q climb and descend, Shift boost, Space brake.
- C cycles cameras, M opens the chart, P or Escape pauses. Drag to look around.
- Touch uses a left stick and four right controls. The top right pause menu contains settings and recovery.
- Cargo integrity, timing, the pilot's approach and consecutive deliveries affect pay. Autopilot is available during career play. Trials and five pilot licenses require manual input.
- The clock runs during active flight. A full day takes 24 simulation minutes. Photo mode freezes flight and lets you orbit, hide controls or download a PNG. Tap the sky to restore hidden controls.
- Each browser origin keeps three independent slots. Reload resumes at the last dock with outstanding shipments. Export a JSON backup before moving between hosts. Import uses an empty slot. Challenge runs are temporary and record personal results. Classic progress remains available through Classic and is not converted into currency.
- The office pays staff routes on each delivery. Employees gain a level every five jobs. Passengers and sightseeing use the same manifest and docking mechanics as cargo. World events reward proximity. The merchant grants a reward rather than opening a separate store.

## Development

From this directory, run `node verify.mjs` with Node 24 for flight, progression and old/new medal checks. Use `python pack.py CloudPost2.html` to build a standalone HTML file. The pack embeds local modules, CSS, fonts, sound and license notices. Opening Classic from that standalone file requires internet. No third-party analytics.

The game is developed in modules alongside the original compiled build. Flight physics, world batching, fleet, contracts, field log, hangar and UI are separate files. The production modules contain no test hooks. Real-device performance and long-session memory checks are still required before promoting the branch.
