let posts = [
  { id: 1, title: "Post 1", content: "This is the content of post 1" },
  { id: 2, title: "Post 2", content: "This is the content of post 2" },
  { id: 3, title: "Post 3", content: "This is the content of post 3" },
];

const getPosts = (req, res) => {
  res.json(posts);
};

const getPost = (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find((post) => post.id === postId);

  if (post) {
    res.status(200).json(post);
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

const createPost = (req, res) => {
  const { title, content } = req.body;
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }
  const newPost = {
    id: posts.length + 1,
    title,
    content: content || "",
  };
  posts.push(newPost);
  res.status(201).json(newPost);
};

const updatePost = (req, res) => {
  const postId = parseInt(req.params.id);
  const { title, content } = req.body;
  const postIndex = posts.findIndex((post) => post.id === postId);
  if (postIndex !== -1) {
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    posts[postIndex].title = title;
    if (content !== undefined) {
      posts[postIndex].content = content;
    }
    res.status(200).json(posts[postIndex]);
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

const deletePost = (req, res) => {
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex((post) => post.id === postId);
  if (postIndex !== -1) {
    const deletedPost = posts.splice(postIndex, 1);
    res.status(200).json(deletedPost[0]);
  } else {
    res.status(404).json({ message: "Post not found" });
  }
};

export { getPosts, getPost, createPost, updatePost, deletePost };
