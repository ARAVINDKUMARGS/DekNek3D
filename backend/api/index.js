const app = require("../src/app");
const connectDB = require("../src/config/db");

let hasConnected = false;

module.exports = async (req, res) => {
  if (!hasConnected) {
    await connectDB();
    hasConnected = true;
  }

  return app(req, res);
};
