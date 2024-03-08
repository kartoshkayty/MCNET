const { Events, GuildMember, TextChannel, EmbedBuilder } = require("discord.js");
const { messages: { info: { messageId, channelId } } } = require("../../configs/config.json");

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
        const message = await channel.messages.fetch(messageId).catch(() => undefined);

        if (!channel || !message) return;
        if (!message.embeds[1]) return;
        
        const embed = new EmbedBuilder(message.embeds[1]);
        embed.setDescription(`\`\`\`fix\n👋 Привет!\`\`\`\n> **Приветствую** ${member} на нашем **Discord сервере**! Для более приятного время провождения ознакомьтесь с информацией в данном каналом.\n\n\`\`\`ansi\n[2;34m[1;34mMinecraft СНГ[0m[2;34m[0m — русскоязычное сообщество для поиска новых знакомств и создателей контента.\`\`\``)

        await message.edit({ embeds: [message.embeds[0], embed, message.embeds[2]] });
    }
})