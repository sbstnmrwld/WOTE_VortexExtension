const path = require("path");
const { fs, util } = require("vortex-api");

const GAME_ID = "wieldersoftheessence"; // must match the Nexus Mods domain name
const STEAM_ID = "3546610";
const EXE = "wielders-of-the-essence.exe";

const segmentsOf = (file) => file.split(path.sep);
const bepinexIndex = (file) => segmentsOf(file).findIndex((seg) => seg.toLowerCase() === "bepinex");
// A real file somewhere below a "BepInEx" folder (archives also list directories).
const isBepInExFile = (file) => {
  const idx = bepinexIndex(file);
  return idx !== -1 && !file.endsWith(path.sep) && idx < segmentsOf(file).length - 1;
};

// Mods packed as "BepInEx/plugins/..." would otherwise land in BepInEx/plugins/BepInEx/plugins.
// The BepInEx package itself is claimed earlier by Vortex's own installer (priority 10).
async function testBepInExFolder(files, gameId) {
  return { supported: gameId === GAME_ID && files.some(isBepInExFile), requiredFiles: [] };
}

async function installBepInExFolder(files) {
  const instructions = files.filter(isBepInExFile).map((file) => ({
    type: "copy",
    source: file,
    destination: path.join(...segmentsOf(file).slice(bepinexIndex(file) + 1)),
  }));
  instructions.push({ type: "setmodtype", value: "bepinex-root" });
  return { instructions };
}

function main(context) {
  context.requireExtension("modtype-bepinex");

  context.registerGame({
    id: GAME_ID,
    name: "Wielders of the Essence",
    mergeMods: true,
    queryPath: () => util.GameStoreHelper.findByAppId([STEAM_ID]).then((game) => game.gamePath),
    queryModPath: () => path.join("BepInEx", "plugins"),
    logo: "gameart.png",
    executable: () => EXE,
    requiredFiles: [EXE, "UnityPlayer.dll"],
    setup: (discovery) =>
      fs.ensureDirWritableAsync(path.join(discovery.path, "BepInEx", "plugins")),
    environment: { SteamAPPId: STEAM_ID },
    details: { steamAppId: Number(STEAM_ID) },
  });

  context.registerInstaller(
    `${GAME_ID}-bepinex-folder`,
    25,
    util.toBlue(testBepInExFolder),
    util.toBlue(installBepInExFolder),
  );

  context.once(() => {
    context.api.ext.bepinexAddGame?.({
      gameId: GAME_ID,
      autoDownloadBepInEx: true,
      architecture: "x64",
      bepinexVersion: "5.4.23", // newest 5.4.23.x; Nexus only hosts up to 5.4.22
      forceGithubDownload: true,
    });
  });

  return true;
}

module.exports = { default: main };
