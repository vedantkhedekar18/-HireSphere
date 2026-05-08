const express = require("express");
const Job = require("../models/Job");
const Worker = require("../models/Worker");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

router.get("/", authRequired, async (req, res) => {
  try {
    let jobs;
    if (req.user.role === "worker") {
      const worker = await Worker.findOne({ user: req.user.id });
      if (!worker) return res.json({ jobs: [] });
      jobs = await Job.find({ worker: worker._id })
        .populate("customer", "name email phone")
        .sort({ createdAt: -1 });
    } else {
      jobs = await Job.find({ customer: req.user.id })
        .populate("worker", "name service city phone")
        .sort({ createdAt: -1 });
    }
    res.json({ jobs });
  } catch (err) {
    console.error("[jobs/list]", err);
    res.status(500).json({ error: "Failed to load jobs" });
  }
});

router.post("/", authRequired, async (req, res) => {
  try {
    if (req.user.role !== "customer") {
      return res
        .status(403)
        .json({ error: "Only customers can create job requests" });
    }
    const { workerId, service, description, address, scheduledFor, price } =
      req.body || {};
    if (!workerId || !service || !description || !address) {
      return res.status(400).json({
        error: "workerId, service, description, and address are required",
      });
    }
    const worker = await Worker.findById(workerId);
    if (!worker) return res.status(404).json({ error: "Worker not found" });

    const job = await Job.create({
      customer: req.user.id,
      worker: worker._id,
      service,
      description,
      address,
      scheduledFor: scheduledFor ? new Date(scheduledFor) : undefined,
      price: Number(price) || 0,
    });
    res.status(201).json({ job });
  } catch (err) {
    console.error("[jobs/create]", err);
    res.status(500).json({ error: "Failed to create job" });
  }
});

router.get("/:id", authRequired, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("customer", "name email phone")
      .populate("worker", "name service city phone");
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json({ job });
  } catch (err) {
    res.status(404).json({ error: "Job not found" });
  }
});

router.patch("/:id", authRequired, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });

    const allowed = [
      "requested",
      "accepted",
      "in_progress",
      "completed",
      "cancelled",
    ];
    if (req.body.status && !allowed.includes(req.body.status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    if (req.user.role === "worker") {
      const worker = await Worker.findOne({ user: req.user.id });
      if (!worker || String(job.worker) !== String(worker._id)) {
        return res.status(403).json({ error: "Not your job" });
      }
    } else if (String(job.customer) !== req.user.id) {
      return res.status(403).json({ error: "Not your job" });
    }

    if (req.body.status) job.status = req.body.status;
    if (typeof req.body.price === "number") job.price = req.body.price;

    await job.save();
    res.json({ job });
  } catch (err) {
    console.error("[jobs/update]", err);
    res.status(500).json({ error: "Failed to update job" });
  }
});

module.exports = router;
