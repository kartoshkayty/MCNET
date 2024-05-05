const { Events, GuildMember } = require("discord.js");

const Event = require("../../classes/base/Event");
const user = require("../../models/user");

const { guestRole, memberRole } = require("../../configs/roles.json");

module.exports = new Event({
  name: Events.GuildMemberAdd,
  once: false,

  /**
   *
   * @param {GuildMember} member
   */
  execute: async (member) => {
    if (!member) return;

    const { id, roles } = member;

    const userdb = await user.findOne({ userId: id });

    if (userdb && userdb.status === "verified") {
      await roles.add(memberRole);

      return;
    }

    await roles.add(guestRole);
  },
});
