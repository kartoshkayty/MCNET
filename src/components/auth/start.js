const Button = require("../../classes/base/components/Button");

const { randomBytes } = require("node:crypto");

const user = require("../../models/user");
const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const Alert = require("../../classes/base/Alert");

module.exports = new Button({
  customId: "auth_button-start-1",

  execute: async (interaction) => {
    const { member, client } = interaction;

    await interaction.deferReply({ ephemeral: true });

    const userdb = await user.findOne({ userId: member.id });

    if (userdb && userdb.status !== "pending") {
      const embed = new Alert()
        .setTitle("Ошибка взаимодействия")
        .setDescription("Похоже вы уже прошли авторизацию!");

      await interaction.editReply({ embeds: [embed] });

      return;
    }

    const state = randomBytes(14).toString("hex");

    const url = client.oauth.generateAuthUrl({
      scope: "identify",
      state,
    });

    if (userdb) {
      userdb.state = state;

      await userdb.save();
    } else {
      await user.create({
        userId: member.id,
        state,
      });
    }

    const embed = new EmbedBuilder()
      .setImage(
        "https://cdn.discordapp.com/attachments/1215307354028113920/1236649520264253460/Frame_785.png"
      )
      .setColor("#3AC50A");

    const row = new ActionRowBuilder();
    const button = new ButtonBuilder()
      .setLabel("Продолжить")
      .setURL(url)
      .setStyle(ButtonStyle.Link);

    row.addComponents(button);

    await interaction.editReply({ embeds: [embed], components: [row] });
  },
});
