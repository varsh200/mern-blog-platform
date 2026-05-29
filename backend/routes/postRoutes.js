
const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");



// CREATE POST
router.post("/", authMiddleware, async (req, res) => {

  try {

    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      author: req.user.id
    });

    res.status(201).json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});



// GET ALL POSTS
router.get("/", async (req, res) => {

  try {

    const posts = await Post.find()
      .populate("author", "username email")
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});



// GET SINGLE POST
router.get("/:id", async (req, res) => {

  try {

    const post = await Post.findById(req.params.id)
      .populate("author", "username email");

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json(post);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});



// UPDATE POST
router.put("/:id", authMiddleware, async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    // CHECK OWNER
    if (post.author.toString() !== req.user.id) {

      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    // UPDATE DATA
    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;

    const updatedPost = await post.save();

    res.json(updatedPost);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});



// DELETE POST
router.delete("/:id", authMiddleware, async (req, res) => {

  try {

    const post = await Post.findById(req.params.id);

    if (!post) {

      return res.status(404).json({
        message: "Post not found"
      });
    }

    // CHECK OWNER
    if (post.author.toString() !== req.user.id) {

      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    await post.deleteOne();

    res.json({
      message: "Post deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});



module.exports = router;
