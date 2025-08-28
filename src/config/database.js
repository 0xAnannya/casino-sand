const mongoose = require("mongoose");

const clusterURI =
  "mongodb+srv://0xanannya:K7bBeVjAmmfpL0Xg@cluster0.kqqjlhf.mongodb.net/CasinoSand";

const connectDB = async () => {
  await mongoose.connect(clusterURI);
};
module.exports = connectDB;
