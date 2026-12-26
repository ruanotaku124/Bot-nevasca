"use strict";
const { montarMenu } = require("./menus");

function gerarMenuDono(config) {
  return montarMenu(config, "🌧️ 👑 𝗠𝗘𝗡𝗨 𝗗𝗢𝗡𝗢 🌧️", [
    [
      "🔑 𝗔𝗣𝗜 𝗞𝗘𝗬",
      [
        ["criarkey", "key e quantidade (ex.: criarkey minha-key 300)"],
        ["recarregar", "quantidade para recarregar a key do settings (ex.: recarregar 600)"],
        ["saldo", "requisições restantes da key do settings"],
        ["statuspedido", "orderId do pedido PIX"],
      ],
    ],
    [
      "👑 𝗘𝗫𝗖𝗟𝗨𝗦𝗜𝗩𝗢 𝗗𝗢 𝗗𝗢𝗡𝗢",
      [
        ["restart", "reiniciar o bot"],
        ["antipv on/off", "ignorar mensagens no privado"],
        ["aluguel on/off", "ativar/desativar o modo aluguel do grupo"],
        ["addias", "dias de aluguel ao grupo (ex.: addias 15)"],
        ["sair", "fazer o bot sair do grupo atual"],
        ["entrar", "link do grupo para o bot entrar"],
      ],
    ],
    [
      "⚙️ 𝗖𝗢𝗡𝗙𝗜𝗚𝗨𝗥𝗔𝗖̧𝗔̃𝗢",
      [
        ["config", "ver a configuração atual do bot"],
        ["prefixo", "novo prefixo do bot (ex.: prefixo !)"],
        ["nomebot", "novo nome do bot"],
        ["nickdono", "novo nick do dono"],
      ],
    ],
  ]);
}

module.exports = { gerarMenuDono };