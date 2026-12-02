const express = require("express");
const app = express();
app.use(express.json());
const port = 5000;

const posts = [
  { id: 1, name: "Hello", content: "I am making a rest api" },
  { id: 2, name: "Hi", content: "I am creating a web application" },
];

const comments = {
  1: [
    { comment: "This is a great start!" },
    { comment: "Keep up the good work!" },
  ],
  2: [],
};

let nextId = 3;

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.json(post);
});

app.post("/posts", (req, res) => {
  const { name, content } = req.body || {};

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  const newPost = { id: nextId++, name, content };
  posts.push(newPost);
  comments[newPost.id] = [];

  res.status(201).json(newPost);
});

app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { name, content } = req.body || {};

  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }

  post.name = name;
  post.content = content;

  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deleted = posts.splice(index, 1);
  delete comments[id];

  res.json({ message: "Deleted", post: deleted[0] });
});

app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.json(comments[id]);
});

app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { comment } = req.body || {};

  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  }

  const newComment = { comment };
  comments[id].push(newComment);

  res.status(201).json(newComment);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
