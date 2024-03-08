const { Events, ChatInputCommandInteraction } = require("discord.js");

const Event = require("../../classes/Event");
const Client = require("../../classes/Client");

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,
  /**
   * @typedef {{ client: Client }} interactionOptions
   * @param {interactionOptions & ChatInputCommandInteraction} interaction
   */
  execute: async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    const { commandName, client } = interaction;

    const command = client.commands.get(commandName);

    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (error) {
      console.log(
        `${client.col.red(
          "[ОШИБКА]"
        )} Не удалось обработать команду ${client.col.green(
          commandName
        )}!\n${error}`
      );
    }
  },
});
