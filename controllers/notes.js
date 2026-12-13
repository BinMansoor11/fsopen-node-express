const notesRouter = require("express").Router();
const Note = require("../models/note");
const User = require("../models/user");

notesRouter.get("/", async (_request, response) => {
  const notes = await Note.find().populate("user", { username: 1, name: 1 });
  response.json(notes);
});

notesRouter.get("/:id", async (request, response) => {
  const id = request.params.id;

  const note = await Note.findById(id);
  if (note) {
    response.json(note);
  } else {
    response.statusMessage = "This note does not exist";
    response.status(404).end();
  }
});

notesRouter.delete("/:id", async (request, response) => {
  const id = request.params.id;

  await Note.findByIdAndDelete(id);
  response.status(204).end();
});

notesRouter.post("/", async (request, response) => {
  const body = request.body;

  const user = await User.findById(body.userId);

  if (!user) {
    return response.status(404).json({ error: "userId missing or not valid" });
  }

  if (!body.content) {
    return response.status(400).json({ error: "content missing" });
  }

  const note = new Note({
    content: body.content,
    important: body.important || false,
    user: user._id,
  });

  const savedNote = await note.save();

  user.notes = user.notes.concat(savedNote._id);
  await user.save();

  response.status(201).json(savedNote);
});

notesRouter.put("/:id", async (request, response) => {
  const { content, important } = request.body;

  const note = await Note.findById(request.params.id);

  if (!note) {
    return response.status(404).end();
  }

  note.content = content;
  note.important = important;

  return note.save().then((updatedNote) => response.json(updatedNote));
});

notesRouter.get("/", async (_request, response) => {
  const result = await Note.find();
  response.send(
    `<div>
        <p>We have ${result.length > 0 ? result.length : 0} available</p>
        <p>${Date()}</p>
    </div>`,
  );
});

module.exports = notesRouter;
