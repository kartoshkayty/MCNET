const { Events, ModalSubmitInteraction, EmbedBuilder } = require("discord.js");

const { supportNotify } = require("../../configs/channels.json");

const Event = require("../../classes/Event");

const appeal = require("../../models/appeal");

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,

  /**
   *
   * @param {ModalSubmitInteraction} interaction
   */
  execute: async (interaction) => {
    if (!interaction.isModalSubmit()) return;
    if (interaction.customId !== "appeal_modal-close-1") return;
    await interaction.deferReply({ ephemeral: true });

    const { member, fields, channel, guild } = interaction;

    const reason = fields.getTextInputValue("appeal_input-reason-2");

    const Appeal = await appeal.findOne({ channelId: channel.id });

    if (!Appeal) {
      const embed = new EmbedBuilder()
        .setDescription("К сожалению, я не смог найти ваше обращение...")
        .setTitle("Ошибка взаимодействия")
        .setColor("2b2d31")
        .setImage(
          "https://media.discordapp.net/attachments/1215307354028113920/1222932332084858900/Group_726.png"
        );

      await interaction.editReply({ embeds: [embed] });

      return;
    }

    const notifyChannel = guild.channels.cache.get(supportNotify);
    const notifyMessage = await notifyChannel.messages
      .fetch(Appeal.notifyId)
      .catch(() => undefined);

    const creator = guild.members.cache.get(Appeal.creatorId);

    if (notifyMessage) {
      const embed = new EmbedBuilder(notifyMessage.embeds[0])
        .setColor("#dd2626")
        .setDescription(
          `📨 **Обращение в поддержку**${creator ? ` -> ${creator}.` : "**.**"}`
        );

      await notifyMessage.edit({ embeds: [embed] });
    }

    if (creator) {
      const embed = new EmbedBuilder()
        .setDescription(
          "```ansi\n📢 Ваше обращение было [2;31mзакрыто[0m```\n> Надеемся, что вы получили ответы на все интересующие вас вопросы по поводу работы **Minecraft СНГ**."
        )
        .setFields({
          name: "Закрыто с причиной:",
          value: `\`\`\`${reason}\`\`\``,
        })
        .setColor("2b2d31")
        .setImage(
          "https://media.discordapp.net/attachments/1215307354028113920/1218175135111053312/7c97ba0baf9f666821ec753251aad539.png"
        );

      await creator.send({ embeds: [embed] }).catch(() => undefined);
    }

    const embed = new EmbedBuilder()
      .setTitle("Закрытие обращения...")
      .setDescription("Этот канал в скором времени удалится!")
      .setColor("2b2d31")
      .setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1222932332328259614/Group_729.png"
      );

    await interaction.editReply({ embeds: [embed] });

    await channel.delete();
    await Appeal.deleteOne();
  },
});
