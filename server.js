const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let posts = [
  { id: 1, user: "Jabarani", text: "First post on my Node + Express social app!", likes: 0 }
];

app.get("/api/posts", (req, res) => {
  res.json(posts);
});

app.post("/api/posts", (req, res) => {
  const { user, text } = req.body || {};
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Post text is required" });
  }
  const newPost = {
    id: Date.now(),
    user: (user && user.trim()) || "Guest",
    text: text.trim(),
    likes: 0
  };
  posts.unshift(newPost);
  res.status(201).json(newPost);
});

app.post("/api/posts/:id/like", (req, res) => {
  const post = posts.find((p) => String(p.id) === String(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  post.likes += 1;
  res.json(post);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Social app running on ${PORT}`));
