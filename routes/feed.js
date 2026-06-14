import express from "express";
import { getPosts, createPosts } from "../controllers/feed";
import { createPostValidator } from "../validator/postValidator";

export const feedRouter = express.Router();

feedRouter.get("/blog", asyncHandler(getPosts));

feedRouter.post("/blog/create", createPostValidator, asyncHandler(createPosts));
