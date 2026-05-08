require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const { connectDB } = require("./config/db");
const authRoutes = require("./routes/auth");
const workersRoutes = require("./routes/workers");
const jobsRoutes = require("./routes/jobs");
const reviewsRoutes = require("./routes/reviews");
const predictRoutes = require("./routes/predict");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "hiresphere-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/workers", workersRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/api/reviews", reviewsRoutes);
app.use("/api/predict", predictRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, _req, res, _next) => {
  console.error("[server]", err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;

connectDB().finally(() => {
  app.listen(PORT, () => {
    console.log(`[server] HireSphere API listening on http://localhost:${PORT}`);
  });
});
