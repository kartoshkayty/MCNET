const { Events, GuildMember } = require("discord.js");

const { guestRole, memberRole } = require("../../configs/roles.json");

const Event = require("../../classes/Event");
const user = require("../../models/user");

module.exports = new Event({
  name: Events.GuildMemberAdd,
  once: false,

  /**
   *
   * @param {GuildMember} member
   */
  execute: async (member) => {
    if (!member) return;

    const userdb = await user.findOne({ userId: member.id });

    if (userdb && userdb.status === "verified") {
      await member.roles.add(memberRole);

      return;
    }

    await member.roles.add(guestRole);
  },
});
