const express = require("express");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";
const ML_REQUEST_TIMEOUT_MS = Number(process.env.ML_REQUEST_TIMEOUT_MS || 3000);

router.post("/", authRequired, async (req, res) => {
  const { features } = req.body || {};
  if (!features || typeof features !== "object" || Array.isArray(features)) {
    return res.status(400).json({ error: "features object is required" });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), ML_REQUEST_TIMEOUT_MS);

  try {
    const upstream = await fetch(`${ML_SERVICE_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ features }),
      signal: controller.signal,
    });

    const raw = await upstream.text();
    let data = null;
    if (raw) {
      try {
        data = JSON.parse(raw);
      } catch (_e) {
        data = { error: "ML service returned non-JSON response" };
      }
    }

    if (!upstream.ok) {
      return res.status(502).json({
        error: (data && data.detail) || (data && data.error) || "ML service error",
      });
    }

    return res.json(data || {});
  } catch (err) {
    if (err.name === "AbortError") {
      return res.status(504).json({ error: "ML service request timed out" });
    }
    console.error("[predict/proxy]", err);
    return res.status(502).json({ error: "Failed to reach ML service" });
  } finally {
    clearTimeout(timeout);
  }
});

module.exports = router;
