const { v2: cloudinary } = require("cloudinary");

cloudinary.config({
  cloud_name: "drycl4voz",
  api_key: "REMOVEDxxxxxxxx",
  api_secret: "REMOVEDxxxxxxxxxxxxxxxxxxxx",
});

module.exports = cloudinary;
