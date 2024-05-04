const { ChatInputCommandInteraction, SlashCommandBuilder } = require("discord.js");

const Client = require("../Client");

/**
 * @typedef {{ client: Client }} executeOptions
 * @param {executeOptions & ChatInputCommandInteraction} interaction 
 */
const commandExecute = async (interaction) => {}

class Command {
    /**
     * @typedef {{ cmd: SlashCommandBuilder, execute: commandExecute }} commandOptions
     * @param {commandOptions} options 
     */
    constructor(options) {
        this.cmd = options.cmd;
        this.execute = options.execute;        
    }
}

module.exports = Command;