const Joi = require("joi");

const createNotesSchema = Joi.object({
  title: Joi.string().trim().min(1).max(100).required(),
  content: Joi.string().trim().min(1).required(),
});

const createBulkNoteSchema = Joi.object({
  notes: Joi.array()
    .items(
      Joi.object({
        title: Joi.string().trim().min(1).max(100).required(),
        content: Joi.string().allow("").min(1).required(),
      }),
    )
    .min(1)
    .required(),
});

const updateNoteSchema = Joi.object({
  title: Joi.string().trim().min(1).max(100).required(),
  content: Joi.string().trim().min(1).required(),
});

const getNoteByIdSchema = Joi.object({
  id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .message("Invalid note id")
    .required(),
});

const deleteNoteSchema = Joi.object({
  id: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .message("Invalid note id")
    .required(),
});

const getAllNotesSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).default(10),
  sort: Joi.string().valid("asc", "desc").default("desc"),
});

const searchNoteSchema = Joi.object({
  query: Joi.string().trim().min(1).required().messages({
    "string.empty": "Search query is requried",
    "any.required": "Search query is required",
  }),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).default(10),
});

module.exports = {
  createNotesSchema,
  createBulkNoteSchema,
  updateNoteSchema,
  getNoteByIdSchema,
  deleteNoteSchema,
  getAllNotesSchema,
  searchNoteSchema,
};
