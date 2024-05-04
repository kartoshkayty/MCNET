const { Collection } = require("discord.js");

const Event = require("../base/Event");
const Client = require("../Client");
const Utils = require("./Utils");

const path = require("node:path");
const fs = require("node:fs");

class EventLoader {
  /**
   *
   * @param {Client} client
   */
  constructor(client) {
    /**
     * @type {Collection<string, Event[]>}
     */
    this.events = new Collection();

    this.client = client;
    this.col = client.col;
    this.utils = client.utils;
  }

  load() {
    const eventPath = path.join(__dirname, "..", "..", "events");
    const eventFolders = this.utils.getAllFiles(eventPath, true);

    for (const folderPath of eventFolders) {
      const folderFiles = fs
        .readdirSync(folderPath)
        .filter((f) => f.endsWith(".js"));

      for (const file of folderFiles) {
        const filePath = path.join(folderPath, file);

        /**
         * @type {Event}
         */
        const event = require(filePath);

        if (!event.name) {
          console.log(
            `${this.col.red(
              "[ОШИБКА]"
            )} Не удалось загрузить ивент ${this.col.green(file)}!`
          );

          continue;
        }

        /**
         * @type {Event[]}
         */
        const eventsArr = this.events.get(event.name);

        if (!eventsArr) {
          this.events.set(event.name, [event]);

          continue;
        }

        eventsArr.push(event);
      }
    }

    if (this.events.size === 0) return;

    for (const event of this.events) {
      const [eventName, eventsArr] = event;

      const onceEvents = eventsArr.filter((event) => event.once);
      const onEvents = eventsArr.filter((event) => !event.once);

      if (onEvents.length !== 0) {
        this.client.on(eventName, async (...args) => {
          for (const onEvent of onEvents) {
            await onEvent.execute(...args);
          }
        });

        console.log(
          `${this.col.yellow(
            "[ИВЕНТЫ]"
          )} Успешно загружены ${this.col.green(
            "on"
          )} ивенты ${this.col.green(eventName)}!`
        );
      }

      if (onceEvents.length !== 0) {
        this.client.once(eventName, async (...args) => {
          for (const onceEvent of onceEvents) {
            await onceEvent.execute(...args);
          }
        });

        console.log(
          `${this.col.yellow(
            "[ИВЕНТЫ]"
          )} Успешно загружены ${this.col.green(
            "once"
          )} ивенты ${this.col.green(eventName)}!`
        );
      }
    }
  }
}

module.exports = EventLoader;