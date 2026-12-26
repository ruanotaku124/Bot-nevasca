"use strict";
const { montarMenu } = require("./menus");

function gerarMenuRpg(config) {
  return montarMenu(config, "🌧️ ⚔️ 𝗠𝗘𝗡𝗨 𝗥𝗣𝗚 🌧️", [
    // Não há comandos de RPG reais no projeto além deste menu; quando um
    // comando RPG for criado, liste-o aqui com uso e descrição.
    ["🧙 𝗦𝗜𝗦𝗧𝗘𝗠𝗔 𝗥𝗣𝗚", []],
  ]);
}

module.exports = { gerarMenuRpg };
