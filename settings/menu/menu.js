"use strict";
const configPadrao = require("../config.json");

function formatarUptime(segundos) {
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = Math.floor(segundos % 60);
  return `${h}h ${m}m ${s}s`;
}

function gerarMenu(config) {
  const cfg = { ...configPadrao, ...(config || {}) };
  const prefixo = cfg.prefix || "+";
  const uptime = formatarUptime(process.uptime());

  return `
❄️✦ ───── 🌧️ ───── ✦❄️
   🌨️ 〔 ${cfg.NomeDoBot} 〕 🌨️
   🌧️ 𝗠𝗘𝗡𝗨 𝗣𝗥𝗜𝗡𝗖𝗜𝗣𝗔𝗟 🌧️
❄️✦ ───── 🌧️ ───── ✦❄️

🧊 𝗗𝗔𝗗𝗢𝗦 𝗗𝗢 𝗦𝗜𝗦𝗧𝗘𝗠𝗔 🧊
❄ Tempo online: ${uptime}
❄ Status: 🟢 Online ❄️

🧊 𝗠𝗘𝗡𝗨𝗦 🧊
❄️${prefixo}menuadm
   ↳ menu de administração (somente admins)
❄️${prefixo}menudow
   ↳ menu de downloads
❄️${prefixo}menurpg
   ↳ menu do RPG
❄️${prefixo}menubrincadeiras
   ↳ jogos, batalhas, medidores em % e rankings
❄️${prefixo}menuai
   ↳ comandos de inteligência artificial

❄️✦ ───── 🌧️ ───── ✦❄️

🌨️ 𝗙𝗨𝗡𝗖̧𝗢̃𝗘𝗦 🌨️
❄️${prefixo}menu
   ↳ mostrar este menu principal
❄️${prefixo}ping
   ↳ latência e uptime do bot
❄️${prefixo}status
   ↳ status do bot
❄️${prefixo}traduzir <idioma> <texto>
   ↳ traduzir idioma
❄️${prefixo}s
   ↳ criar figurinha de imagem ou vídeo
❄️${prefixo}figson
   ↳ criar figurinha animada com áudio de vídeo

❄️✦ ───── 🌧️ ───── ✦❄️
🌨️ Bot online e operacional ❄️
`;
}

module.exports = {
  gerarMenu,
};
