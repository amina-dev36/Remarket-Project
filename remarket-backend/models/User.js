import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true, index: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: {
      type: String,
      required: function () {
        return this.authProvider === "local";
      },
      select: false,
    },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
    accountType: {
      type: String,
      enum: ["Seller", "Buyer"],
      default: "Buyer",
    },
    accountStatus: {
      type: String,
      enum: ["active", "suspended", "banned"],
      default: "active",
    },
    profileImage: [{ type: String }],
    phoneNo: {
      type: [String],
      required: function () {
        return this.authProvider === "local ";
      },
      default: [],
    },
    address: { type: String },
    socialMediaLink: {
      type: String,
    },
    googleId: { type: String, index: true },
    otp: { type: String, select: false },
    otpExpires: { type: Date },
    isVerified: { type: Boolean, default: false },
    trustedVerified: { type: Boolean, default: false },
  },
  { timestamps: true, minimize: false },
);

const User = mongoose.model("User", UserSchema);

export default User;
