import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    badge: { type: String, default: 'Member' },
    title: { type: String, required: true },
    content: { type: String, required: true },
    tags: [{ type: String }],
    likes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Post = mongoose.model('Post', postSchema);
