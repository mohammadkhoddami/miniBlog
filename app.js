import express from "express";
import { feedRouter } from "./routes/feed";
import cors from "cors";
import mongoose from "mongoose";
import { errorHandler } from "./utils/errorHandling";

const connectDB = async () => {
  try {
    console.log("trying to connect");
    await mongoose.connect("mongodb://localhost:27017/miniblog", {
      serverSelectionTimeoutMS: 5000,
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

const app = express();

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/feed", feedRouter);

const runServer = async () => {
  try {
    await connectDB;
    app.listen(3000, () => {
      console.log("http://localhost:3000");
    });
  } catch (err) {
    console.log(err);
  }
};

app.use(errorHandler);

runServer();
