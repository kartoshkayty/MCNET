const {
  Events,
  ModalSubmitInteraction,
  ChannelType,
  PermissionFlagsBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

const Event = require("../../classes/Event");

const { appealParent } = require("../../configs/parents.json");
const { supportNotify } = require("../../configs/channels.json");
const {
  moderRole,
  chiefModerRole,
  adminRole,
  ownerRole,
} = require("../../configs/roles.json");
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
    if (interaction.customId !== "appeal_modal-create-1") return;

    await interaction.deferReply({ ephemeral: true });

    const { fields, member, guild } = interaction;

    const reason = fields
      .getTextInputValue("appeal_input-reason-1")
      .replace(/`/g, "");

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

      await interaction.editReply({
        embeds: [embed],
        ephemeral: true,
      });

      return;
    }

    const ticket = await guild.channels.create({
      name: `📨┃${member.user.username}`,
      parent: appealParent,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: member.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.AttachFiles,
            PermissionFlagsBits.ReadMessageHistory,
            PermissionFlagsBits.EmbedLinks,
          ],
        },
        {
          id: guild.roles.everyone.id,
          deny: [PermissionFlagsBits.ViewChannel],
        },
        {
          id: moderRole,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.ReadMessageHistory,
            PermissionFlagsBits.AttachFiles,
            PermissionFlagsBits.EmbedLinks,
          ],
          deny: [PermissionFlagsBits.SendMessages],
        },
        {
          id: chiefModerRole,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.ReadMessageHistory,
            PermissionFlagsBits.AttachFiles,
            PermissionFlagsBits.EmbedLinks,
          ],
          deny: [PermissionFlagsBits.SendMessages],
        },
        {
          id: adminRole,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.ReadMessageHistory,
            PermissionFlagsBits.AttachFiles,
            PermissionFlagsBits.EmbedLinks,
          ],
          deny: [PermissionFlagsBits.SendMessages],
        },
        {
          id: ownerRole,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.ReadMessageHistory,
            PermissionFlagsBits.AttachFiles,
            PermissionFlagsBits.EmbedLinks,
          ],
          deny: [PermissionFlagsBits.SendMessages],
        },
      ],
    });

    const notifyChannel = guild.channels.cache.get(supportNotify);

    const embed2 = new EmbedBuilder()
      .setColor("#2cc976")
      .setDescription(`📨 **Обращение в поддержку** -> ${ticket}`);

    const notifyMsg = await notifyChannel.send({ embeds: [embed2] });

    await appeal.create({
      channelId: ticket.id,
      creatorId: member.id,
      notifyId: notifyMsg.id,
    });

    const embed1 = new EmbedBuilder()
      .setTitle("Обращение в поддержку")
      .setFields(
        {
          name: "Описание:",
          value: `\`\`\`${reason}\`\`\``,
        },
        {
          name: "Открыл:",
          value: `${member}`,
          inline: true,
        },
        {
          name: "Принято:",
          value: `_Пока никем..._`,
          inline: true,
        }
      )
      .setColor("2b2d31")
      .setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1218175135111053312/7c97ba0baf9f666821ec753251aad539.png"
      );

    const row = new ActionRowBuilder();

    const button1 = new ButtonBuilder()
      .setCustomId("appeal_button-close-1")
      .setEmoji("🚫")
      .setLabel("Закрыть")
      .setStyle(ButtonStyle.Secondary);
    const button2 = new ButtonBuilder()
      .setCustomId("appeal_button-take-1")
      .setEmoji("✅")
      .setLabel("Взять")
      .setStyle(ButtonStyle.Secondary);

    row.addComponents(button1, button2);

    await ticket.send({ embeds: [embed1], components: [row] });

    const embed3 = new EmbedBuilder()
      .setColor("2b2d31")
      .setTitle("Обращение открыто")
      .setDescription(`Перейдите в канал ${ticket} для дальнейших действий.`)
      .setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1222932332328259614/Group_729.png"
      );

    await interaction.editReply({ embeds: [embed3] });
  },
});
