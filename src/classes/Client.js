const { Client: client, GatewayIntentBits } = require("discord.js");
const { format } = require("date-fns");

const {
  web: {
    oauth: { clientId, clientSecret, redirectUri },
    webPort,
  },
} = require("../configs/config.json");

const Web = require("./helpers/Web");

const fs = require("node:fs");
const path = require("node:path");

const cliColor = require("cli-color");

const DiscordOAuth = require("discord-oauth2");
const CommandLoader = require("./helpers/CommandLoader");
const EventLoader = require("./helpers/EventLoader");
const Utils = require("./helpers/Utils");
const ComponentLoader = require("./helpers/ComponentLoader");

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

    this.col = cliColor;

    this.web = new Web({ client: this, port: webPort });
    this.utils = new Utils(this);

    this.commandLoader = new CommandLoader(this);
    this.eventLoader = new EventLoader(this);
    this.componentLoader = new ComponentLoader(this);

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
  run(token) {
    this.web.start();

    this.commandLoader.load();
    this.componentLoader.load();
    this.eventLoader.load();

    this.utils.dbConnect();

    this.login(token);
  }
}

module.exports = Client;
