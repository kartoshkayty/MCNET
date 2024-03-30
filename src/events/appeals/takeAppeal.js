const {
  Events,
  ButtonInteraction,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  TextChannel,
} = require("discord.js");

const {
  ownerRole,
  adminRole,
  chiefModerRole,
  moderRole,
} = require("../../configs/roles.json");
const { supportNotify } = require("../../configs/channels.json");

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
    if (interaction.customId !== "appeal_button-take-1") return;
    await interaction.deferReply({ ephemeral: true });

    const { member, channel, message, guild } = interaction;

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

      await interaction.editReply({ embeds: [embed] });

      return;
    }

    const Appeal = await appeal.findOne({ channelId: channel.id });

    if (Appeal.status === "taken") {
      const embed = new EmbedBuilder()
        .setTitle("Ошибка взаимодействия")
        .setDescription("Это обращение уже было взято другим модератором!")
        .setColor("2b2d31")
        .setImage(
          "https://media.discordapp.net/attachments/1215307354028113920/1222932332084858900/Group_726.png"
        );

      await interaction.editReply({ embeds: [embed] });

      return;
    }

    Appeal.takerId = member.id;
    Appeal.status = "taken";

    await Appeal.save();

    const embed1 = new EmbedBuilder()
      .setDescription(`**Ваше обращение было взято модератором** -> ${member}`)
      .setColor("2b2d31");

    await channel.send({ embeds: [embed1] });

    const row = message.components[0];
    row.components[1].data.disabled = true;

    const embed2 = message.embeds[0];
    embed2.fields[2].value = `${member}`;

    await message.edit({ components: [row], embeds: [embed2] });

    const embed3 = new EmbedBuilder()
      .setTitle("Обращение взято")
      .setDescription("Вы успешно взяли данное обращение. Удачи!")
      .setColor("2b2d31")
      .setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1222932332328259614/Group_729.png"
      );

    await channel.permissionOverwrites.edit(member.id, { SendMessages: true });

    await interaction.editReply({ embeds: [embed3] });

    /**
     * @type {TextChannel}
     */
    const notifyChannel = guild.channels.cache.get(supportNotify);
    const notifyMessage = await notifyChannel.messages
      .fetch(Appeal.notifyId)
      .catch(() => undefined);

    if (!notifyMessage) return;

    const embed4 = new EmbedBuilder(notifyMessage.embeds[0]).setColor(
      "#ffc01e"
    );

    await notifyMessage.edit({ embeds: [embed4] });
  },
});
