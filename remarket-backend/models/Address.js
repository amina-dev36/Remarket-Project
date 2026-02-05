import mongoose, { mongo } from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    buyer_name: { type: String, required: true },
    buyer_address: { type: String, required: true },
    delivery_instruction: { type: String },
    is_default: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Address = mongoose.model("Address", addressSchema);
export default Address;
