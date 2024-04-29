const { Client: client, GatewayIntentBits, Collection } = require("discord.js");
const { format } = require("date-fns");

const {
  database: { dbname, user, pass, host, port },
  web: {
    oauth: { clientId, clientSecret, redirectUri },
    webPort,
  },
} = require("../configs/config.json");

const Command = require("./Command");
const Web = require("./Web");
const Event = require("./Event");

const fs = require("node:fs");
const path = require("node:path");

const cliColor = require("cli-color");

const mongoose = require("mongoose");

const DiscordOAuth = require("discord-oauth2");

class Client extends client {
  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.GuildMessageReactions,
      ],
    });

    this.oauth = new DiscordOAuth({
      clientId,
      clientSecret,
      redirectUri,
    });

    this.web = new Web({ client: this, port: webPort });

    /**
     * @type {Collection<string, Command>}
     */
    this.commands = new Collection();

    /**
     * @type {Collection<string, Event[]>}
     */
    this.events = new Collection();

    this.col = cliColor;

    process.on("uncaughtException", (err) => {
      console.log(
        `${this.col.red("[ОШИБКА]")} Произошла непредвиденная ошибка!\n${
          err.stack
        }`
      );

      const date = format(new Date(), "dd.MM.yyyy-hh-mm-ss");

      const logsPath = path.join(__dirname, "..", "logs", `${date}.log`);

      fs.writeFileSync(logsPath, err.stack);

      process.exit(0);
    });
  }

  /**
   * @public
   * @param {string} token
   */
  async run(token) {
    this.loadCommands();
    this.loadEvents();

    this.dbConnect();

    this.web.start();

    this.login(token);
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

  /**
   * @private
   */
  dbConnect() {
    mongoose.connect(`mongodb://${user}:${pass}@${host}:${port}/${dbname}`);

    mongoose.connection.on("connected", () => {
      console.log(`${this.col.green("[УСПЕШНО]")} База данных подключена!`);
    });
  }

  /**
   *
   *
   * loaders
   *
   *
   */

  /**
   * @private
   */
  loadCommands() {
    const commandPath = path.join(__dirname, "..", "commands");
    const commandFolders = this.getAllFiles(commandPath, true);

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
            "[ИНФО]"
          )} Успешно загружена команда ${this.col.green(command.cmd.name)}!`
        );
      }
    }
  }

  /**
   * @private
   */
  loadEvents() {
    const eventPath = path.join(__dirname, "..", "events");
    const eventFolders = this.getAllFiles(eventPath, true);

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
        this.on(eventName, async (...args) => {
          for (const onEvent of onEvents) {
            await onEvent.execute(...args);
          }
        });

        console.log(
          `${this.col.cyan("[ИНФО]")} Успешно загружены ${this.col.green(
            "on"
          )} ивенты ${this.col.green(eventName)}!`
        );
      }

      if (onceEvents.length !== 0) {
        this.once(eventName, async (...args) => {
          for (const onceEvent of onceEvents) {
            await onceEvent.execute(...args);
          }
        });

        console.log(
          `${this.col.cyan("[ИНФО]")} Успешно загружены ${this.col.green(
            "once"
          )} ивенты ${this.col.green(eventName)}!`
        );
      }
    }
  }
}

module.exports = Client;
