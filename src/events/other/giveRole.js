const { Events, GuildMember } = require("discord.js");

const { memberRole } = require("../../configs/roles.json");

const Event = require("../../classes/Event");

module.exports = new Event({
    name: Events.GuildMemberAdd,
    once: false,

    /**
     * 
     * @param {GuildMember} member 
     */
    execute: async (member) => {
        if (!member) return;

        await member.roles.add(memberRole);
    }
})