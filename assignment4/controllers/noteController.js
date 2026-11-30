const mongoose = require("mongoose");
const Note = require("../models/Note");
const appEvents = require("../events/appEvents");

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user.id,
    });

    appEvents.emit("note:created", {
      noteId: note._id.toString(),
      title: note.title,
      owner: req.user.username,
    });

    return res.status(201).json(note);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to create note", error: error.message });
  }
};

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ owner: req.user.id }).sort({
      createdAt: 1,
    });
    return res.status(200).json(notes);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch notes", error: error.message });
  }
};

const getAllNotesAdmin = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    return res.status(200).json(notes);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch all notes", error: error.message });
  }
};

const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (
      note.owner.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Access denied: you do not own this note" });
    }

    return res.status(200).json(note);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch note", error: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (
      note.owner.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Access denied: you cannot update this note" });
    }

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    await note.save();

    appEvents.emit("note:updated", {
      noteId: note._id.toString(),
      title: note.title,
      updatedBy: req.user.username,
    });

    return res.status(200).json(note);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to update note", error: error.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid note ID" });
    }

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (
      note.owner.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ message: "Access denied: you cannot delete this note" });
    }

    await note.deleteOne();

    appEvents.emit("note:deleted", {
      noteId: id,
      deletedBy: req.user.username,
    });

    return res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to delete note", error: error.message });
  }
};

module.exports = {
  createNote,
  getNotes,
  getAllNotesAdmin,
  getNoteById,
  updateNote,
  deleteNote,
};
