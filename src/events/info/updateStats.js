const { Events, TextChannel, EmbedBuilder } = require("discord.js");

const {
  messages: {
    info: { messageId, channelId },
  },
  slashCommands: { guildId },
} = require("../../configs/config.json");

const Event = require("../../classes/Event");
const Client = require("../../classes/Client");

module.exports = new Event({
  name: Events.ClientReady,
  once: true,

  /**
   * @param {Client} ready
   */
  execute: (ready) => {
    setInterval(async () => {
      const guild = ready.guilds.cache.get(guildId);

      /**
       * @type {TextChannel}
       */
      const channel = guild.channels.cache.get(channelId);
      const message = await channel.messages
        .fetch(messageId)
        .catch(() => undefined);

      if (!channel || !message) return;
      if (!message.embeds[1]) return;

      const members = await guild.members.fetch();
      const membersInVoice = members.filter((m) => m.voice.channel).size;

      const embed = new EmbedBuilder(message.embeds[1]);

      embed.setFields(
        {
          name: "` Участники `",
          value: `\`\`\`json\n${guild.memberCount} пользователей\`\`\``,
          inline: true,
        },
        {
          name: "` Голосовая активность `",
          value: `\`\`\`json\n${membersInVoice} человек\`\`\``,
          inline: true,
        }
      );

      await message.edit({
        embeds: [message.embeds[0], embed, message.embeds[2]],
      });
    }, 30_000);
  },
});
