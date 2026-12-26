"use strict";
const chalk = require("chalk");
const readline = require("readline");

// Paleta do Bot Nevasca: gelo, neve e azul congelado.
const colors = {
  primary: "#7FDBFF",
  secondary: "#BDEFFF",
  success: "#A7F3D0",
  warning: "#FFE082",
  error: "#FF8A80",
  info: "#D6F4FF",
  dark: "#0B2A3C",
  light: "#F4FBFF",
};

function timestamp() {
  return new Date().toLocaleTimeString("pt-BR");
}

function criarStatus(icone, cor) {
  return (text) => {
    console.log(
      chalk.hex(cor).bold(`${icone} [${timestamp()}] `) + chalk.hex(cor)(text)
    );
  };
}

const status = {
  info: criarStatus("❄️", colors.info),
  success: criarStatus("🧊", colors.success),
  warning: criarStatus("🌨️", colors.warning),
  error: criarStatus("🥶", colors.error),
  connection: criarStatus("❅", colors.primary),
  message: criarStatus("🌨️", "#BDEFFF"),
  command: criarStatus("❄️", "#7FDBFF"),
  save: criarStatus("🧊", "#A5F3FC"),
  antilink: criarStatus("🚫", "#FF8A80"),
  welcome: criarStatus("👋", "#BAE6FD"),
  config: criarStatus("⚙️", "#67E8F9"),
  update: criarStatus("❄️", colors.primary),
};

function showBanner(title = "BOT NEVASCA") {
  const separador = "❄️✦ ───── ❅ ───── ✦❄️";
  console.log(chalk.hex(colors.primary).bold(separador));
  console.log(chalk.hex(colors.light).bold(`🌨️ 〔 ${title} 〕 🌨️`));
  console.log(chalk.hex(colors.primary).bold(separador));
  console.log("");
}

function promptInput(label) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    const texto = String(label || "").trimEnd();
    const prompt = chalk.hex(colors.primary).bold(
      texto.endsWith(":") ? `${texto} ` : `${texto}: `
    );
    rl.question(prompt, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

function showStats(stats) {
  const border = "─".repeat(60);
  console.log(chalk.hex(colors.primary)(`┌${border}┐`));
  console.log(
    chalk.hex(colors.primary)(
      `│${chalk.bgHex(colors.dark).whiteBright.bold(" ESTATÍSTICAS DO BOT NEVASCA ".padStart(45).padEnd(60))}│`
    )
  );
  console.log(chalk.hex(colors.primary)(`├${border}┤`));

  Object.entries(stats).forEach(([key, value]) => {
    const line = `│ ${key.padEnd(25)} ${String(value).padStart(30)} │`;
    console.log(chalk.hex(colors.primary)(line));
  });

  console.log(chalk.hex(colors.primary)(`└${border}┘`));
  console.log("");
}

function showProgress(current, total, label = "Progresso na nevasca") {
  const percentage = total ? Math.round((current / total) * 100) : 0;
  const filled = total ? Math.round((current / total) * 30) : 0;
  const empty = 30 - filled;
  const bar = "█".repeat(filled) + "░".repeat(empty);
  console.log(
    chalk.hex(colors.primary)(`❄️ ${label}: [${bar}] ${percentage}% (${current}/${total})`)
  );
}

function clearScreen() {
  console.clear();
}

function showSeparator(text = "") {
  if (text) {
    console.log(chalk.hex(colors.primary)(`❄️✦ ───── ${text} ───── ✦❄️`));
  } else {
    console.log(chalk.hex(colors.primary)("❄️✦ ───── ❅ ───── ✦❄️"));
  }
}

function showTable(headers, rows) {
  const colWidths = headers.map((header, i) =>
    Math.max(header.length, ...rows.map((row) => String(row[i] || "").length))
  );

  const headerRow =
    "│ " + headers.map((header, i) => header.padEnd(colWidths[i])).join(" │ ") + " │";
  const separator =
    "├" + colWidths.map((width) => "─".repeat(width + 2)).join("┼") + "┤";
  const topBorder =
    "┌" + colWidths.map((width) => "─".repeat(width + 2)).join("┬") + "┐";
  const bottomBorder =
    "└" + colWidths.map((width) => "─".repeat(width + 2)).join("┴") + "┘";

  console.log(chalk.hex(colors.primary)(topBorder));
  console.log(chalk.hex(colors.primary).bold(headerRow));
  console.log(chalk.hex(colors.primary)(separator));

  rows.forEach((row) => {
    const rowText =
      "│ " +
      row.map((cell, i) => String(cell || "").padEnd(colWidths[i])).join(" │ ") +
      " │";
    console.log(chalk.hex(colors.info)(rowText));
  });

  console.log(chalk.hex(colors.primary)(bottomBorder));
}

module.exports = {
  showBanner,
  status,
  promptInput,
  showStats,
  showProgress,
  clearScreen,
  showSeparator,
  showTable,
  colors,
};
