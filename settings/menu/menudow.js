"use strict";
const { montarMenu } = require("./menus");

function gerarMenuDow(config) {
  return montarMenu(config, "🌧️ 📥 𝗠𝗘𝗡𝗨 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗦 🌧️", [
    [
      "📥 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗦",
      [
        ["play <música ou URL do YouTube>", "baixar áudio do YouTube (MP3)"],
        ["playvideo <vídeo ou URL do YouTube>", "baixar vídeo do YouTube (MP4)"],
        ["instagram <URL do post/reel>", "baixar mídia do Instagram"],
        ["facebook <URL do vídeo/post>", "baixar mídia do Facebook"],
        ["kwai <URL do vídeo>", "baixar mídia do Kwai"],
        ["tiktok <URL do vídeo>", "baixar mídia do TikTok"],
        ["twitter <URL do post/vídeo>", "baixar mídia do Twitter/X"],
        ["pinterest <termo> | <quantidade>", "buscar imagens no Pinterest"],
      ],
    ],
  ]);
}

module.exports = { gerarMenuDow };
