import {
  listAllPosts,
  listPostsByAuthor,
  listPostsByTag,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from "../services/posts.js";

export function postsRoutes(app) {
  app.get("/api/v1/posts", async (req, res) => {
    try {
      const { sortBy, sortOrder, author, tag } = req.query;
      const options = { sortBy, sortOrder };

      if (author && tag) {
        return res
          .status(400)
          .json({ error: "query by either author or tag, not both" });
      } else if (author) {
        return res.json(await listPostsByAuthor(author, options));
      } else if (tag) {
        return res.json(await listPostsByTag(tag, options));
      } else {
        return res.json(await listAllPosts(options));
      }
    } catch (err) {
      console.error("error listing posts", err);
      return res.status(500).end();
    }
  });

  app.get("/api/v1/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const post = await getPostById(id);

      if (post === null) {
        return res.status(404).end();
      }

      return res.json(post);
    } catch (err) {
      console.error("error getting post", err);
      return res.status(500).end();
    }
  });

  app.post("/api/v1/posts", async (req, res) => {
    try {
      const post = await createPost(req.body);
      return res.status(201).json(post);
    } catch (err) {
      console.error("error creating post", err);
      return res.status(500).end();
    }
  });

  app.put("/api/v1/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedPost = await updatePost(id, req.body);

      if (!updatedPost) {
        return res.status(404).end();
      }

      return res.json(updatedPost);
    } catch (err) {
      console.error("error updating post", err);
      return res.status(500).end();
    }
  });

  app.delete("/api/v1/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { deletedCount } = await deletePost(id);

      if (deletedCount === 0) {
        return res.sendStatus(404);
      }

      return res.status(204).end();
    } catch (err) {
      console.error("error deleting post", err);
      return res.status(500).end();
    }
  });
}
