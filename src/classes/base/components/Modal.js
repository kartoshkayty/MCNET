const { ModalSubmitInteraction } = require("discord.js");

const Component = require("../Component");

/**
 * @typedef {Object} InteractionOptions
 *
 * @property {Client} client
 */

/**
 *
 * @param {InteractionOptions & ModalSubmitInteraction} interaction
 */
const modalExecute = async (interaction) => {};

class Modal extends Component {
  /**
   * @typedef {Object} ModalOptions
   *
   * @property {string} customId
   * @property {modalExecute} execute
   */

  /**
   *
   * @param {ModalOptions} options
   */
  constructor(options) {
    super({
      customId: options.customId,
      execute: options.execute,
    });
  }
}

module.exports = Modal;
