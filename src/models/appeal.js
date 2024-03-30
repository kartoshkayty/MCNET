const { Schema, model } = require("mongoose");

const appealSchema = new Schema({
  channelId: {
    type: String,
    required: true,
  },
  creatorId: {
    type: String,
    required: true,
  },
  takerId: {
    type: String,
    required: false,
  },
  notifyId: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: "pending",
  },
});

module.exports = model("appeal", appealSchema);
