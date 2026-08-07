require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
};