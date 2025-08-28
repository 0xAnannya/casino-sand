const express = require("express");
const authRouter = express.Router();

const User = require("../models/user");
const { validateWaitListData } = require("../utils/validators");

authRouter.post("/waitList", async (req, res) => {
  try {
    validateWaitListData(req);
    const { emailId } = req.body;

    const user = new User({
      emailId: emailId,
    });
    await user.save();

    res.json({ message: "User joined waitList Suceesfully" }).status(200);
  } catch (err) {
    res.json({ message: err.message }).status(409);
  }
});

module.exports = authRouter;
