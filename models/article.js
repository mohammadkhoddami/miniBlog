import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: false,
    },
    desc: {
      type: String,
      required: true,
    },
    author: {
      type: Object,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);


export const Article = mongoose.model("article", articleSchema)
