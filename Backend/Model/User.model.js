const mongoose = require("mongoose")

const Schema = new mongoose.Schema({
    username: { type: String, require: true, unique: true },
    password: { type: String },
    
})

module.exports = mongoose.model("User", Schema)