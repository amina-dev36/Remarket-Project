import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    buyer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    seller_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    post_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    price: { type: Number, required: true },
    order_status: {
      type: String,
      enum: ["pending", "confirm", "cancel", "reject"],
      default: "pending",
      index: true,
    },
    is_read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Order = mongoose.model("Order", OrderSchema);
export default Order;
