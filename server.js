import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import express from "express";
import cors from "cors";
import { Note } from "./models/note.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Get all technologies (unique list)
app.get("/technologies", async (req, res) => {
  const technologies = await Note.distinct("technology");
  res.json(technologies);
});

// ✅ Get topics by technology
app.get("/topics/:tech", async (req, res) => {
  const { tech } = req.params;
  const topics = await Note.find({ technology: tech }).select("topic title -_id");
  res.json(topics);
});

// ✅ Get single note (details)
app.get("/note/:tech/:topic", async (req, res) => {
  const { tech, topic } = req.params;
  const note = await Note.findOne({ technology: tech, topic });
  res.json(note);
});
// ✅ Get all topics of a technology (unique list)
app.get("/all-topics/:tech", async (req, res) => {
  try {
    const { tech } = req.params;
    const topics = await Note.find({ technology: tech }).distinct("topic"); // unique topics
    res.json({ technology: tech, topics });
  } catch (error) {
    res.status(500).json({ message: "Error fetching topics", error });
  }
});


// ✅ Add new note (with multiple code examples)
app.post("/add", async (req, res) => {
  const { technology, topic, title, description, codeExamples } = req.body;

  const newNote = new Note({
    technology,
    topic,
    title,
    description,
    codeExamples // should be array of { language, snippet }
  });

  await newNote.save();
  res.json(newNote);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
