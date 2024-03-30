const {
  Events,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  ModalBuilder,
  ButtonInteraction,
  EmbedBuilder,
} = require("discord.js");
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
    if (interaction.customId !== "appeal_button-create-1") return;

    const { member, guild } = interaction;

    const Appeal = await appeal.findOne({ creatorId: member.id });

    if (Appeal) {
      const appealChannel = guild.channels.cache.get(Appeal.channelId);
      const embed = new EmbedBuilder()
        .setTitle("Ошибка взаимодействия")
        .setDescription(
          `У вас уже есть одно открытое обращение ${appealChannel}.`
        )
        .setColor("2b2d31")
        .setImage(
          "https://media.discordapp.net/attachments/1215307354028113920/1222932332084858900/Group_726.png"
        );

      await interaction.reply({
        embeds: [embed],
        ephemeral: true,
      });

      return;
    }

    const modal = new ModalBuilder()
      .setCustomId("appeal_modal-create-1")
      .setTitle("Новое обращение");

    const input1 = new TextInputBuilder()
      .setCustomId("appeal_input-reason-1")
      .setLabel("Причина")
      .setPlaceholder("Можно продавать чебуреки на вашем сервере???")
      .setMaxLength(256)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph);

    const inputRow1 = new ActionRowBuilder().setComponents(input1);

    modal.addComponents(inputRow1);

    await interaction.showModal(modal);
  },
});
