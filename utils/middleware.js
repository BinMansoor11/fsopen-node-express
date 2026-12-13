const logger = require("./logger");
const morgan = require("morgan");

// ============= Middleware ===============
// Middlewares are functions that can be used for request and response objects.
// We can use several middlewares at a same time.
// they execute in order they are defined.
// they have three parameters: request, response and next

const unknownEndpoint = (_request, response, next) => {
  response.status(404).send({ error: "unknown endpoint" });
  next(); // it yeilds control to next middleware, if it is not called middleware will be stuck
};

const errorHandler = (error, _request, response, next) => {
  logger.error(error.message);

  if (error.name === "CastError") {
    return response.status(400).send({ error: "malformed id" });
  } else if (error.name === "ValidationError") {
    return response.status(400).json({ error: error.message });
  } else if (
    error.name === "MongoServerError" &&
    error.message.includes("E11000 duplicate key error")
  ) {
    return response
      .status(400)
      .json({ error: "expected `username` to be unique" });
  }

  next(error);
};

const requestLogger = morgan(function (tokens, req, res) {
  return [
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens.res(req, res, "content-length"),
    "-",
    tokens["response-time"](req, res),
    "ms",
    JSON.stringify(req.body, 2, null),
  ].join(" ");
});

// ========================================

module.exports = {
  errorHandler,
  requestLogger,
  unknownEndpoint,
};
