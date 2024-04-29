const { Schema, model } = require("mongoose");

const infoSchema = new Schema({
    channelId: {
        type: String,
        required: true,
    },
    messageId: {
        type: String,
        required: true,
    }
});

module.exports = model("info", infoSchema);