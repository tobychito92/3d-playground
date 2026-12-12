# 3D Playground · 3D遊樂場

Eleven playable 3D browser games: 汽水灣飛車、妖怪搬屋公司、垃圾王國：磁鐵大亂鬥、雲上郵差、怪獸洗衣房、泡泡特攻隊、港式茶記、風雪燈城、月光小酌、彈珠守城、香港泊車誌. This repository contains the public browser builds and gameplay screenshots. Saves stay local to the player’s browser.

## 雲上郵差 2 · Skybound Express

[Open the new edition](./cloud-post/sky/) or [play the original](./cloud-post/). The new game includes 36 islands, 60 campaign jobs, a 12-ship hangar, equipment, a post office, flight exams and a catalogue of 280 finds. [Run, test or package the game](./cloud-post/sky/README.md). The gallery counts a completed delivery in either game and awards gold for a perfect landing with at least 92% cargo condition in the new edition.

## 汽水灣飛車 · Soda Bay Racers v16

[Play Soda Bay Racers v16](https://tobychito92.github.io/3d-playground/soda-bay-racers/?v=16) with a 60-stage career, 10 courses, two shortcuts per course, four-wheel suspension, pressure skills, double items, finish photos and local ghost races. [See controls and run the optional server](./soda-bay-racers/V16.md) for 2–6 players, spectators and verified time trials. [Play the archived v11](https://tobychito92.github.io/3d-playground/soda-bay-racers/v11.html).

## 2026-12 expansion

- 妖怪搬屋公司: six new jobs (18 total), including a three-floor inn with 32 deliveries.
- 垃圾王國: three engineering mission chains, including magnetic harbor gates.
- 雲上郵差: four new flight routes.
- 怪獸洗衣房: four new shifts.
- 泡泡特攻隊: four new arenas with different objectives.

- [港式茶記 · 街坊歲月](./rainy-night-cafe/): 64 recipes, eight shifts, three-night tour, endless market, a multi-day café career and 2–4 player co-op. [Build and play](./rainy-night-cafe/README.md).

The shared browser renderer is Three.js 0.186.1, with its MIT license under `vendor/three/`.

## 風雪燈城 · Lantern Bastion

The gallery links to the [published 3D tower-defense game](https://tobychito92.github.io/lantern-bastion/). Its browser build is maintained in the [Lantern Bastion repository](https://github.com/tobychito92/lantern-bastion); this gallery release does not change it.

## 月光小酌 · Moonlight Mix

[Play the 3D cocktail bar](https://tobychito92.github.io/3d-playground/moonlight-mix/). Original standalone Pillowfort browser export (Cantonese and English), with locally served game assets.

## 彈珠守城 · Marble Keep

[Play Marble Keep](https://tobychito92.github.io/3d-playground/marble-keep/). The campaign has 20 individually selectable 3D locations and 180 waves, with 69 enemy types including offspring. The bilingual bestiary explains counterplay. Castle Duel uses the same full 3D renderer on both boards in CPU and same-device two-player matches: aim marbles, pick a lane and send troops, and protect five hearts through staged neutral assaults. Between-wave drafts have illustrated cards in both languages. Completion marks, high scores, and the last language selection are saved locally.

## 香港泊車誌 · Hong Kong Parking Diary

[Play Hong Kong Parking Diary](https://tobychito92.github.io/3d-playground/hong-kong-parking-diary/). 24 parking challenges across six districts and 12 drivable vehicles. Seven original models are inspired by real makes and models, without OEM badges or claims of exact specifications. The stage and garage tabs retain vehicle choices and completion records locally. Traditional Chinese and English switch in-game, with the last selection stored locally.

## Arcade medals and interface conventions

The homepage reads each game's existing completion data from the current browser. A clear or a real medal is needed; a high score on a loss, a practice run, a page visit, or a vote is not a clear. The gold state is used only when the game records gold or three stars. Nothing is sent to the ratings service, and the strip does not overwrite saves. Progress follows the browser and site origin, not a login. For Soda Bay Racers, a V16 career stage with one or two stars counts as a clear and three stars on a single stage earn gold. Garage totals, regular races and practice results do not count.

The ten Games Pages titles (including Marble Keep's duel mode) use the shared pause control and panel styles in `shared/game-pause.css` and `shared/game-pause.mjs`. Existing pause menus keep their own settings and actions; the parking exam, marble boards and Lantern Bastion use a small modal tied to the game clock. The separately hosted Lantern Bastion Pages release carries matching copies of the shared assets. The marketplace upload package is separate.

For future game interface changes: put pause in the upper-right, keep movement lower-left and the two or three core actions lower-right, and put secondary controls in the pause/settings tray. Use a short icon + accessible label for each new control, keep input targets at least 44 CSS pixels on touch, and honour safe-area insets. Localize new labels and tutorial cues in games with English and Traditional Chinese toggles. Test a 390px touch viewport and desktop controls before release. Existing keyboard bindings and saved preferences should remain valid.
