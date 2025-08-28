const validator = require("validator");

const validateWaitListData = (req) => {
  const { emailId } = req.body;

  if (!validator.isEmail(emailId)) {
    throw new Error("Invalid email address");
  }
};

module.exports = {
  validateWaitListData,
};
