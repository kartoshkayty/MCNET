const { ButtonInteraction } = require("discord.js");

const Component = require("../Component");
const Client = require("../../Client");

/**
 * @typedef {Object} InteractionOptions
 *
 * @property {Client} client
 */

/**
 *
 * @param {InteractionOptions & ButtonInteraction} interaction
 */
const buttonExecute = async (interaction) => {};

class Button extends Component {
  /**
   * @typedef {Object} ButtonOptions
   *
   * @property {string} customId
   * @property {buttonExecute} execute
   */

  /**
   *
   * @param {ButtonOptions} options
   */
  constructor(options) {
    super({
      customId: options.customId,
      execute: options.execute,
    });
  }
}

module.exports = Button;
