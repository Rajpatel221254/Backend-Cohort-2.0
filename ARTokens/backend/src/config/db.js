const mongoose = require("mongoose");

async function connectToDB() {
  await mongoose.connect(
    "mongodb+srv://rajpatel221254_db_user:k0trYDmjnRYrMRtC@cluster0.dqa5cv9.mongodb.net/",
  );

  console.log("Database connected");
}

module.exports = connectToDB