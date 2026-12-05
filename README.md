# WOTE_VortexExtension

![WOTE_VortexExtension](https://raw.githubusercontent.com/sbstnmrwld/WOTE_VortexExtension/main/docs/banner.jpg)

**[Download on Nexus Mods](https://www.nexusmods.com/site/mods/2684)** · [GitHub releases](https://github.com/sbstnmrwld/WOTE_VortexExtension/releases/latest) · [More mods by tpnx](https://www.nexusmods.com/profile/tpnx)

[Vortex](https://www.nexusmods.com/about/vortex/) support for **Wielders of the Essence**: Vortex finds the game, installs BepInEx and manages your BepInEx mods.

## Features

- Finds the Steam version of the game automatically (Steam app 3546610).
- Downloads and installs **BepInEx 5** (5.4.23.x, Windows x64) when you start managing the game.
- Installs plugin mods into `BepInEx\plugins\`.
- Keeps the layout of mods packed with a `BepInEx\` folder, so they do not end up in `BepInEx\plugins\BepInEx\plugins\`.
- Starts the game from Vortex.

## Requirements

- [Vortex](https://www.nexusmods.com/about/vortex/)
- The Steam version of Wielders of the Essence

## Installation

### With Vortex

In Vortex, open **Games**, search for "Wielders of the Essence" and click **Manage**. Vortex downloads the extension itself.

### Manual

Download `WOTE_VortexExtension-<version>.zip` from the [latest release](https://github.com/sbstnmrwld/WOTE_VortexExtension/releases/latest) and drop it onto the drop zone under **Extensions** in Vortex. Restart Vortex afterwards.

## How it works

| File | What it does |
|---|---|
| `index.js` | Registers the game with Vortex and adds an installer for mods packed with a `BepInEx\` folder. BepInEx itself is installed through Vortex's own BepInEx support (`modtype-bepinex`). |
| `info.json` | Name, version and Nexus game id (11083) of the extension. |
| `gameart.png` | The picture Vortex shows for the game. |

## Known limitations

- Only the Steam version is detected. With another store, set the game folder by hand in Vortex.
- Tested with BepInEx 5.4.23.6. BepInEx 6 is not supported.

## AI disclosure

This extension was made by sbstnmrwld aka tpnx with the help of AI: [Claude Code](https://claude.com/claude-code) by Anthropic.

- **AI-generated:** the JavaScript code and this README, written by Claude based on sbstnmrwld's design and requests.
- **Done by a human:** the design, decisions and testing in Vortex and the game, all by sbstnmrwld.
- **Images:** the banner at the top of this README and the header and title images of the Nexus Mods page were created with Claude Code: a drawn emblem and text over a blurred game screenshot.
- **Not included:** the extension's files contain no AI-generated images, audio, voices or models.

Commits made with AI help name Claude as co-author.

## License

[MIT](LICENSE): you may use, change and share this extension, also in your own work, as long as the copyright notice is kept. Wielders of the Essence, its artwork and all game data belong to their owners and are not covered by this license.
