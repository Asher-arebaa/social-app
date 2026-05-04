import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema(
  {
    username: String,
    text: String,
  },
  { timestamps: true }
);

const PostSchema = new mongoose.Schema(
  {
    content: String,
    username: String,
    handle: String,
    avatar: String,
    likes: [String], // store usernames who liked
    comments: [CommentSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Post || mongoose.model("Post", PostSchema);