# 伙計開工 • Tea shop co-op

遊戲主頁揀「伙計開工」，選一更，再揀同機人數。3D Playground 預設使用 Supabase Realtime，毋須填網址。房主開房，將十位房號俾朋友，等大家加入後撳「房主開檔」。只加入信任嘅房間，房主要保持遊戲喺前景。離隊或關閉房主頁面會解散房間。

| 角色 | 行走 | 互動 | 交收 | 改單 | 換盤 | 下一單 | 求助 |
|---|---|---|---|---|---|---|---|
| P1 | WASD | E | Q | X | Z | Tab | N |
| P2 | ↑←↓→ | Enter | Right Shift | / | . | , | ; |
| P3 | IJKL | U | O | Y | ] | 0 | [ |
| P4 | TFGH | R | V | B | - | ~ | ＼ |

靠近空手同事再交收，可傳食材、成品同外賣袋。每位夥計有自己嘅選單焦點，按「下一單」轉單，互動時自動揀對應工序。網上玩家各用 P1 鍵位，亦可用觸控。房主負責暫停、重玩同加分煮食挑戰。部分鍵盤無法同時辨識多個按鍵，建議多人連線時使用獨立裝置。

## Hosting

From this directory run `npm ci`, `npm run build`, then `node scripts/coop-server.mjs`. Open <http://127.0.0.1:8787/>. The process serves the game and its WebSocket relay on the same port. GitHub Pages defaults to the Playground project's Supabase Realtime service. Each room uses a random 40-bit code as a bearer invitation on a public broadcast topic. Share only with trusted players. No login or database rows are used. Game state and inputs pass through Supabase, never career saves. Usage counts towards the project's Realtime and bandwidth quotas. Rooms end when the host leaves. Backgrounding a phone may disconnect a player.

For a separate relay, expand Advanced and enter its URL. Port 8787 defaults to the local relay. Clear that field to use Supabase. Run the browser test with CAFE_ONLINE=1 to test cloud rooms, including a fourth seat and a rejected fifth player.

- To play over a trusted LAN, bind `HOST` to the server's LAN IP and navigate to that same address from all devices. The optional `PORT` setting defaults to 8787.
- For internet access run behind a TLS proxy with WebSocket upgrades on `/coop`, preserve the host header and forward to the loopback address. Use the same HTTPS origin for all players. To serve the game from a separate site, set `CAFE_ORIGIN` to its exact allowed origin (scheme and host without a path or trailing slash), then enter the relay's `wss://your-host/coop` address in the lobby. Restrict public access at the proxy to your play group.
- The host browser runs the shared shift and validates guest actions. Guest browsers receive shift snapshots and render locally. No multiplayer save, host migration or reconnection guarantee. Use matching builds and station layouts. The host's tab must remain active. Up to four players share an eight-shift selection. Only the host handles the optional timed cooking bonus. Players can still collect all dishes without it.
- For a browser smoke test install Python Playwright and Chromium, start the server, then run `python scripts/coop-browser-test.py` (override the local URL with `CAFE_TEST_URL`).
