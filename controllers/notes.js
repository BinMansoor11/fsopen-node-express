const notesRouter = require("express").Router();
const Note = require("../models/note");

notesRouter.get("/", (_request, response) => {
  Note.find().then((notes) => response.json(notes));
});

notesRouter.get("/:id", (request, response, next) => {
  const id = request.params.id;
  Note.findById(id)
    .then((note) => {
      if (note) {
        response.json(note);
      } else {
        response.statusMessage = "This note does not exist";
        response.status(404).end();
      }
    })
    .catch((error) => next(error));
});

notesRouter.delete("/:id", (request, response) => {
  const id = request.params.id;

  Note.findByIdAndDelete(id)
    .then(() => response.status(204).end())
    .catch((error) => next(error));
});

notesRouter.post("/", (request, response, next) => {
  const body = request.body;

  if (!body.content) {
    return response.status(400).json({ error: "content missing" });
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
  });

  note
    .save({})
    .then((savedNote) => {
      response.json(savedNote);
    })
    .catch((error) => next(error));
});

notesRouter.put("/:id", (request, response, next) => {
  const { content, important } = request.body;

  Note.findById(request.params.id)
    .then((note) => {
      if (!note) {
        return response.status(404).end();
      }

      note.content = content;
      note.important = important;

      return note.save().then((updatedNote) => response.json(updatedNote));
    })
    .catch((error) => next(error));
});

notesRouter.get("/", (_request, response) => {
  Note.find().then((result) => {
    response.send(
      `<div>
        <p>We have ${result.length > 0 ? result.length : 0} available</p>
        <p>${Date()}</p>
    </div>`,
    );
  });
});

module.exports = notesRouter;
