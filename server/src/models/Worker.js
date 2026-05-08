const mongoose = require("mongoose");

const workerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    name: { type: String, required: true },
    service: { type: String, required: true, index: true },
    bio: { type: String, default: "" },
    city: { type: String, required: true, index: true },
    area: { type: String, default: "" },
    phone: { type: String, default: "" },
    hourlyRate: { type: Number, default: 0 },
    yearsExperience: { type: Number, default: 0 },
    skills: { type: [String], default: [] },
    available: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    reviewsCount: { type: Number, default: 0 },
    photoUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Worker || mongoose.model("Worker", workerSchema);
