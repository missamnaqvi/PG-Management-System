const mongoose = require("mongoose");

// User Schema
const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["owner", "tenant", "admin"],
      default: "tenant",
    },
    contactNumber: {
      type: String,
      trim: true,
    },
    profilePicture: {
      type: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Room Schema
const RoomSchema = new mongoose.Schema(
  {
    pgId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PG",
      required: true,
    },
    roomNumber: {
      type: String,
      required: true,
    },
    capacity: Number,
    occupiedBeds: Number,
    rentPerBed: Number,
    isAvailable: {
      type: Boolean,
      default: true,
    },
    tenants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);




// Export Models
module.exports = {
  User: mongoose.model("User", UserSchema),
  Room: mongoose.model("Room", RoomSchema),
  RentPayment: mongoose.model("RentPayment", RentPaymentSchema),
};
