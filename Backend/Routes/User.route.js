const express = require("express")
const route = express.Router()
const User = require("../Model/User.model")

const { Default, login } = require("../Controller/User.Controller")

route.get("/", Default)

route.post("/login", login)

route.get("/all", async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});


module.exports = route