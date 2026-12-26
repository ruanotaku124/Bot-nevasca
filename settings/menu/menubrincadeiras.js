"use strict";
const configPadrao = require("../config.json");
const { brincadeiras } = require("../brincadeiras");

function uso(item, prefixo) {
  if (item.nome === "criarank") return `${prefixo}criarank <tema>`;
  if (item.tipo === "acao" || item.tipo === "medidor" || item.nome === "roleta") {
    return `${prefixo}${item.nome} @usuario`;
  }
  return `${prefixo}${item.nome}`;
}

// Igual aos outros menus: comando numa linha e explicação na linha
// de baixo com ↳, mas sem emoji na explicação e sem o bloco de
// dados do sistema.
function gerarMenuBrincadeiras(config, msg, from) {
  const cfg = { ...configPadrao, ...(config || {}) };
  const prefixo = cfg.prefix || "+";
  const secoes = [
    ["jogos", "🎲 𝗝𝗢𝗚𝗢𝗦 𝗗𝗔 𝗡𝗘𝗩𝗔𝗦𝗖𝗔"],
    ["interacoes", "⚔️ 𝗕𝗔𝗧𝗔𝗟𝗛𝗔 𝗗𝗘 𝗡𝗘𝗩𝗘"],
    ["medidores", "🌡️ 𝗧𝗘𝗥𝗠Ô𝗠𝗘𝗧𝗥𝗢𝗦 𝗗𝗢 𝗚𝗘𝗟𝗢"],
    ["ranks", "🏆 𝗥𝗔𝗡𝗞𝗜𝗡𝗚𝗦 𝗗𝗢 𝗜𝗖𝗘𝗕𝗘𝗥𝗚"],
  ];

  let texto =
    "❄️✦ ───── 🌧️ ───── ✦❄️\n" +
    `   🌨️ 〔 ${cfg.NomeDoBot} 〕 🌨️\n` +
    "   🌧️ 🎮 𝗠𝗘𝗡𝗨 𝗕𝗥𝗜𝗡𝗖𝗔𝗗𝗘𝗜𝗥𝗔𝗦 🌧️\n" +
    "❄️✦ ───── 🌧️ ───── ✦❄️\n";

  secoes.forEach(([chave, titulo], indice) => {
    if (indice > 0) texto += "\n❄️✦ ───── 🌧️ ───── ✦❄️\n";
    texto += `\n🧊 ${titulo} 🧊\n`;
    for (const item of brincadeiras.filter((b) => b.secao === chave)) {
      texto += `❄️${uso(item, prefixo)}\n   ↳ ${item.desc}\n`;
    }
  });

  texto +=
    "\n❄️✦ ───── 🌧️ ───── ✦❄️\n" +
    `🌨️ Use ${prefixo}menu para voltar ao menu principal. ❄️`;
  return texto;
}

module.exports = { gerarMenuBrincadeiras };
