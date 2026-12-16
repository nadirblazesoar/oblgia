// free signals: https://194-242-56-10.sslip.io/m/gh
const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("linkserver")
    .setDescription(
      "Link the discord server to the clan you are in. (Only for admins)"
    ),
};
