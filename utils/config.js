require("dotenv").config(); // necessary for node project, otherwise env doesn't loads

const MONGODB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT;

module.exports = { MONGODB_URI, PORT };
