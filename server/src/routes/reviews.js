const express = require("express");
const Review = require("../models/Review");
const Worker = require("../models/Worker");
const User = require("../models/User");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

router.post("/", authRequired, async (req, res) => {
  try {
    if (req.user.role !== "customer") {
      return res
        .status(403)
        .json({ error: "Only customers can leave reviews" });
    }
    const { workerId, rating, comment } = req.body || {};
    if (!workerId || !rating) {
      return res.status(400).json({ error: "workerId and rating are required" });
    }
    const ratingNum = Number(rating);
    if (ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ error: "rating must be between 1 and 5" });
    }
    const worker = await Worker.findById(workerId);
    if (!worker) return res.status(404).json({ error: "Worker not found" });

    const customer = await User.findById(req.user.id).select("name");
    if (!customer)
      return res.status(401).json({ error: "Not authenticated" });

    const review = await Review.create({
      worker: worker._id,
      customer: customer._id,
      customerName: customer.name,
      rating: ratingNum,
      comment: comment || "",
    });

    const all = await Review.find({ worker: worker._id }).select("rating");
    const total = all.reduce((sum, r) => sum + r.rating, 0);
    worker.reviewsCount = all.length;
    worker.rating = all.length ? total / all.length : 0;
    await worker.save();

    res.status(201).json({ review, worker });
  } catch (err) {
    console.error("[reviews/create]", err);
    res.status(500).json({ error: "Failed to create review" });
  }
});

router.get("/worker/:workerId", async (req, res) => {
  try {
    const reviews = await Review.find({ worker: req.params.workerId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ reviews });
  } catch (err) {
    res.status(500).json({ error: "Failed to load reviews" });
  }
});

module.exports = router;
