import mongoose from "mongoose";

const codeExampleSchema = new mongoose.Schema({
  language: { type: String, default: "javascript" }, // optional field for syntax highlighting
  snippet: { type: String, required: true },         // actual code block
});

const noteSchema = new mongoose.Schema({
  technology: { type: String, required: true },   // JavaScript, React, Node, etc.
  topic: { type: String, required: true },        // e.g. useState, map(), middleware
  title: { type: String, required: true },        // e.g. "Array.map() Method"
  description: { type: String, required: true },  // explanation text
  codeExamples: [codeExampleSchema],              // array of code snippets
}, { timestamps: true }); // createdAt & updatedAt auto milenge

export const Note = mongoose.model("Note", noteSchema);
