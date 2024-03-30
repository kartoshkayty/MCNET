const {
  Events,
  ButtonInteraction,
  EmbedBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
} = require("discord.js");

const {
  ownerRole,
  adminRole,
  chiefModerRole,
  moderRole,
} = require("../../configs/roles.json");

const Event = require("../../classes/Event");
const appeal = require("../../models/appeal");

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,

  /**
   *
   * @param {ButtonInteraction} interaction
   */
  execute: async (interaction) => {
    if (!interaction.isButton()) return;
    if (interaction.customId !== "appeal_button-close-1") return;

    const { member, channel } = interaction;

    if (
      ![ownerRole, adminRole, chiefModerRole, moderRole].some((role) =>
        member.roles.cache.has(role)
      )
    ) {
      const embed = new EmbedBuilder()
        .setTitle("Ошибка взаимодействия")
        .setDescription(
          "Похоже, что у вас недостаточно прав для использования этого."
        )
        .setColor("2b2d31")
        .setImage(
          "https://media.discordapp.net/attachments/1215307354028113920/1222932332084858900/Group_726.png"
        );

      await interaction.reply({ embeds: [embed], ephemeral: true });

      return;
    }

    const Appeal = await appeal.findOne({ channelId: channel.id });

    if (Appeal.status === "pending" || Appeal.takerId !== member.id) {
      const embed = new EmbedBuilder()
        .setDescription("Это обращение уже было взято другим модератором!")
        .setTitle("Ошибка взаимодействия")
        .setColor("2b2d31")
        .setImage(
          "https://media.discordapp.net/attachments/1215307354028113920/1222932332084858900/Group_726.png"
        );

      await interaction.reply({ embeds: [embed], ephemeral: true });

      return;
    }

    const modal = new ModalBuilder()
      .setCustomId("appeal_modal-close-1")
      .setTitle("Закрыть обращение");

    const input1 = new TextInputBuilder()
      .setCustomId("appeal_input-reason-2")
      .setLabel("Причина")
      .setPlaceholder("Пися маленькая")
      .setMaxLength(128)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph);

    const inputRow1 = new ActionRowBuilder().setComponents(input1);

    modal.addComponents(inputRow1);

    await interaction.showModal(modal);
  },
});
