const { EmbedBuilder } = require("discord.js");

class Alert extends EmbedBuilder {
  constructor() {
    super();
  }

  /**
   * @param {"Error" | "Success"} type
   */
  setType(type) {
    if (type === "Error") {
      this.setColor("#c50a0a");
      this.setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1235835031256305665/Frame_770.png"
      );
      this.setThumbnail(
        "https://media.discordapp.net/attachments/1215307354028113920/1235837355550834749/Frame_767.png"
      );
    }

    if (type === "Success") {
      this.setColor("#3AC50A");
      this.setImage(
        "https://media.discordapp.net/attachments/1215307354028113920/1234436879760490577/Frame_744.png"
      );
      this.setThumbnail(
        "https://media.discordapp.net/attachments/1215307354028113920/1235837355303112724/Frame_771.png"
      );
    }

    return this;
  }
}

module.exports = Alert;
