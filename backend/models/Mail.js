const mongoose = require("mongoose");

const MailSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  repeats: { type: Number, default: 0 }
});

module.exports = mongoose.model("Mail", MailSchema);