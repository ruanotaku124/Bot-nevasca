"use strict";
const { montarMenu } = require("./menus");

function gerarMenuAdm(config) {
  return montarMenu(config, "🌧️ 🛡️ 𝗠𝗘𝗡𝗨 𝗔𝗗𝗠𝗜𝗡 🌧️", [
    ["👥 𝗔𝗗𝗠𝗜𝗡𝗜𝗦𝗧𝗥𝗔𝗖̧𝗔̃𝗢 — 𝗦𝗢𝗠𝗘𝗡𝗧𝗘 𝗔𝗗𝗠𝗜𝗡𝗜𝗦𝗧𝗥𝗔𝗗𝗢𝗥𝗘𝗦", [
      ["ban @usuario", "remover participante do grupo"],
      ["autorizar", "aprovar todas as solicitações pendentes"],
      ["deletar", "apagar a mensagem respondida"],
      ["advertir @usuario", "dar advertência (3 = remoção do grupo)"],
      ["advertencias", "ver lista de advertências do grupo"],
      ["antilink on/off", "ativar/desativar anti-link"],
      ["antiimagem on/off", "ativar/desativar anti-imagem"],
      ["antifigurinha on/off", "ativar/desativar anti-figurinha"],
      ["autofig on/off", "ativar/desativar figurinha automática das mídias"],
      ["brincadeira on/off", "ativar/desativar as brincadeiras do grupo"],
    ]],
  ]);
}

module.exports = { gerarMenuAdm };
