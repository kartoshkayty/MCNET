const {
  Events,
  ButtonInteraction,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  ModalBuilder,
} = require("discord.js");
const Event = require("../../classes/Event");

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,

  /**
   *
   * @param {ButtonInteraction} interaction
   */
  execute: async (interaction) => {
    if (!interaction.isButton()) return;
    if (interaction.customId !== "support_button-createAppeal-1") return;

    const modal = new ModalBuilder().setCustomId("support_modal-createAppeal-1").setTitle("Новое обращение");

    const input1 = new TextInputBuilder()
      .setCustomId("support_input-reason-1")
      .setLabel("Причина")
      .setPlaceholder(
        "Можно продавать чебуреки на вашем сервере???"
      )
      .setMaxLength(256)
      .setRequired(true)
      .setStyle(TextInputStyle.Paragraph);

    const inputRow1 = new ActionRowBuilder().setComponents(input1);

    modal.addComponents(inputRow1);

    await interaction.showModal(modal);
  },
});
