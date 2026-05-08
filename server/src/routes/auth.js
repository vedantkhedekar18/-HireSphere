const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Worker = require("../models/Worker");
const { signToken, authRequired } = require("../middleware/auth");

const router = express.Router();

const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role, phone, service, city, area } =
      req.body || {};

    if (!name || !email || !password || !role) {
      return res
        .status(400)
        .json({ error: "name, email, password, and role are required" });
    }
    if (!["customer", "worker"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
      role,
      phone: phone || "",
    });

    if (role === "worker") {
      if (!service || !city) {
        await User.findByIdAndDelete(user._id);
        return res.status(400).json({
          error: "Workers must provide a service and city",
        });
      }
      await Worker.create({
        user: user._id,
        name,
        service,
        city,
        area: area || "",
        phone: phone || "",
        available: true,
      });
    }

    const token = signToken(user);
    res.cookie("token", token, COOKIE_OPTS);
    res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error("[auth/register]", err);
    res.status(500).json({ error: "Failed to register" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = signToken(user);
    res.cookie("token", token, COOKIE_OPTS);
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (err) {
    console.error("[auth/login]", err);
    res.status(500).json({ error: "Failed to log in" });
  }
});

router.post("/logout", (_req, res) => {
  res.clearCookie("token", { ...COOKIE_OPTS, maxAge: 0 });
  res.json({ ok: true });
});

router.get("/session", authRequired, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "name email role phone"
    );
    if (!user) return res.status(401).json({ error: "Not authenticated" });

    let workerProfile = null;
    if (user.role === "worker") {
      workerProfile = await Worker.findOne({ user: user._id });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
      },
      workerProfile,
    });
  } catch (err) {
    console.error("[auth/session]", err);
    res.status(500).json({ error: "Failed to load session" });
  }
});

module.exports = router;
