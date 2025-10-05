const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://host.docker.internal:27017/blog";
const PORT = Number(process.env.PORT) || 5000;

app.use(cors({ origin: true }));
app.use(express.json());

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  createdAt: { type: Date, default: Date.now },
});

const Post = mongoose.model("Post", postSchema);

app.get("/", (req, res) => {
  res.json({ message: "Backend server is running!" });
});

app.get("/api/v1/health", (req, res) => {
  res.json({ ok: true, port: PORT });
});

app.get("/api/v1/posts", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/v1/posts", async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
