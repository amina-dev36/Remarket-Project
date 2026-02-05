import mongoose from "mongoose";

const BookmarkSchema = new mongoose.Schema(
  {
    buyer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    post_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

// Preventing buyer from saving same post twice
BookmarkSchema.index({ buyer_id: 1, post_id: 1 }, { unique: true });

const Bookmark = mongoose.model("Bookmark", BookmarkSchema);
export default Bookmark;
