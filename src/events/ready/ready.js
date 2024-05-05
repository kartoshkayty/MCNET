const { Events } = require("discord.js");

const Event = require("../../classes/base/Event");
const Client = require("../../classes/Client");

module.exports = new Event({
  name: Events.ClientReady,
  once: true,

  /**
   *
   * @param {Client} ready
   */
  execute: async (ready) => {
    console.log(
      `${ready.col.green("[УСПЕШНО]")} Запущен бот ${ready.col.green(
        ready.user.tag
      )}!`
    );
  },
});
