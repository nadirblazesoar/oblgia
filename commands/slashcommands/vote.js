// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("vote")
    .setDescription("Information for voting and helping the bot"),
};
