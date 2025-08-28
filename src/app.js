const express = require("express");
const connectDB = require("./config/database");

const app = express();

app.use(express.json()); // to parse JSON bodies

const authRouter = require("./routes/auth");

app.use("/", authRouter);

connectDB()
  .then(() => {
    console.log("connected to db");

    app.listen(7777, () => {
      console.log("listening to 7777");
    });
  })
  .catch((err) => {
    console.error("err connecting to MongoDB:", err);
  });
