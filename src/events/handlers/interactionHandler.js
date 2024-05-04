const {
  Events,
  ChatInputCommandInteraction,
  ButtonInteraction,
  ModalSubmitInteraction,
  StringSelectMenuInteraction,
  UserSelectMenuInteraction,
} = require("discord.js");

const Event = require("../../classes/base/Event");
const Client = require("../../classes/Client");

/**
 * @typedef {Object} InteractionClient
 *
 * @property {Client} client
 */

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,

  /**
   * @param {InteractionClient & import("discord.js").Interaction} interaction
   */
  execute: async (interaction) => {
    if (interaction.isChatInputCommand()) {
      const { commandName, client } = interaction;
      const command = client.commandLoader.commands.get(commandName);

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

      return;
    }

    const { client, customId } = interaction;
    const component = client.componentLoader.components.get(customId);

    if (!component) return;

    try {
      await component.execute(interaction);
    } catch (error) {
      console.log(
        `${client.col.red(
          "[ОШИБКА]"
        )} Не удалось обработать компонент ${client.col.green(
          customId
        )}!\n${error}`
      );
    }
  },
});
