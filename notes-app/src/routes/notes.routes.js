const express = require("express");
const router = express.Router();

const {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
  searchNote,
  createBulkNotes,
} = require("../controller/notes.controller");

const validate = require("../middleware/validate");
const {
  createNotesSchema,
  updateNoteSchema,
  searchNoteSchema,
  createBulkNoteSchema,
} = require("../validators/note.validator");

router.post("/", validate(createNotesSchema), createNote);

router.post("/bulk", validate(createBulkNoteSchema), createBulkNotes);

router.get("/", getAllNotes);

router.get("/search", validate(searchNoteSchema, "query"), searchNote);

router.get("/:id", getNoteById);

router.put("/:id", validate(updateNoteSchema), updateNote);

router.delete("/:id", deleteNote);

module.exports = router;
