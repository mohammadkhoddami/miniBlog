import { Article } from "../models/article";

export const getPosts = async (req, res) => {
  const posts = await Article.find();

  res.status(200).json({
    posts: posts,
  });
};

export const createPosts = async (req, res) => {
  const { title, desc } = req.body;
  const post = await Article.create({ title, desc });

  res.status(201).json({
    message: "Post created",
    post,
  });
};
