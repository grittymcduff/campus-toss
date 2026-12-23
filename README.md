# Campus Toss

A browser game for one to eight players. Play solo against bots or create a room and share its invite link. Round lengths of 2, 5 (default) and 10 minutes are available to the host. Each game includes a football, laptop, mouse, cricket bat, cover and health pickups.

[Play Campus Toss on GitHub Pages](https://grittymcduff.github.io/campus-toss/) · [Play on the original host](https://campus-toss-bristol.timothy-cronin554517.chatgpt.site/)

## Controls

Click to capture the mouse and click again to throw or swing. Use WASD to move, Space to jump, tap Ctrl to toggle crouch, and 1–4 or the wheel to change items. Press F or right-click for a close tag with the current item. Esc opens scores and room invites. Touch controls appear on mobile. Face a nearby car and press Space or E, or tap Mantle car to climb onto its roof. You can also jump onto the hood and then jump again onto the roof.

## Halls and health

East Hall and West Hall sit along the outer track. Each has four open doorways, low counters for crouching and tall equipment racks. The arena measures 95 by 84 metres. Find the yellow ladders on the north and south ends of either hall. Press E or tap the prompt to climb up or down. Crouch behind low rooftop walls or stand behind the central ventilation unit. You can drop from an open edge without losing health.

Each round starts at 100 HP. At close range, mouse hits cost 18 HP, football hits 35, laptop hits 52 and cricket bat hits 80. Throws lose 2% of base damage per 15 feet (4.572 metres), up to 20% at 150 feet. Damage rounds to the nearest HP after falloff. Swings always deal base damage. Each tag scores one point. Eight hearts are scattered across the map. Each restores up to 35 HP and reappears at another location after 8.5 seconds. At zero HP you respawn after three seconds.

## Players and reconnects

Choose Customize beside your name to update your shirt, skin tone, hair or accessories. Your browser saves your choices. Reopen the same room on the same browser and site to recover from a dropped connection. The server reserves your place through the round while the clock keeps running. Leaving explicitly releases your place. Rooms expire after 24 hours without activity.

## Graphics and performance

Open **Graphics lab** from the lobby to compare Classic, Balanced, Realistic and Ultra. Select **Crew** to rotate through the five characters. **Test FPS** runs the campus tour. **Team test** measures the local rendering load of seven animated players with a moving camera. It does not measure network latency.

Recognized gaming GPUs start on Ultra. Other devices start on Balanced. Auto adjusts render resolution during play and can step down a preset to protect frame rate. Native locks the preset and uses the display pixel ratio up to 2. Press G to cycle presets or N to toggle Auto and Native. The pause menu also includes these controls.

Both public links use GitHub Pages for the optional HDR sky and high-resolution maps. The original host includes the base set for Balanced and falls back to it when the larger files cannot load. The public room service and the database are shared across both links.

[Texture and sky credits](public/credits.txt) · [CC0 license](https://polyhaven.com/license)

## Development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. The local server uses an in-memory SQLite database that resets on restart.

Run `npm test` to rebuild and exercise room creation, scoring, heart pickups, respawns, concurrent movement, and host transfer.

## GitHub Pages

Choose **Settings → Pages → Deploy from a branch → main → / (root)**. The game URL is https://grittymcduff.github.io/campus-toss/. Run `npm run build` after editing source files and commit the generated index.html and docs directory with the source. Edit the template in public/index.html.

Pages serves the static client. The existing public Campus Toss service handles multiplayer at /sync and shares rooms with the original site. The client selects that service on grittymcduff.github.io. Local development uses the local /sync path. A new domain needs a matching client endpoint and server origin allowlist.

The Worker entry point builds to dist/server/index.js and expects a D1 binding named DB with the schema in drizzle. Publishing the Pages branch does not update the Worker. No credentials are needed for the Pages build.

Three.js and the Barlow Condensed and Nunito Sans fonts include license files in public and docs.

## Campus crew

![Campus Toss player lineup](models/crew.jpg)

Open **Customize** on the home screen. Select Alex, Casey, Morgan, Rico or Sloane, switch between **Close-up** and **Full body**, drag to rotate and try the pose buttons. Save your choices on the device before entering a room.

[Download all five animated GLBs](models/campus-toss-crew.zip). Each character has a 15-bone skeleton, vertex colors and seven clips named Idle, Walk, Run, Crouch, Jump, Throw and Swing. Models face +Z, use Y up and stand in metre units. Locomotion plays in place so the game can control movement and jump height.

On hardware graphics, close players use the detailed mesh when resolution allows. Distant players and software renderers use lighter meshes with the same skeleton. The game builds its meshes from crew.js and blends joint motion in real time. Players never need to download the GLBs. Run `npm run models` to regenerate the detailed models and check them with GLTFLoader. Refresh the bundle with `zip -j models/campus-toss-crew.zip models/*.glb`.
