const { Events } = require("discord.js");

/**
 * 
 * @param  {...any} args
 */
const eventExecute = async (...args) => {}

class Event {
    /**
     * @typedef {{ name: Events, once: boolean, execute: eventExecute }} eventOptions
     * @param {eventOptions} options 
     */
    constructor(options) {
        this.name = options.name
        this.once = options.once
        this.execute = options.execute
    }
}

module.exports = Event;