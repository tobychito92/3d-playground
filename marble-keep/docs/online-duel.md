# Marble Keep online friend rooms

Goal: two players on separate devices can enter one invite-only 1v1 room, launch marbles and dispatch units against each other, and see the same five-heart result using the existing two diorama renderers. Keep CPU/local modes, assets and campaign storage intact. No matchmaking, login, storage migration, rankings or Playgama changes.

Plan:
1. Test bounded frame replay, commands, IDs, room codes, and encryption. Use a fixed simulation tick and one host-ordered batch per eight ticks. Guests render the same engine behind a short frame buffer. Keep history for the current match and request missing batches; use no external room database.
2. Connect an isolated Supabase Realtime topic with the Playground's existing publishable browser key. Use a random 100-bit invitation, SHA-256 to name the topic, AES-GCM for app payloads and random participant IDs. Host assigns the one guest seat; enforce explicit action types, numerical bounds, packet size and queue limits. Friend-room trust only: the host is the score authority, so do not use this for ranking.
3. Add bilingual Create, Join, Copy Invite, Leave and host-only Start/Rematch. Room links use a URL fragment. Guests keep their own board and controls first on phones. Freeze the shared simulation while the other player is unavailable; resume after short network gaps without transferring host authority. Closing a tab deliberately leaves. A stale/disconnected host can be exited. Offline modes load without any Realtime connection.
4. Verify existing suites; test two browser contexts over the real relay, cross-role fire/dispatch and a shared result, third-seat rejection, offline operation, touch drag and reconnect; recheck the live build if published. The Android/iPhone physical-device quality gate is separate from viewport simulation.

## Controls and availability

Open Castle Duel, select Online 1v1, and either Create room then Copy invite or enter a friend's room code. The host starts and can start a rematch. Both use the same controls on their own devices. In portrait the player's board appears first; the other board uses the same renderer below it. Keep both game tabs in the foreground. A short outage pauses the duel; closing a tab or a prolonged outage ends the round without awarding a win. Invite only someone you trust; anyone with the link can claim the open guest seat.

The browser's existing local campaign and offline Duel modes do not use any network connection to the room relay. Online play needs HTTPS and the Playground's current Supabase Realtime availability and quotas. No personal information, saves, or match history is stored by the feature. A room invitation is carried in the URL fragment and game-action packets are encrypted with the invitation secret. The room has no account recovery or competitive anti-cheat.

## Checks

Run `node --test marble-keep/*.test.mjs` from the repository root. Serve that root and run `python marble-keep/docs/online-duel-smoke.py` with Python Playwright and Chromium. Set `MARBLE_DUEL_URL` to the deployed duel URL to smoke-test production. Set `MOCK_REALTIME=1` to exercise the same browser flow with a local relay fixture instead of the live service. An optional `MARBLE_TEST_PROXY` supplies the authorized HTTP proxy for sandboxed development only; normal players do not need it.
