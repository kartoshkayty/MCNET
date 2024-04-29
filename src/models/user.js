const { Schema, model } = require("mongoose");

const userSchema = new Schema({
    userId: {
        type: String,
        required: true,
    },
    state: {
        type: String,
        required: true,
    },
    ip: {
        type: String,
        required: false,
    },
    status: {
        type: String,
        default: "pending"
    }
});

module.exports = model("user", userSchema);