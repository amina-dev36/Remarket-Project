import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  seller_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  item_name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  payment_method: {
    type: String,
    enum: ["CASH_ON_DELIVERY", "KBZ_PAY", "AYAPAY"],
    default: "CASH_ON_DELIVERY",
  },
  item_status: {
    type: String,
    enum: ["ACTIVE", "REMOVED"],
    default: "ACTIVE",
  },
  item_condition: {
    type: String,
    enum: ["NEW", "USED"],
    required: true,
  },
  view_count: { type: Number, default: 0 },
  post_images: [{ type: String }],
  created_at: { type: Date, default: Date.now, index: -1 },
  deleted_at: { type: Date, default: null },
});

const Post = mongoose.model("Post", postSchema);

export default Post;
