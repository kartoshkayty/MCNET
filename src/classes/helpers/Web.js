const authRoute = require("../../web/routes/authRoute");
const notFoundRoute = require("../../web/routes/notFoundRoute");

const Client = require("../Client");

const express = require("express");

const path = require("node:path");

class Web {
  /**
   * @typedef {{port: number, client: Client}} IOptions
   *
   * @param {IOptions} options
   */
  constructor(options) {
    this.port = options.port;
    this.client = options.client;

    this.app = express();
  }

  start() {
    this.app.use(express.json());
    this.app.use((req, res, next) => {
      req.client = this.client;

      next();
    });

    //routes
    this.app.use(authRoute);

    //404
    this.app.use(notFoundRoute);

    this.app.listen(this.port, () => {
      console.log(`${this.client.col.green("[УСПЕШНО]")} Запущена web часть!`);
    });
  }
}

module.exports = Web;
