const {
  Events,
  GuildMember,
  TextChannel,
  EmbedBuilder,
} = require("discord.js");
const {
  messages: {
    info: { messageId, channelId },
  },
} = require("../../configs/config.json");

const Event = require("../../classes/Event");

module.exports = new Event({
  name: Events.GuildMemberAdd,
  once: false,

  /**
   *
   * @param {GuildMember} member
   */
  execute: async (member) => {
    const { guild } = member;

    /**
     * @type {TextChannel}
     */
    const channel = guild.channels.cache.get(channelId);
    const message = await channel.messages
      .fetch(messageId)
      .catch(() => undefined);

    if (!channel || !message) return;
    if (!message.embeds[1]) return;

    const embed = new EmbedBuilder(message.embeds[1])
      .setDescription(
        `\`\`\`ansi\n👋 [2;36mПривет![0m\`\`\`\n> **Приветствую** ${member} на нашем **Discord сервере**! Для более приятного время провождения ознакомьтесь с информацией в данном каналом.\n\n\`\`\`ansi\n[2;36m[1;36mMinecraft СНГ[0m[2;36m[0m — русскоязычное сообщество для поиска новых знакомств и создателей контента.\`\`\``
      )
      .setTimestamp(new Date());

    await message.edit({ embeds: [message.embeds[0], embed] });
  },
});
