import mongoose from "mongoose";

// Post Schema
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  tags: [
    {
      type: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Create Post model
const Post = mongoose.model("Post", postSchema);

// List all posts with optional sorting
export async function listAllPosts(options = {}) {
  const { sortBy = "createdAt", sortOrder = "desc" } = options;
  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === "desc" ? -1 : 1;

  return await Post.find().sort(sortOptions);
}

// List posts by author
export async function listPostsByAuthor(author, options = {}) {
  const { sortBy = "createdAt", sortOrder = "desc" } = options;
  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === "desc" ? -1 : 1;

  return await Post.find({ author }).sort(sortOptions);
}

// List posts by tag
export async function listPostsByTag(tag, options = {}) {
  const { sortBy = "createdAt", sortOrder = "desc" } = options;
  const sortOptions = {};
  sortOptions[sortBy] = sortOrder === "desc" ? -1 : 1;

  return await Post.find({ tags: tag }).sort(sortOptions);
}

// Get a specific post by ID
export async function getPostById(id) {
  try {
    return await Post.findById(id);
  } catch (error) {
    return null;
  }
}

// Create a new post
export async function createPost(postData) {
  const post = new Post({
    ...postData,
    updatedAt: new Date(),
  });

  return await post.save();
}

// Update an existing post
export async function updatePost(id, updateData) {
  return await Post.findByIdAndUpdate(
    id,
    { ...updateData, updatedAt: new Date() },
    { new: true }
  );
}

// Delete a post
export async function deletePost(id) {
  const result = await Post.deleteOne({ _id: id });
  return { deletedCount: result.deletedCount };
}
