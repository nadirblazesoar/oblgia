// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const clanCommands = require("../clans");
const logger = require("../../helpers/logger");

const controller = {};

controller.router = async (interaction) => {
  try {
    if (interaction.customId.includes("updateDiplomacyList-")) {
      await interaction.deferUpdate();
      clanCommands.updateDiplomacyList(interaction);
    }
  } catch (e) {
    logger.error(e);
  }
};

module.exports = controller;
