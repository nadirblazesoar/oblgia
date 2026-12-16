// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("recipe")
    .setDescription("Displays the list of recipes for that code")
    .addStringOption((option) =>
      option.setName("code").setDescription("The recipe code").setRequired(true)
    ),
};
