const { Events, REST, Routes } = require("discord.js");

const {
  token,
  slashCommands: { clientId, guildId },
} = require("../../configs/config.json");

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
    const rest = new REST({ version: "10" }).setToken(token);

    const commands = ready.commandLoader.commands.map((command) => command.cmd.toJSON());

    try {
      const data = await rest.put(
        Routes.applicationGuildCommands(clientId, guildId),
        {
          body: commands,
        }
      );

      console.log(
        `${ready.col.green("[УСПЕШНО]")} Зарегистрировано ${ready.col.green(
          data.length
        )} слеш-команд!`
      );
    } catch (error) {
      console.log(
        `${ready.col.red("[ОШИБКА]")} Не удалось зарегистрировать слеш-команды!\n${error}`
      );
    }
  },
});
