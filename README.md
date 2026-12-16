# Campus Toss

A browser game for one to eight players. Play solo against bots or create a room and share its invite link. Round lengths of 2, 5 (default) and 10 minutes are available to the host. Each game includes a football, laptop, mouse, cricket bat, cover and health pickups.

[Play Campus Toss on GitHub Pages](https://grittymcduff.github.io/campus-toss/) · [Play on the original host](https://campus-toss-bristol.timothy-cronin554517.chatgpt.site/)

## Controls

Click to capture the mouse and click again to throw or swing. Use WASD to move, Space to jump, tap Ctrl to toggle crouch, and 1–4 or the wheel to change items. Press F or right-click for a close tag with the current item. Esc opens scores and room invites. Touch controls appear on mobile.

## Players and reconnects

Choose Customize beside your name to update your shirt, skin tone, hair or accessories. Your browser saves your choices. Reopen the same room on the same browser and site to recover from a dropped connection. The server reserves your place through the round while the clock keeps running. Leaving explicitly releases your place. Rooms expire after 24 hours without activity.

## Development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. The local server uses an in-memory SQLite database that resets on restart.

Run `npm test` to rebuild and exercise room creation, scoring, heart pickups, respawns, concurrent movement, and host transfer.

## GitHub Pages

Choose **Settings → Pages → Deploy from a branch → main → / (root)**. The game URL is https://grittymcduff.github.io/campus-toss/. Run `npm run build` after editing source files and commit the generated index.html and docs directory with the source. Edit the template in public/index.html.

Pages serves the static client. The existing public Campus Toss service handles multiplayer at /sync and shares rooms with the original site. The client selects that service on grittymcduff.github.io. Local development uses the local /sync path. A new domain needs a matching client endpoint and server origin allowlist.

The Worker entry point builds to dist/server/index.js and expects a D1 binding named DB with the schema in drizzle. Publishing the Pages branch does not update the Worker. No credentials are needed for the Pages build.

Three.js and the Barlow Condensed and Nunito Sans fonts include license files in public and docs.
