const path = require("node:path");
const fs = require("node:fs");

const mongoose = require("mongoose");

const {
  database: { dbname, user, pass, host, port },
} = require("../../configs/config.json");

const Client = require("../Client");

class Utils {
  /**
   *
   * @param {Client} client
   */
  constructor(client) {
    this.client = client;
  }

  /**
   * @public
   * @param {string} directory
   * @param {boolean} onlyFolders
   * @returns {string[]}
   */
  getAllFiles(directory, onlyFolders = false) {
    const files = [];
    const filesInDirectory = fs.readdirSync(directory, { withFileTypes: true });

    for (const file of filesInDirectory) {
      const filePath = path.join(directory, file.name);

      if (onlyFolders) {
        if (!file.isDirectory()) continue;

        files.push(filePath);

        continue;
      }

      if (!file.isFile()) continue;

      files.push(filePath);
    }

    return files;
  }

  dbConnect() {
    mongoose.connect(`mongodb://${user}:${pass}@${host}:${port}/${dbname}`);

    mongoose.connection.on("connected", () => {
      console.log(`${this.client.col.green("[УСПЕШНО]")} База данных подключена!`);
    });
  }
}

module.exports = Utils;
