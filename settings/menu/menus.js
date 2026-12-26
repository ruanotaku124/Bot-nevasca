"use strict";
const configPadrao = require("../config.json");
const { enviarMenu } = require("./enviarMenu");

// Monta o texto de um menu no mesmo visual do menu principal: mesmo
// cabeçalho, seções e rodapé. Todos os menus secundários passam por
// aqui. Os dados do sistema ficam só no menu principal.
function montarMenu(config, titulo, secoes, info = []) {
  const cfg = { ...configPadrao, ...(config || {}) };
  const prefixo = cfg.prefix || "+";
  let texto =
    `❄️✦ ───── 🌧️ ───── ✦❄️\n` +
    `   🌨️ 〔 ${cfg.NomeDoBot} 〕 🌨️\n` +
    `   ${titulo}\n` +
    `❄️✦ ───── 🌧️ ───── ✦❄️\n` +
    (info.length
      ? `\n${info.map((linha) => `${linha}\n`).join("")}\n❄️✦ ───── 🌧️ ───── ✦❄️\n`
      : "");

  secoes.forEach(([secao, itens], indice) => {
    if (indice > 0) texto += `\n❄️✦ ───── 🌧️ ───── ✦❄️\n`;
    texto += `\n🧊 ${secao} 🧊\n`;
    if (!itens.length) {
      texto += "🌧️ Nenhum comando disponível nesta categoria ainda.\n";
    }
    for (const [comando, descricao] of itens) {
      texto += `❄️${prefixo}${comando}\n   ↳ ${descricao}\n`;
    }
  });

  texto +=
    `\n❄️✦ ───── 🌧️ ───── ✦❄️\n` +
    `🌨️ Use ${prefixo}menu para voltar ao menu principal. ❄️`;
  return texto;
}

// Cada menu é um comando em settings/commands/ criado por esta fábrica,
// então todos passam pelo mesmo sistema de mídia do link.json.
function criarComandoMenu(nome, descricao, titulo, secoes, aliases = [], extra = {}) {
  return {
    name: nome,
    description: descricao,
    aliases,
    ...extra,
    async handler(sock, from, msg, args, command, config) {
      return enviarMenu(sock, from, msg, nome, montarMenu(config, titulo, secoes));
    },
  };
}

module.exports = { montarMenu, criarComandoMenu };
