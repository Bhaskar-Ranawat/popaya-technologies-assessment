const Note = require("../model/Notes");

const createNote = async (req, res, next) => {
  try {
    const { title, content } = req.validatedData;

    const note = await Note.create({
      title,
      content,
    });

    res.status(201).json({
      success: true,
      message: "Note created Successfully",
      data: note,
    });
  } catch (error) {
    next(error);
  }
};

const createBulkNotes = async (req, res, next) => {
  try {
    const { notes } = req.validatedData;

    const formattedNotes = notes.map((note) => ({
      title: note.title,
      content: note.content || "",
    }));
    const createdNotes = await Note.insertMany(formattedNotes);
    return res.status(201).json({
      success: true,
      message: "Bulk Notes insertion successful",
      count: createdNotes.length,
      data: createdNotes,
    });
  } catch (error) {
    next(error);
  }
};

const getAllNotes = async (req, res, next) => {
  try {
    const notes = await Note.find().sort({ updatedAt: -1 });
    return res.status(200).json({
      success: true,
      count: notes.length,
      data: notes,
    });
  } catch (error) {
    next(error);
  }
};

const getNoteById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const note = await Note.findById(id);
    if (!note) {
      const error = new Error("Note not found");
      error.statusCode = 404;
      return next(error);
    }
    return res.status(200).json({
      success: true,
      message: "Note found",
      data: note,
    });
  } catch (error) {
    next(error);
  }
};

const updateNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content } = req.validatedData;

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        content: content?.trim() || "",
      },
      {
        // deprecated
        new: true,
        runValidators: true,
      },
    );
    if (!updatedNote) {
      const error = new Error("Note not found");
      error.statusCode = 404;
      return next(error);
    }
    return res.status(201).json({
      success: true,
      message: "Note updated successfully",
      data: updatedNote,
    });
  } catch (error) {
    next(error);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      const error = new Error("Note not found");
      error.statusCode = 404;
      return next(error);
    }
    return res.status(201).json({
      success: true,
      message: "Note deleted successfully",
      data: deletedNote,
    });
  } catch (error) {
    next(error);
  }
};
const searchNote = async (req, res, next) => {
  try {
    console.log(req.validatedData);
    const { query, page, limit } = req.validatedData;
    const skip = (page - 1) * limit;
    const notes = await Note.find({
      $or: [
        {
          title: {
            $regex: query,
            $options: "i",
          },
        },
        {
          content: {
            $regex: query,
            $options: "i",
          },
        },
      ],
    })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit);
    return res.status(200).json({
      success: true,
      count: notes.length,
      page,
      limit,
      data: notes,
    });
  } catch (error) {
    console.log(`Error is: ${error}`);
    next(error);
  }
};

module.exports = {
  createNote,
  createBulkNotes,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
  searchNote,
};
