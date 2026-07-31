const express = require("express");

const Blog = require("../models/Blog");

const router = express.Router();

router.post("/create", async (req, res) => {

  const blog = new Blog(req.body);

  await blog.save();

  res.send(blog);
});

router.get("/", async (req, res) => {

  const blogs = await Blog.find();

  res.send(blogs);
});

router.delete("/:id", async (req, res) => {

  await Blog.findByIdAndDelete(req.params.id);

  res.send("Blog Deleted");
});

module.exports = router;