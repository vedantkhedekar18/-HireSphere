const express = require("express");
const Worker = require("../models/Worker");
const Review = require("../models/Review");
const { authRequired, requireRole } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { service, city, q } = req.query;
    const filter = {};
    if (service && service !== "all")
      filter.service = new RegExp(`^${escapeRegex(service)}$`, "i");
    if (city && city !== "all")
      filter.city = new RegExp(escapeRegex(city), "i");
    if (q) {
      const rx = new RegExp(escapeRegex(q), "i");
      filter.$or = [{ name: rx }, { service: rx }, { skills: rx }];
    }
    const workers = await Worker.find(filter)
      .sort({ available: -1, rating: -1, reviewsCount: -1 })
      .limit(100);
    res.json({ workers });
  } catch (err) {
    console.error("[workers/list]", err);
    res.status(500).json({ error: "Failed to load workers" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id);
    if (!worker) return res.status(404).json({ error: "Worker not found" });
    const reviews = await Review.find({ worker: worker._id })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json({ worker, reviews });
  } catch (err) {
    console.error("[workers/get]", err);
    res.status(404).json({ error: "Worker not found" });
  }
});

router.patch(
  "/:id/status",
  authRequired,
  requireRole("worker"),
  async (req, res) => {
    try {
      const worker = await Worker.findById(req.params.id);
      if (!worker) return res.status(404).json({ error: "Worker not found" });
      if (String(worker.user) !== req.user.id) {
        return res.status(403).json({ error: "Not your profile" });
      }
      if (typeof req.body.available === "boolean") {
        worker.available = req.body.available;
      }
      await worker.save();
      res.json({ worker });
    } catch (err) {
      console.error("[workers/status]", err);
      res.status(500).json({ error: "Failed to update status" });
    }
  }
);

router.patch(
  "/:id/rate",
  authRequired,
  requireRole("worker"),
  async (req, res) => {
    try {
      const worker = await Worker.findById(req.params.id);
      if (!worker) return res.status(404).json({ error: "Worker not found" });
      if (String(worker.user) !== req.user.id) {
        return res.status(403).json({ error: "Not your profile" });
      }
      if (typeof req.body.hourlyRate === "number") {
        if (req.body.hourlyRate < 0) {
          return res.status(400).json({ error: "Hourly rate cannot be negative" });
        }
        worker.hourlyRate = req.body.hourlyRate;
      }
      await worker.save();
      res.json({ worker });
    } catch (err) {
      console.error("[workers/rate]", err);
      res.status(500).json({ error: "Failed to update rate" });
    }
  }
);

function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = router;
