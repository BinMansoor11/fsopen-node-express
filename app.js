const express = require("express");
const mongoose = require("mongoose");
const notesRouter = require("./controllers/notes");
const usersRouter = require("./controllers/users");
const middleware = require("./utils/middleware");
const logger = require("./utils/logger");
const config = require("./utils/config");

// const cors = require("cors");
// app.use(cors()); tells browser that other origins are allowed to read the server's response.
// without it, the frontend on different port gets the request through, but the browser blocks the JS from reading the reply
// curl, postman works because CORS is browser rule only

const app = express();

logger.info("connecting to", config.MONGODB_URI);

mongoose
  .connect(config.MONGODB_URI)
  .then(() => logger.info("DATABASE CONNECTED"))
  .catch((error) => logger.error("error connecting to mongoDB: ", error));

app.use(express.static("dist")); // our fronted build, delivered through express

app.use(express.json()); // helps to access data easily
// it takes raw data from request, that are saved in request object, parses it into JSON and assign it to the request object as property "body"

app.use(middleware.requestLogger);

app.use("/api/notes", notesRouter);
app.use("/api/users", usersRouter);

app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

module.exports = app;
