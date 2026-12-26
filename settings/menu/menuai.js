"use strict";
const { montarMenu } = require("./menus");

function gerarMenuAi(config) {
  return montarMenu(config, "🌧️ 🤖 𝗠𝗘𝗡𝗨 𝗔𝗜 🌧️", [
    ["🤖 𝗜𝗡𝗧𝗘𝗟𝗜𝗚𝗘̂𝗡𝗖𝗜𝗔 𝗔𝗥𝗧𝗜𝗙𝗜𝗖𝗜𝗔𝗟", []],
  ]);
}

module.exports = { gerarMenuAi };
