/**
 *
 * @param {import("discord.js").Interaction} interaction
 */
const componentExecute = async (interaction) => {};

class Component {
  /**
   * @typedef {Object} ComponentOptions
   *
   * @property {string} customId
   * @property {componentExecute} execute
   *
   */

  /**
   * @param {ComponentOptions} options
   */
  constructor(options) {
    this.customId = options.customId;
    this.execute = options.execute;
  }
}

module.exports = Component;
