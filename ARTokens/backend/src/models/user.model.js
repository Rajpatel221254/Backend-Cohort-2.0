const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
    require: [true, "Email is required"],
  },
  password: {
    type: String,
    require: [true, "Password is required"],
  },
  refreshToken: {
    type: String
  }
});

const userModel = mongoose.model("user",userSchema)

module.exports = userModel