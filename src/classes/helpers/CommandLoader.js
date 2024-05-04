const { Collection } = require("discord.js");

const Client = require("../Client");
const Utils = require("./Utils");
const Command = require("../base/Command");

const path = require("node:path");
const fs = require("node:fs");

class CommandLoader {
  /**
   *
   * @param {Client} client
   */
  constructor(client) {
    /**
     * @type {Collection<string, Command>}
     */
    this.commands = new Collection();

    this.utils = client.utils;
    this.col = client.col;
  }

  load() {
    const commandPath = path.join(__dirname, "..", "..", "commands");
    const commandFolders = this.utils.getAllFiles(commandPath, true);

    for (const folderPath of commandFolders) {
      const folderFiles = fs
        .readdirSync(folderPath)
        .filter((f) => f.endsWith(".js"));

      for (const file of folderFiles) {
        const filePath = path.join(folderPath, file);

        /**
         * @type {Command}
         */
        const command = require(filePath);

        if (!command.cmd) {
          console.log(
            `${this.col.red(
              "[ОШИБКА]"
            )} Не удалось загрузить команду ${this.col.green(file)}!`
          );

          continue;
        }

        this.commands.set(command.cmd.name, command);

        console.log(
          `${this.col.cyan(
            "[КОМАНДЫ]"
          )} Успешно загружена команда ${this.col.green(command.cmd.name)}!`
        );
      }
    }
  }
}

module.exports = CommandLoader;
