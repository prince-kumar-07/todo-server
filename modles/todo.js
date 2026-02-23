const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 50,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxLength: 200,
    },

    status: {
      type: String,
      enum: ["created", "pending", "in-progress", "completed"],
      required: true,
      default: "created",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true, // automatically creates createdAt & updatedAt
  }
);

module.exports = mongoose.model("Todo", todoSchema);