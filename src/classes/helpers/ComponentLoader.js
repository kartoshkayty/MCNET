const { Collection } = require("discord.js");

const path = require("node:path");
const fs = require("node:fs");

const Client = require("../Client");
const Component = require("../base/Component");

class ComponentLoader {
  /**
   *
   * @param {Client} client
   */
  constructor(client) {
    this.col = client.col;
    this.utils = client.utils;

    /**
     * @type {Collection<string, Component>}
     */
    this.components = new Collection();
  }

  load() {
    const componentPath = path.join(__dirname, "..", "..", "components");
    const componentFolders = this.utils.getAllFiles(componentPath, true);

    for (const folder of componentFolders) {
      const folderFiles = fs
        .readdirSync(folder)
        .filter((file) => file.endsWith(".js"));

      for (const file of folderFiles) {
        const filePath = path.join(folder, file);

        /**
         * @type {Component}
         */
        const component = require(filePath);

        if (!component.customId) {
          console.log(
            `${this.col.red(
              "[ОШИБКА]"
            )} Не удалось загрузить компонент ${this.col.green(
              component.customId
            )}!`
          );

          continue;
        }

        this.components.set(component.customId, component);

        console.log(
          `${this.col.blue("[КОМПОНЕНТЫ]")} Компонент ${this.col.green(
            component.customId
          )} успешно загружен!`
        );
      }
    }
  }
}

module.exports = ComponentLoader;
