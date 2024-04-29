const {
  Events,
  ButtonInteraction,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
} = require("discord.js");

const { randomBytes } = require("node:crypto");

const Event = require("../../classes/Event");
const user = require("../../models/user");
const Client = require("../../classes/Client");

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,

  /**
   * @typedef {{client: Client}} intOpt
   * @param {ButtonInteraction & intOpt} interaction
   */
  execute: async (interaction) => {
    if (!interaction.isButton()) return;
    if (interaction.customId !== "auth_button-start-1") return;

    await interaction.deferReply({ ephemeral: true });

    const { member, client } = interaction;

    const state = randomBytes(16).toString("hex");

    const userdb = await user.findOne({ userId: member.id });

    if (userdb) {
      if (userdb.status === "failed") {
        const embed = new EmbedBuilder()
          .setAuthor({
            name: "ОШИБКА",
            iconURL:
              "https://media.discordapp.net/attachments/1215307354028113920/1230526720449187920/Frame_731.png",
          })
          .setColor("CC393B")
          .setTitle("Проверка провалена")
          .setDescription(
            "К сожалению, что ваш аккаунт не прошел проверку нашей системой."
          );

        await interaction.editReply({ embeds: [embed] });

        return;
      }

      if (userdb.status === "verified") {
        const embed = new EmbedBuilder()
          .setAuthor({
            name: "ОШИБКА",
            iconURL:
              "https://media.discordapp.net/attachments/1215307354028113920/1230526720449187920/Frame_731.png",
          })
          .setColor("CC393B")
          .setTitle("Вы уже авторизовались")
          .setDescription(
            "Похоже, что данный аккаунт уже авторизирован в нашем системе."
          );

        await interaction.editReply({ embeds: [embed] });

        return;
      }

      userdb.state = state;
      await userdb.save();
    } else {
      await user.create({
        userId: member.id,
        state,
      });
    }

    const authLink = client.oauth.generateAuthUrl({
      scope: ["identify"],
      state,
    });

    const row = new ActionRowBuilder();
    const button1 = new ButtonBuilder()
      .setStyle(ButtonStyle.Link)
      .setEmoji("➡️")
      .setLabel("Далее")
      .setURL(authLink);

    row.addComponents(button1);

    const embed = new EmbedBuilder()
      .setColor("2b2d31")
      .setDescription(
        "```ansi\n[2;31m[1;31mВнимание! [0m[2;31m[0mНе забудьте проверить открыт ли у вас ЛС.```"
      )
      .setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1230521227358113792/Frame_728.png"
      );

    await interaction.editReply({ embeds: [embed], components: [row] });
  },
});
