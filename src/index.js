const { token } = require("./configs/config.json");

const Client = require("./classes/Client");

const client = new Client();

client.run(token);