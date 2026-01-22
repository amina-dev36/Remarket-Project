import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    accountType: {
      type: String,
      enum: ["Seller", "Buyer"],
      default: "Buyer",
    },
    phoneNo: { type: String },
    googleId: { type: String },
    otp: { type: String },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
    trustedVerified: { type: Boolean, default: false },
    addressId: { type: mongoose.Schema.Types.ObjectId, ref: "Address" },
    socialMediaLinkId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SocialMedia",
    },
  },
  { timestamps: true, minimize: false },
);

const User = mongoose.model("User", UserSchema);

export default User;
