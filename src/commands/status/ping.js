const { SlashCommandBuilder } = require("discord.js");

const Command = require("../../classes/Command");

module.exports = new Command({
    cmd: new SlashCommandBuilder().setName("ping").setDescription("Узнать статус бота"),
    execute: async (interaction) => {
        await interaction.reply({ content: "Понг!", ephemeral: true });
    }
});