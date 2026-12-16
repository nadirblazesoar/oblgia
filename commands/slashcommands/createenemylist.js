// free signals: https://194-242-56-10.sslip.io/m/gh
const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("createenemylist")
    .setDescription(
      "Create a list of enemy clans. (Only for admins or members with permissions)"
    ),
};
