# PHANTOM WORLD

A static multi-page browser game hub. Upload all files in this folder to the root of a GitHub repository and enable GitHub Pages.

## Pages
- `index.html` — Home
- `games.html` — Game library
- `ttt.html`, `snake.html`, `memory.html`, `reaction.html` — individual game pages
- `ludo.html` — 2–4 player classic-style Ludo
- `profile.html`, `leaderboard.html`, `friends.html`, `store.html`, `settings.html`

## GitHub Pages setup
1. Create a new public repository named `PHANTOM-WORLD`.
2. Extract this ZIP.
3. Upload every file from the extracted folder (not the folder itself) into the repository root.
4. Commit with message: `Launch PHANTOM WORLD - complete game hub`
5. In Settings → Pages, choose Deploy from a branch → `main` → `/ (root)` → Save.
6. Wait for the Pages deployment to finish.

## Notes
- Progress is stored in the browser's localStorage on that device.
- Leaderboard is local-only; there is no server or global online leaderboard.
- Friends and Online Multiplayer are placeholders marked Coming Soon.
- Audio playback requires a user gesture on many mobile browsers.
- Ludo implements a classic-style local ruleset, not the Ludo King source code, branding, or online services.

Each game page has its own procedural soundtrack and sound effects. Browser autoplay restrictions mean audio begins after the first tap/click; use the music controls on the game page.
