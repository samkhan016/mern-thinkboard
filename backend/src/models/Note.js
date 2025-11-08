import mongoose from "mongoose";

// 1. Create Note Schema
// 2. Create Note Model based on the Schema

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt fields
  }
);

const Note = mongoose.model("Note", noteSchema);

export default Note;
