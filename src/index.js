const { token } = require("./configs/config.json");

const Client = require("./classes/Client");

const c = new Client();

c.run(token);