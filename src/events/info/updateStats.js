const { Events, TextChannel, EmbedBuilder } = require("discord.js");

const {
  slashCommands: { guildId },
} = require("../../configs/config.json");

const Event = require("../../classes/Event");
const Client = require("../../classes/Client");
const info = require("../../models/info");

module.exports = new Event({
  name: Events.ClientReady,
  once: true,

  /**
   * @param {Client} ready
   */
  execute: (ready) => {
    setInterval(async () => {
      const infoDB = await info.findOne();
      if (!infoDB) return;

      const guild = ready.guilds.cache.get(guildId);

      /**
       * @type {TextChannel}
       */
      const channel = guild.channels.cache.get(infoDB.channelId);
      const message = await channel.messages
        .fetch(infoDB.messageId)
        .catch(() => undefined);

      if (!channel || !message) return;
      if (!message.embeds[1]) return;

      const members = await guild.members.fetch();
      const membersInVoice = members.filter((m) => m.voice.channel).size;

      const embed2 = new EmbedBuilder(message.embeds[1])
        .setFields(
          {
            name: "` 👥 Участников `",
            value: `\`\`\`json\n${guild.memberCount} пользователей\`\`\``,
            inline: true,
          },
          {
            name: "` 🔊 Голосовая активность `",
            value: `\`\`\`json\n${membersInVoice} человек\`\`\``,
            inline: true,
          }
        )
        .setTimestamp(new Date());

      await message.edit({
        embeds: [message.embeds[0], embed2],
      });
    }, 40_000);
  },
});
