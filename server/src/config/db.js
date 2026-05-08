const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn(
      "[db] MONGODB_URI is not set. Create server/.env (see server/.env.example) before starting."
    );
    return null;
  }

  mongoose.set("strictQuery", true);
  try {
    await mongoose.connect(uri);
    console.log("[db] connected to MongoDB");
    return mongoose.connection;
  } catch (err) {
    console.error("[db] connection error:", err.message);
    return null;
  }
}

module.exports = { connectDB };
