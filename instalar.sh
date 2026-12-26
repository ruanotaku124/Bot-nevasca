#!/data/data/com.termux/files/usr/bin/bash
# Instalador do Bot Nevasca para Termux
set -e
echo "❄️ Instalando o Bot Nevasca..."
pkg update -y
pkg install -y git nodejs ffmpeg
cd ~
if [ -d "Bot-nevasca" ]; then
  echo "Pasta Bot-nevasca ja existe, atualizando..."
  cd Bot-nevasca && git pull
else
  git clone https://github.com/ruanotaku124/Bot-nevasca
  cd Bot-nevasca
fi
npm install
if [ ! -f settings/config.json ]; then
  cp settings/config.example.json settings/config.json
  echo "⚠️ Edite settings/config.json com seu numero e chave de API antes de ligar."
fi
echo "✅ Pronto! Para ligar o bot: cd ~/Bot-nevasca && npm start"
